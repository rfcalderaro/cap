// Calendário real: a temporada começa segunda às 0h e termina domingo à meia-noite, horário de Brasília (UTC-3).
// Temporada normal = 336 partidas = 7 dias. Quem começa no meio da semana ganha uma primeira temporada ajustada (w.cal).
import {SLOT_MIN,ROUNDS,pre} from './config.js';
export const SLOT=SLOT_MIN*60e3,WEEK=7*864e5;
const BRT=3*36e5,MON=4*864e5; // 1/1/1970 foi quinta; a 1ª segunda veio 4 dias depois
export const nextMonday=t=>(Math.floor((t-BRT-MON)/WEEK)+1)*WEEK+MON+BRT;
// Próximo horário redondo (:00 ou :30), com pelo menos 5 minutos de folga.
export const nextSlot=t=>Math.ceil((t+3e5)/SLOT)*SLOT;
export const weeks=w=>w.cal?.len??pre(w)+2*ROUNDS;
export const rounds=w=>w.cal?.R??ROUNDS;
const std=w=>{const k=w.week-pre(w);return k>0&&k%2?(k-1)/2:-1};
// Rodada da liga nesta partida, ou -1 se for amistoso ou copa.
export const round=w=>{const c=w.cal;if(!c||w.week<c.from)return std(w);const i=c.lg.indexOf(w.week);return i<0?-1:c.r0+i};
const played=w=>{const t=Object.values(w.tables||{})[0];return t?Math.max(...t.map(x=>x.p)):0};
// Encaixa o que falta da temporada até a próxima segunda. Não mexe em quem já está no horário.
export function align(w){
  if(!w.next)return false;const two=nextSlot(w.next);let S=Math.round((nextMonday(w.next)-two)/SLOT)+1;
  if(w.week===0&&S<96)S+=336;if(weeks(w)-w.week===S)return false;
  const r0=played(w),from=w.week,len=from+S,first=Math.min(len,Math.max(from,pre(w))),cr=w.cup?.s===w.season&&!w.cup.champ?w.cup.r:6,left=6-cr,cup=[];
  for(let i=0;i<left;i++)cup[cr+i]=first+Math.floor((i+1)*(len-first)/(left+1));
  const free=[];for(let k=first;k<len;k++)if(!cup.includes(k))free.push(k);
  const R=Math.max(r0,Math.min(ROUNDS,13*Math.floor((r0+free.length)/13))),n=R-r0,lg=Array.from({length:n},(_,i)=>free[Math.floor((i+1)*free.length/n)-1]);
  w.cal={from,len,r0,R,lg,cup};return true;
}
