// Joga as próximas rodadas numa cópia do jogo salvo. Como o sorteio é salvo junto, o resultado é o mesmo que o jogador verá.
import {load} from './world.js';import {advance} from './idle.js';import {nextGame,rivalOf,formOf} from './duel.js';
export function future(json,n=72){
  const w=load(json),me=w.clubs.find(c=>c.human),o=[];
  for(let i=0;i<n;i++){const at=w.next,old=new Set((w.inbox||[]).map(x=>x.id));advance(w,me,at);const L=w.last,g=nextGame(w,me),r=g?.f&&rivalOf(w,me,g);
    o.push({i,at,h:L.h,a:L.a,g:L.g,res:L.res,cup:L.cup||0,nx:r?[r.id,formOf(w,me,g,r)]:null,of:(w.inbox||[]).filter(x=>!old.has(x.id)).map(x=>({club:x.club,cash:x.cash,give:x.give,n:w.players.get(x.p)?.n}))})}
  return o;
}
if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope)self.onmessage=e=>self.postMessage(future(e.data));
