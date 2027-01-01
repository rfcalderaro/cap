// Prêmio diário, recordes do clube, clássico e craque do jogo.
import {missions} from './missions.js';
export const DAILY=[1,1,2,2,3,3,5];
const key=d=>d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate();
// Dias seguidos abrindo o jogo; quem pula um dia volta ao primeiro prêmio.
export function daily(w,now=new Date()){const t=key(now),y=new Date(now);y.setDate(y.getDate()-1);const d=w.day||{d:0,n:0};if(d.d>=t)return{i:(d.n-1)%7,done:1};const n=d.d===key(y)?d.n+1:1;return{i:(n-1)%7,n,t,done:0}}
export function takeDaily(w,now){const x=daily(w,now);if(x.done)return 0;w.day={d:x.t,n:x.n};w.gems=(w.gems||0)+DAILY[x.i];return DAILY[x.i]}
// Rival da temporada: o adversário da divisão com mais história; sem história, o de força mais parecida.
export function rival(w,me){
  if(w.riv?.s===w.season)return w.riv.id;const o=w.leagues[me.cc][me.div].filter(i=>i!==me.id),f=i=>w.clubs[i-1];
  const id=o.sort((a,b)=>(me.rivals[b]||0)-(me.rivals[a]||0)||(f(b).city===me.city)-(f(a).city===me.city)||Math.abs(f(a).str-me.str)-Math.abs(f(b).str-me.str)||a-b)[0];w.riv={s:w.season,id};return id}
export const DERBY=2;
// Craque: gols, passes, vitória e força.
export function mvp(m){
  let b=null,v=-1;m.s.forEach((s,i)=>{const d=s.goals-m.s[1-i].goals,won=d||(m.pen?m.pen[i]-m.pen[1-i]:0);for(const x of s.xi){const g=m.ev.filter(e=>e.t==='goal'&&e.p===x.p).length,a=m.ev.filter(e=>e.as===x.p).length;const q=g*3+a*1.6+(won>0?1.5:0)+(m.s[1-i].goals?0:{GK:2,CB:1.2,FB:.8}[x.slot]||0)+x.p.s*.02;if(q>v){v=q;b={p:x.p,g,a,i}}}});return b}
const blank=()=>({n:0,w:0,d:0,l:0,gf:0,ga:0,run:0,max:0,best:null,sc:{}});
export function record(w,me){
  const r=w.rec??=blank(),L=w.last;if(L.fr)return 0;const i=L.h===me.id?0:1,f=L.g[i],a=L.g[1-i],o=i?L.h:L.a;
  r.n++;r.gf+=f;r.ga+=a;r[L.res>0?'w':L.res<0?'l':'d']++;r.run=L.res<0?0:r.run+1;r.max=Math.max(r.max,r.run);if(f>a&&(!r.best||f-a>r.best[0]-r.best[1]))r.best=[f,a,o];
  for(const[,n,k]of L.sc)if(k===i)r.sc[n]=(r.sc[n]||0)+1;
  if(L.res>0&&o===rival(w,me)){w.gems=(w.gems||0)+DERBY;L.derby=1}return 1;
}
