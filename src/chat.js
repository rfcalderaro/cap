// Chat: salas Global, Liga (país), Copa e Amigos (só quem participa). Cada mensagem é um documento; o aparelho busca só as novas.
export const ROOMS=['g','cup','BR','EN','ES','IT','DE','FR','PT','AR'],KEEP=30*864e5,HIDE=3,MAXT=200,GAP=3000,friend=c=>'f_'+c;
// Palavrões e ofensas comuns em pt, en e es. Vale a palavra inteira, sem ligar para acento, maiúscula ou troca de letra por número.
const BAD='porra caralho caralhos merda merdas bosta foder foda-se fodase fdp pqp vsf vtnc puta putas puto putaria arrombado arrombada cuzao cuzona buceta boceta xoxota piroca viado viados veado bicha bichas boiola sapatao traveco macaco macacos crioulo retardado retardada mongol vadia vadias vagabunda vagabundas piranha corno corna otario otaria babaca desgracado desgracada punheta estupro estuprar nazista hitler fuck fucking fucker motherfucker shit bullshit bitch bitches asshole cunt dick cock pussy whore slut faggot fag nigger nigga retard rape rapist nazi kys mierda joder cabron cabrones pendejo pendeja puta putos maricon maricones verga polla cono gilipollas zorra culero chinga chingar hijoputa'.split(' ');
const SET=new Set(BAD),L={0:'o',1:'i',3:'e',4:'a',5:'s',7:'t','@':'a',$:'s'},norm=s=>[...s].map(c=>{const x=c.toLowerCase().normalize('NFD')[0];return L[x]??x}).join('');
export function clean(s){
  s=[...String(s||'').replace(/\s+/g,' ').trim()].slice(0,MAXT).join('').slice(0,MAXT);
  // Links, e-mails e telefones não passam: protege quem é mais novo.
  s=s.replace(/\S+@\S+\.\S+|(https?:\/\/|www\.)\S+|\b[\w-]+\.(com|net|org|br|io|me|gg|app|ly)\b\S*/gi,'•••').replace(/\+?\d[\d\s().-]{6,}\d/g,'•••');
  return s.replace(/[\p{L}\d@$-]+/gu,x=>{const n=norm(x);return SET.has(n)||SET.has(n.replace(/(.)\1+/g,'$1'))?'•'.repeat(Math.min(6,x.length)):x});
}
export function chatApi(F,db,uid){
  const C=r=>F.collection(db,'chats',r,'m'),M=(r,i)=>F.doc(db,'chats',r,'m',i),talk=()=>F.doc(db,'talk',uid()),out=s=>s.docs.map(d=>({...d.data(),id:d.id}));
  return{
    async open(r){const m=out(await F.getDocs(F.query(C(r),F.orderBy('at','desc'),F.limit(40)))).reverse();
      // Mensagens com mais de 30 dias saem aos poucos, pelas mãos de quem abre a sala.
      if(Math.random()<.2)F.getDocs(F.query(C(r),F.where('at','<',new Date(Date.now()-KEEP-6e4)),F.limit(10))).then(s=>Promise.all(s.docs.map(d=>F.deleteDoc(d.ref)))).catch(()=>{});return m},
    more:async(r,at)=>out(await F.getDocs(F.query(C(r),F.where('at','>',at||new Date(0)),F.orderBy('at'),F.limit(50)))),
    async send(r,{n,c,t}){const b=F.writeBatch(db),now=F.serverTimestamp();b.set(talk(),{at:now});b.set(F.doc(C(r)),{u:uid(),n:n.slice(0,24),c,t,at:now,r:[]});await b.commit()},
    report:(r,i)=>F.updateDoc(M(r,i),{r:F.arrayUnion(uid())}),del:(r,i)=>F.deleteDoc(M(r,i)),
    mod:async()=>(await F.getDoc(F.doc(db,'mods',uid()))).exists(),ban:u=>F.setDoc(F.doc(db,'banned',u),{by:uid(),at:F.serverTimestamp()}),
    wipe:r=>wipeRoom(F,db,uid(),r)};
}
export async function wipeRoom(F,db,u,r){for(;;){const s=await F.getDocs(F.query(F.collection(db,'chats',r,'m'),F.where('u','==',u),F.limit(50)));await Promise.all(s.docs.map(d=>F.deleteDoc(d.ref)));if(s.docs.length<50)return}}
