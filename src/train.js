// Treino: 3 jogadores ao mesmo tempo em cada clube (IA e jogador). A cada partida (30 min) há chance de um atributo subir.
import {ROUNDS,SLOT_MIN} from './config.js';
import {autoLineup} from './lineup.js';
export const SPOTS=3,DAY=24*60/SLOT_MIN;
// Atributos: guardados como diferença em relação à força, que é a média dos cinco. Todos começam equilibrados.
const BASE=[-2,-1,0,1,2];
export const attrs=p=>p.at||BASE.map((_,i)=>BASE[(i*(1+p.id%4)+p.id)%5]);
export const stats=p=>attrs(p).map(d=>Math.max(1,Math.min(99,p.s+d)));
export const canTrain=p=>!p.inj&&p.pot-p.s>.3;
export const spots=c=>c.trn||=[];
// Um horário de treino. Em média sobe pouco a pouco; quem é jovem e tem mais potencial sobe mais.
export function trainTick(p,r){
  if(!canTrain(p)||!r.chance(.25))return 0;
  const g=rate(p)*r.range(.5,1.5),at=attrs(p);return up(p,g,r.weighted([0,1,2,3,4],k=>Math.exp(-at[k]/6)));
}
// Ganho médio de um horário e aumento de um atributo.
function rate(p){const a=p.pos==='GK'?p.age-3:p.age;return Math.min(.25,(p.pot-p.s)*.012)*(a<23?1:a<27?.75:a<30?.45:.2)*90/(SPOTS*2*(ROUNDS+12))*4}
function up(p,g,i){
  p.at=attrs(p).map((d,k)=>+(d+(k===i?4*g:-g)).toFixed(3));p.s+=g;return g;
}
// Limpa vagas de quem saiu do clube.
export const tidy=c=>{const L=spots(c);if(L.some(x=>!c.squad.some(p=>p.id===x.p)))c.trn=L.filter(x=>c.squad.some(p=>p.id===x.p));return c.trn};
export const candidates=c=>{const on=new Set(tidy(c).map(x=>x.p)),xi=autoLineup(c.squad,'4-4-2').xi.map(x=>x.p),m=xi.reduce((t,p)=>t+p.s,0)/(xi.length||1),low=new Map(xi.map(p=>[p,1+.1*Math.max(-7,Math.min(8,m-p.s))])),v=p=>(p.pot-p.s)*(p.age<24?1.5:p.age<28?1:.4)*(low.get(p)??1);return c.squad.filter(p=>canTrain(p)&&!on.has(p.id)&&!p.loan).sort((a,b)=>v(b)-v(a))};
// Horários que faltam para poder trocar; 0 = livre. Dá para corrigir a escolha até a próxima partida.
export const lock=(w,x)=>{const t=(w.tick||0)-x.at;return x.b===undefined&&!t?0:Math.max(0,DAY-t)};
export function choose(w,c,p,old){
  const L=tidy(c);if(!canTrain(p)||!c.squad.includes(p)||L.some(x=>x.p===p.id))return false;
  const i=old?L.findIndex(x=>x.p===old):-1;if(i<0?L.length>=SPOTS:lock(w,L[i]))return false;
  const x={p:p.id,at:w.tick||0};if(c.human)x.s0=stats(p).map(Math.round);if(i<0)L.push(x);else L[i]=x;return true;
}
const finished=(w,x)=>{const p=w.players.get(x.p);return p.pot-p.s<=.3};
export const pending=(w,c)=>candidates(c).length?SPOTS-tidy(c).length+c.trn.filter(x=>finished(w,x)&&!lock(w,x)).length:0;
// Preenche as vagas vazias e troca quem já chegou ao máximo. all: refaz todas as vagas liberadas.
export function fillSpots(w,c,all=false){
  const L=tidy(c),out=[];if(all)c.trn=L.filter(x=>lock(w,x));else c.trn=L.filter(x=>lock(w,x)||!finished(w,x));
  for(const p of candidates(c).slice(0,SPOTS-c.trn.length))if(choose(w,c,p))out.push(p);return out;
}
export function trainClub(w,c){if(!c.human&&(w.tick||0)%DAY===0)fillSpots(w,c,true);for(const x of c.human?tidy(c):spots(c)){const p=w.players.get(x.p);if(p&&p.club===c.id)trainTick(p,w.rng)}}
// O dia pago com esmeralda não tem sorteio: ganho médio do dia, sempre no atributo mais baixo, mostrado antes de pagar.
const DAYUP=p=>{for(let i=0;i<DAY&&canTrain(p);i++){const a=attrs(p);up(p,rate(p)*.25,a.indexOf(Math.min(...a)))}return p};
export const boostGain=p=>DAYUP({...p}).s-p.s;
// Adiantar 1 dia: no máximo uma vez por dia em cada vaga. As esmeraldas ganhas jogando bastam para usar todo dia.
export const boostLock=(w,x)=>x.b===undefined?0:Math.max(0,DAY-((w.tick||0)-x.b));
export function boost(w,c,id){
  const x=tidy(c).find(x=>x.p===id),p=w.players.get(id);if(!x||boostLock(w,x)||!canTrain(p)||(w.gems||0)<1)return null;
  const a=stats(p),s=p.s;w.gems--;x.b=w.tick||0;DAYUP(p);return{g:p.s-s,up:stats(p).map((v,i)=>Math.round(v)-Math.round(a[i]))};
}
