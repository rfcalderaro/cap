// Exclusão da conta: apaga da nuvem o jogo salvo, a participação nas ligas de amigos e o login. Usado no jogo e em delete/.
import {ROOMS,friend,wipeRoom} from './chat.js';
export const unpack=a=>new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
export async function erase(F,db,user,codes=[]){
  const root=F.doc(db,'saves',user.uid),m=await F.getDoc(root),n=m.exists()?m.data().n||0:0,part=i=>F.doc(db,'saves',user.uid,'parts',String(i));
  if(n)try{const a=await Promise.all(Array.from({length:n},(_,i)=>F.getDoc(part(i)))),b=await new Blob(a.map(d=>d.data().d.toUint8Array())).arrayBuffer();codes=[...codes,...(JSON.parse(await unpack(b)).fl||[])]}catch(e){console.error(e)}
  for(const r of[...ROOMS,...new Set(codes)].map((x,i)=>i<ROOMS.length?x:friend(x)))await wipeRoom(F,db,user.uid,r).catch(e=>{if(!r.startsWith('f_'))throw e});
  await F.deleteDoc(F.doc(db,'talk',user.uid));
  for(const c of new Set(codes))await F.deleteDoc(F.doc(db,'leagues',c,'members',user.uid));
  // Partes além da última gravação podem ter sobrado de um jogo maior.
  for(let i=0;i<Math.max(n,4)+2;i++)await F.deleteDoc(part(i));
  await F.deleteDoc(root);await user.delete();
}
