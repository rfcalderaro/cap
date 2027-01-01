// Duelo de formações: cada uma leva vantagem sobre duas e perde para outras duas (tabela em lineup.js). Vale para todos os times.
import {FORMATIONS} from './lineup.js';import {createMatch,expGoals} from './match.js';import {round,weeks,lineupFor,friendlyLineup,friendlyRival} from './season.js';import {cupNow,cupTie} from './cup.js';
export function nextGame(w,me){
  if(w.week>=weeks(w))return null;if(cupNow(w)&&cupTie(w,me.id))return{f:cupTie(w,me.id),fr:0,cup:1};const r=round(w);
  if(r<0)return{f:[me.id,friendlyRival(w,me).id],fr:1};return{f:w.fix[me.cc+me.div][r]?.find(f=>f.includes(me.id)),fr:0};
}
const C=(w,i)=>w.clubs[i-1],line=(w,me,g,c)=>g.fr?friendlyLineup(w,c,me.friRes!==false):lineupFor(w,c);
export const rivalOf=(w,me,g)=>C(w,g.f.find(i=>i!==me.id));
export const formOf=(w,me,g,c)=>line(w,me,g,c).form;
const pois=(l,n=9)=>{const o=[Math.exp(-l)];for(let i=1;i<=n;i++)o.push(o[i-1]*l/i);return o};
// Chance de vitória com cada formação, com o elenco de agora contra a escalação do rival.
export function chances(w,me,g){
  const t=me.tactic,H=C(w,g.f[0]),A=C(w,g.f[1]),i=g.f[0]===me.id?0:1,o=[];
  try{for(const form in FORMATIONS){me.tactic={...t,form,xi:form===t.form?t.xi:null};const m=createMatch(w.rng,line(w,me,g,H),line(w,me,g,A)),x=pois(expGoals(m,i)),y=pois(expGoals(m,1-i));let win=0,dr=0;
    x.forEach((a,k)=>y.forEach((b,j)=>{if(k>j)win+=a*b;else if(k===j)dr+=a*b}));o.push({form,win,pts:3*win+dr})}}finally{me.tactic=t}
  return o.sort((a,b)=>b.pts-a.pts);
}
// 1 esmeralda revela as chances deste jogo. Só informa: a vantagem é a mesma para quem acerta sozinho.
const key=w=>w.season+'.'+w.week;
export const scouted=w=>w.sct?.k===key(w);
export function scout(w){if(scouted(w))return true;if(!(w.gems>0))return false;w.gems--;w.sct={k:key(w)};return true}
// Histórico do jogador: vitórias de cada formação contra cada formação. [jogos, vitórias]
export const learn=(w,a,b,won)=>{if(!a||!b)return;const k=a+'>'+b,x=Array.isArray(w.kn?.[k])?w.kn[k]:[0,0];(w.kn??={})[k]=[x[0]+1,x[1]+(won?1:0)]};
export const record=(w,a,b)=>{const x=w.kn?.[a+'>'+b];return Array.isArray(x)?{n:x[0],w:x[1],pct:Math.round(100*x[1]/x[0])}:null};
