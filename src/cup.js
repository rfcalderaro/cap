// Copa Cap!: mata-mata com todos os clubes do país do jogador (56 no Brasil, 28 nos outros, que começam uma fase depois), uma fase por dia, no horário de um amistoso. Empate vai para os pênaltis.
import {COUNTRIES} from '../data/countries.js';
import {news} from './news.js';import {advanceTies} from './bracket.js';import {pre} from './config.js';
export const CUP_AT=[48,96,144,192,240,288],PRIZE=[.1e6,.15e6,.25e6,.4e6,.7e6,1.6e6];
const k=w=>w.week-pre(w);
// Sorteia no começo da temporada; um jogo salvo antigo entra na copa se a 1ª fase ainda não passou.
export function ensureCup(w){
  if(w.cup?.s===w.season||k(w)>CUP_AT[0])return;
  const cc=w.clubs.find(c=>c.human)?.cc||'BR',f=w.leagues[cc].length>2?0:1,n=f?4:8,ids=w.leagues[cc].flat().sort((a,b)=>w.clubs[b-1].str-w.clubs[a-1].str);
  w.cup={s:w.season,f,r:f,bye:ids.slice(0,n),tie:pair(w,ids.slice(n)),past:[],champ:0};
}
const pair=(w,ids)=>{const a=w.rng.shuffle([...ids]),o=[];for(let i=0;i<a.length;i+=2)o.push([a[i],a[i+1]]);return o};
export const cupAt=(w,r=w.cup.r)=>w.cal?.cup[r]??pre(w)+CUP_AT[r];
export const cupNow=w=>w.cup?.s===w.season&&!w.cup.champ&&cupAt(w)===w.week;
export const cupTie=(w,id)=>w.cup?.s===w.season&&!w.cup.champ?w.cup.tie.find(t=>t.includes(id)):null;
export const inCup=(w,id)=>!!(cupTie(w,id)||(w.cup?.s===w.season&&w.cup.bye.includes(id)));
export const cupWait=w=>cupAt(w)-w.week; // partidas até a próxima fase
// Decide nos pênaltis, se precisar.
export function shootout(m,r){
  if(m.pen||m.s[0].goals!==m.s[1].goals)return m;
  const p=[0,0],q=[0,1].map(i=>Math.max(.6,Math.min(.88,.75+.004*(m.s[i].a-m.s[1-i].gk))));
  for(let n=0;n<5;n++)for(const i of[0,1]){const left=[5-n-(i?1:0),5-n];if(Math.abs(p[0]-p[1])>Math.max(...left))break;if(r.chance(q[i]))p[i]++}
  while(p[0]===p[1])for(const i of[0,1])if(r.chance(q[i]))p[i]++;
  m.pen=p;return m;
}
export const winner=m=>{const d=m.s[0].goals-m.s[1].goals||m.pen[0]-m.pen[1];return d>0?0:1};
// play(h,a) joga e devolve a partida
export function cupRound(w,play){
  const c=w.cup,win=[],log=[];
  for(const[h,a]of c.tie){const m=shootout(play(h,a),w.rng),i=winner(m);win.push([h,a][i]);log.push([h,a,m.s[0].goals,m.s[1].goals,m.pen||0]);w.clubs[[h,a][i]-1].cash+=PRIZE[c.r]}
  c.past.push(log);
  if(win.length===1&&!c.bye.length){c.champ=win[0];c.tie=[];w.clubs[win[0]-1].titles.push({s:w.season,d:-1});(w.cupHist??=[]).push([w.season,win[0]]);news(w,'cup',{c:win[0]})}
  else{c.tie=advanceTies(win,c.bye);c.bye=[];c.r++}
}
