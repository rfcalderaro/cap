// Exclusão da conta: apaga da nuvem o jogo salvo, a participação nas ligas de amigos e o login. Usado no jogo e em delete/.
export const unpack=a=>new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
export async function erase(F,db,user,codes=[]){
  const root=F.doc(db,'saves',user.uid),m=await F.getDoc(root),n=m.exists()?m.data().n||0:0,part=i=>F.doc(db,'saves',user.uid,'parts',String(i));
  if(n)try{const a=await Promise.all(Array.from({length:n},(_,i)=>F.getDoc(part(i)))),b=await new Blob(a.map(d=>d.data().d.toUint8Array())).arrayBuffer();codes=[...codes,...(JSON.parse(await unpack(b)).fl||[])]}catch(e){console.error(e)}
  for(const c of new Set(codes))await F.deleteDoc(F.doc(db,'leagues',c,'members',user.uid));
  // Partes além da última gravação podem ter sobrado de um jogo maior.
  for(let i=0;i<Math.max(n,4)+2;i++)await F.deleteDoc(part(i));
  await F.deleteDoc(root);await user.delete();
}
