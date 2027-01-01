import {eff,CAP,balance,edge,EDGE} from './lineup.js';import {attrs} from './train.js';
// Motor minuto a minuto. É o mesmo para partidas entre IAs e para a do jogador, sem bônus para ninguém.
// lineup: {form, xi:[{p,slot}], bench:[p], ment:-1|0|1}
const W={att:{GK:0,CB:.1,FB:.45,DM:.4,AM:1.2,FW:1.7},mid:{GK:0,CB:.2,FB:.5,DM:1.3,AM:1.2,FW:.2},def:{GK:0,CB:1.7,FB:1.1,DM:1,AM:.2,FW:.05}};
const SHOT={GK:0,CB:.5,FB:.4,DM:.6,AM:1.7,FW:3.6},PASS={GK:.1,CB:.3,FB:1.2,DM:1.1,AM:2.4,FW:1};
const has=(p,t)=>p.tr.includes(t);
function rate(sd){
  let a=0,m=0,d=0,gk=20,lead=0;const bl=balance(sd.xi.map(x=>x.p.s)).loss;
  for(const x of sd.xi){const e=eff(x.p,x.slot)*(x.p.id===sd.cap?CAP:1)-bl;if(x.slot==='GK')gk=e;a+=W.att[x.slot]*(e-45+(has(x.p,'speedster')?1.5:0));m+=W.mid[x.slot]*(e-45+(has(x.p,'engine')||has(x.p,'playmaker')?1.5:0));d+=W.def[x.slot]*(e-45+(has(x.p,'wall')?2:0));if(has(x.p,'leader'))lead=.5}
  // divisores fixos: jogar com menos homens num setor enfraquece o setor
  sd.a=45+a/7+lead;sd.m=45+m/7+lead;sd.d=45+d/7.5+lead;sd.gk=gk;
  let na=0,nd=0;for(const x of sd.xi){na+=W.att[x.slot];nd+=W.def[x.slot]}
  sd.na=na;sd.nd=nd;
}
export function createMatch(r,home,away,{neutral=false}={}){
  const mk=(l,i)=>({club:l.club,cap:l.cap||0,form:l.form,ment:l.ment||0,xi:l.xi.map(x=>({...x})),bench:l.bench.slice(),on:new Map(l.xi.map(x=>[x.p.id,0])),mins:new Map(),subs:5,goals:0,shots:0,home:i===0&&!neutral});
  const m={r,min:0,s:[mk(home,0),mk(away,1)],ev:[],done:false};m.s.forEach(rate);return m;
}
export const refresh=m=>m.s.forEach(rate);
export function substitute(m,i,outId,inId){
  const s=m.s[i],k=s.xi.findIndex(x=>x.p.id===outId),b=s.bench.findIndex(p=>p.id===inId);
  if(k<0||b<0||!s.subs)return false;
  s.subs--;const out=s.xi[k].p;s.mins.set(out.id,m.min-s.on.get(out.id));s.xi[k].p=s.bench.splice(b,1)[0];s.on.set(inId,m.min);
  m.ev.push({t:'sub',min:m.min,i,out,in:s.xi[k].p});rate(s);return true;
}
export const setMentality=(m,i,v)=>{m.s[i].ment=v};
const off=(m,i,k)=>{const s=m.s[i],p=s.xi[k].p;s.mins.set(p.id,m.min-s.on.get(p.id));s.xi.splice(k,1);rate(s)};
export function xgMin(A,B){ // gols esperados por minuto de A contra B
  const men=.09*(A.xi.length-B.xi.length);
  const q=.034*(A.a-B.d)+.026*(A.m-B.m)+.05*(A.na-7)/1.5-.05*(B.nd-7.5)/1.5+men+(A.home?.13:0)-(B.home?.09:0)+.11*A.ment+.10*B.ment+EDGE*edge(A.form,B.form);
  return 1.27/90*Math.exp(q);
}
// Gols esperados de um lado em 90 minutos, sem jogar (mesmas contas da partida).
export function expGoals(m,i){const A=m.s[i],B=m.s[1-i];let t=0,e=0;for(const x of A.xi){const v=SHOT[x.slot];t+=v;e+=v*eff(x.p,x.slot)}return 90*xgMin(A,B)*3.3*.303*Math.exp(.012*(e/t-B.gk))}
export function step(m,auto=[true,true]){
  if(m.done)return[];const r=m.r,n0=m.ev.length;m.min++;
  for(let i=0;i<2;i++){
    const A=m.s[i],B=m.s[1-i];
    if(r.chance(xgMin(A,B)*3.3)){ // chance criada; ~30% vira gol
      const sh=r.weighted(A.xi,x=>SHOT[x.slot]*Math.exp((x.p.s-60)*.02)*Math.exp(attrs(x.p)[2]*.03)*(has(x.p,'finisher')?1.2:1)),p=sh.p;A.shots++;
      const late=m.min>75&&has(p,'clutch')?.04:0,skill=.303*Math.exp(.012*(eff(p,sh.slot)*(p.id===A.cap?CAP:1)-B.gk))+(has(p,'finisher')?.025:0)+late;
      if(r.next()<skill){A.goals++;let as=null;if(r.chance(.7)&&A.xi.length>1)as=r.weighted(A.xi.filter(x=>x!==sh),x=>PASS[x.slot]*Math.exp(attrs(x.p)[1]*.03)*(has(x.p,'playmaker')?1.3:1)).p;m.ev.push({t:'goal',min:m.min,i,p,as})}
      else m.ev.push({t:r.chance(.5)?'save':'miss',min:m.min,i,p});
    }
    if(r.chance(.021)&&A.xi.length){const k=r.int(0,A.xi.length-1),x=A.xi[k];
      if(x.slot!=='GK'){if(r.chance(.035)){m.ev.push({t:'red',min:m.min,i,p:x.p});off(m,i,k)}else if(m.ev.some(e=>e.t==='yellow'&&e.p===x.p)){if(r.chance(.35)){m.ev.push({t:'red',min:m.min,i,p:x.p});off(m,i,k)}}else m.ev.push({t:'yellow',min:m.min,i,p:x.p})}}
    if(r.chance(.0011)){const k=r.int(0,A.xi.length-1),x=A.xi[k];if(x&&(!has(x.p,'professional')||r.chance(.8))){
      m.ev.push({t:'injury',min:m.min,i,p:x.p});const b=bestSub(A,x.slot);if(b&&A.subs)substitute(m,i,x.p.id,b.id);else if(A.xi.length>7)off(m,i,k)}}
  }
  if(m.min%15===0){
    for(const s of m.s){for(const x of s.xi)x.p.en=Math.max(20,x.p.en-(x.slot==='GK'?.8:2.9)*(has(x.p,'engine')?.75:1)*(s.ment>0?1.08:1));rate(s)}
    for(let i=0;i<2;i++)if(auto[i]&&m.min>=60)aiManage(m,i);
  }
  if(m.min>=90){m.done=true;for(const s of m.s)for(const x of s.xi)s.mins.set(x.p.id,90-s.on.get(x.p.id))}
  return m.ev.slice(n0);
}
const bestSub=(s,slot)=>{let b=null,v=0;for(const p of s.bench){const e=eff(p,slot);if(e>v){v=e;b=p}}return b};
function aiManage(m,i){
  const s=m.s[i],d=s.goals-m.s[1-i].goals;
  if(m.min>=75){if(d<0)s.ment=1;else if(d===1&&s.ment<1)s.ment=-1}
  for(let n=0;n<2&&s.subs>1;n++){let g=0,o,b;for(const x of s.xi){if(x.slot==='GK')continue;const q=bestSub(s,x.slot);if(!q)continue;const v=eff(q,x.slot)+(q.age<22?1.5:0)+1-eff(x.p,x.slot);if(v>g){g=v;o=x.p;b=q}}if(!o)break;substitute(m,i,o.id,b.id)}
}
export function playAll(m){while(!m.done)step(m);return m}
