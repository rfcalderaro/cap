import {week,weeks,endSeason,startSeason} from './season.js';
// Tempo real: uma partida a cada 30 minutos, com o jogo aberto ou fechado.
import {SLOT,nextSlot,align} from './cal.js';import {missions,afterMatch} from './missions.js';import {record} from './extras.js';import {learn} from './duel.js';
export {SLOT,nextSlot,align} from './cal.js';export const MAX_DAYS=7;
// Vira a temporada e guarda o resumo para mostrar ao jogador.
function turn(w,me){
  const d=me.div,s=w.season,old=new Set(me.squad.map(p=>p.id)),b=me.squad.map(p=>[p.n,p.s-(p.s0??p.s)]).sort((a,b)=>b[1]-a[1])[0],r=endSeason(w),pos=me.hist.at(-1).pos,gems=(pos===1?20:0)+(me.div<d?10:0);
  w.gems=(w.gems||0)+gems;w.sum={s,d,to:me.div,pos,gems,champ:r.champs[me.cc],best:b&&b[1]>0?b:null,gone:[...old].filter(i=>!me.squad.some(p=>p.id===i)).length,youth:me.squad.filter(p=>!old.has(p.id)).map(p=>p.id)};startSeason(w);return w.sum;
}
// Uma partida; quando a temporada termina, a virada acontece logo depois do último jogo.
function play(w,me,onMatch){missions(w);week(w,{onMatch});afterMatch(w,me);record(w,me);if(w.last?.fm)learn(w,...w.last.fm,w.last.res>0);missions(w);if(w.last.cup===6&&w.last.res>0){w.gems=(w.gems||0)+15;w.won=w.season}if(w.last.res>0&&!w.last.fr)w.gems=(w.gems||0)+1;return w.week>=weeks(w)?turn(w,me):null}
export const closeSeason={play};
const start=(w,me,now)=>{const lim=MAX_DAYS*864e5/SLOT;let skipped=0;const due=Math.floor((now-w.next)/SLOT)+1;if(due>lim){skipped=due-lim;w.next+=skipped*SLOT;align(w)}return{n:0,w:0,d:0,l:0,cash:-me.cash,seasons:[],skipped}};
const one=(w,me,r)=>{w.next=nextSlot(w.next);const s=play(w,me);r.n++;r[w.last.res>0?'w':w.last.res<0?'l':'d']++;if(s)r.seasons.push({s:s.s,pos:s.pos,d:s.d})};
export function advance(w,me,now){const r=start(w,me,now);while(w.next<=now)one(w,me,r);r.cash+=me.cash;return r}
export async function advanceAsync(w,me,now,prog){const r=start(w,me,now),tot=Math.max(1,(now-w.next)/SLOT);let t=performance.now();while(w.next<=now){one(w,me,r);if(performance.now()-t>60){prog?.(Math.min(1,r.n/tot));await new Promise(k=>setTimeout(k));t=performance.now()}}r.cash+=me.cash;return r}
