// Liga com amigos: 3 rodadas por dia (12h, 18h e 21h de Brasília), tabela de segunda a domingo.
// Ninguém precisa estar online: cada time joga com a última escalação enviada, e qualquer aparelho chega ao mesmo resultado.
import {Rng} from './rng.js';import {createMatch,playAll} from './match.js';import {lineupFor} from './season.js';import {kitOf} from './face.js';
export const HOURS=[12,18,21],RW=21,MAXM=20,MAXL=3,PRIZE_W=10;
const TZ=3*36e5,DAY=864e5,D=t=>Math.floor((t-TZ)/DAY);
export const weekOf=t=>Math.floor((D(t)+3)/7);
export const roundTime=(wk,r)=>(wk*7-3+Math.floor(r/3))*DAY+TZ+HOURS[r%3]*36e5;
export const nextRound=t=>{for(let k=weekOf(t);;k++)for(let r=0;r<RW;r++)if(roundTime(k,r)>t)return{wk:k,r,at:roundTime(k,r)}};
export const newCode=()=>{const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',b=crypto.getRandomValues(new Uint32Array(6));return[...b].map(x=>A[x%A.length]).join('')};
export const cleanCode=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);
// Retrato do time que os amigos enxergam: nada além do que aparece no jogo.
export function snapshot(w,me){
  const L=lineupFor(w,me),pk=p=>[p.id,p.n,p.pos,+p.s.toFixed(1),p.age,Math.round(p.mo),p.tr.join()];
  return{n:me.name,c:JSON.stringify(me.crest),k:JSON.stringify(kitOf(me)),d:me.div,t:me.titles.length,s:+me.str.toFixed(1),l:JSON.stringify({f:L.form,m:L.ment||0,cap:L.cap||0,xi:L.xi.map(x=>[x.slot,...pk(x.p)]),b:L.bench.slice(0,5).map(pk)})};
}
const mkP=a=>({id:a[0],n:a[1],pos:a[2],s:Math.max(1,Math.min(99,+a[3]||1)),age:a[4],mo:a[5],tr:a[6]?a[6].split(','):[],en:100,inj:0,ban:0});
export const lineup=(m,i)=>{const l=JSON.parse(m.l);return{club:i,form:l.f,ment:l.m,cap:l.cap,xi:l.xi.slice(0,11).map(([slot,...a])=>({slot,p:mkP(a)})),bench:l.b.map(mkP)}};
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h};
export function pairs(ids,r){const a=[...ids].sort();if(a.length%2)a.push(null);const n=a.length,k=r%Math.max(1,n-1),rot=[a[0],...a.slice(1).map((_,i)=>a[1+(i+k)%(n-1)])],o=[];for(let i=0;i<n/2;i++){const x=rot[i],y=rot[n-1-i];if(x&&y)o.push((r+i)%2?[x,y]:[y,x])}return o}
export function playRound(code,wk,r,ms){const t=roundTime(wk,r),on=ms.filter(m=>m.j<=t),by=new Map(on.map(m=>[m.id,m]));
  return pairs([...by.keys()],r).map(([h,a])=>{const m=playAll(createMatch(new Rng(hash(code+wk+'.'+r+h+a)),lineup(by.get(h),1),lineup(by.get(a),2)));return{h,a,x:m.s[0].goals,y:m.s[1].goals}})}
// Rodadas que já passaram e ainda não têm resultado.
export function due(code,wk,res,ms,now,since){const o={};for(let r=0;r<RW;r++){const t=roundTime(wk,r);if(t<=now&&t>=since&&!res[r]){const g=playRound(code,wk,r,ms);if(g.length)o[r]=g}}return o}
export function table(res,ms){const T=new Map(ms.map(m=>[m.id,{id:m.id,p:0,w:0,gf:0,ga:0,pts:0}]));for(const r in res)for(const g of res[r])for(const[i,f,a]of[[g.h,g.x,g.y],[g.a,g.y,g.x]]){const x=T.get(i);if(!x)continue;x.p++;x.gf+=f;x.ga+=a;if(f>a){x.w++;x.pts+=3}else if(f===a)x.pts++}
  const s=i=>ms.find(m=>m.id===i).s;return[...T.values()].sort((a,b)=>b.pts-a.pts||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf||s(b.id)-s(a.id)||(a.id<b.id?-1:1))}
// Acesso à nuvem. F = módulo Firebase, db = banco, uid = conta.
export function api(F,db,uid){
  const L=c=>F.doc(db,'leagues',c),M=(c,u)=>F.doc(db,'leagues',c,'members',u),W=(c,k)=>F.doc(db,'leagues',c,'weeks',String(k));
  const put=(c,s,j)=>F.setDoc(M(c,uid()),{...s,j,at:Date.now()});
  const league=async c=>{const d=await F.getDoc(L(c));return d.exists()?d.data():null};
  const members=async c=>(await F.getDocs(F.collection(db,'leagues',c,'members'))).docs.map(d=>({...d.data(),id:d.id}));
  return{
    async create(name,s){for(let i=0;i<4;i++){const c=newCode();if(await league(c))continue;await F.setDoc(L(c),{name:name.slice(0,24),owner:uid(),at:Date.now()});await put(c,s,Date.now());return c}throw Error('código')},
    async join(c,s){if(!await league(c))return 'nao';const d=await F.getDoc(M(c,uid()));await put(c,s,d.exists()?d.data().j:Date.now());const n=(await members(c)).length;if(n>MAXM&&!d.exists()){await F.deleteDoc(M(c,uid()));return 'cheia'}return 'ok'},
    async push(c,s){const d=await F.getDoc(M(c,uid()));if(d.exists())await put(c,s,d.data().j)},
    leave:c=>F.deleteDoc(M(c,uid())),
    async open(c,now=Date.now()){
      const l=await league(c);if(!l)return null;const ms=await members(c),k=weekOf(now),o={code:c,name:l.name,ms,wk:k,res:{},prev:{}};
      for(const q of[k-1,k]){if(roundTime(q,RW-1)<l.at)continue;const d=await F.getDoc(W(c,q)),res=d.exists()?{...d.data().r}:{};
        const add=due(c,q,res,ms,now,l.at);if(Object.keys(add).length)await F.runTransaction(db,async t=>{const x=await t.get(W(c,q)),r=x.exists()?{...x.data().r}:{};for(const i in add)r[i]??=add[i];Object.assign(res,r);t.set(W(c,q),{r})});o[q===k?'res':'prev']=res}
      return o}
  };
}
