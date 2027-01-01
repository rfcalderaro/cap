import assert from 'assert';import {createWorld,save,load} from '../src/world.js';import {playSeason,startSeason,week,weeks,pre} from '../src/season.js';import {COUNTRIES} from '../data/countries.js';
const w=createWorld(7);const BR=w.clubs.filter(c=>c.cc==='BR');assert.equal(w.clubs.length,196);assert.equal(BR.length,56);assert.equal(new Set(w.clubs.map(c=>c.name)).size,196);
const check=w=>{const seen=new Set;for(const c of w.clubs){assert(c.squad.length>=18&&c.squad.length<=30,c.name+' '+c.squad.length);for(const p of c.squad){assert(!seen.has(p.id));seen.add(p.id);assert.equal(p.club,c.id);assert(Number.isFinite(p.s)&&Number.isFinite(p.wage))}assert(Number.isFinite(c.cash))}for(const cc in w.leagues)for(const d of w.leagues[cc])assert.equal(d.length,14);for(const p of w.free)assert(!p.club&&!seen.has(p.id))};
for(let i=0;i<3;i++){const r=playSeason(w);for(const t of Object.values(r.tables)){assert(t.every(x=>x.p===156));assert.equal(t.reduce((a,x)=>a+x.gf-x.ga,0),0)}}
startSeason(w);while(w.week<weeks(w)){week(w);check(w)}
// salvar no meio e continuar dá o mesmo resultado
startSeason(w);for(let i=0;i<10;i++)week(w);const a=load(save(w)),b=load(save(w));for(let i=0;i<8;i++){week(a);week(b)}assert.equal(save(a),save(b));
for(let i=0;i<8;i++)week(w);const T=x=>JSON.stringify(x.tables);assert.equal(T(a),T(w),'save/load muda o jogo');
console.log('ok');
// clube humano: 3 temporadas com escalação e propostas
import {offersFor,acceptOffer,userBid,askPrice,willing,loanOut,starters} from '../src/market.js';import {marketValue} from '../src/players.js';import {fillSpots,choose,candidates,lock,boost,stats,DAY,SPOTS} from '../src/train.js';
{const w=createWorld(11,{human:{name:'Teste',city:'Natal'}}),me=w.clubs.find(c=>c.human);assert.equal(me.div,3);me.tactic={form:'4-4-2',ment:0};let sold=0,bought=0,offers=0,pos=[];
for(let s=0;s<3;s++){startSeason(w);while(w.week<weeks(w)){week(w);if(w.week<=47){me.squad.filter(p=>starters(me,p.pos).indexOf(p)>=3).forEach(p=>p.listed=1);offers+=w.inbox.length;for(const o of[...w.inbox])if(o.cash>marketValue(w.players.get(o.p))*.9&&acceptOffer(w,me,o))sold++;
 const c=[...w.players.values()].filter(p=>p.club!==me.id&&!p.loan&&!(w.clubs[p.club-1]?.human)&&p.s>me.str&&willing(me,p)).slice(0,40);for(const p of c){const from=w.clubs[p.club-1],k=from?askPrice(w,from,p)*1.1:0;if(k<me.cash*.5&&me.squad.length<27&&p.age<30){if(userBid(w,me,p,[],Math.round(k)).ok){bought++;break}}}}
 fillSpots(w,me);for(const p of me.squad)if(p.ct===w.season&&w.week===weeks(w)-2)p.ct+=2}
 const {endSeason}=await import('../src/season.js');const r=endSeason(w);check2(w);pos.push(me.hist.at(-1).d+1+'ª/'+me.hist.at(-1).pos)}
function check2(w){const seen=new Set;for(const c of w.clubs)for(const p of c.squad){assert(!seen.has(p.id));seen.add(p.id);assert.equal(p.club,c.id)}}
console.log('humano ok',{offers,sold,bought,pos:pos.join(' '),cash:(me.cash/1e6).toFixed(1),el:me.squad.length})}

import {advance,SLOT} from '../src/idle.js';
{const w=createWorld(5,{human:{name:'Idle',city:'Natal'}}),me=w.clubs.find(c=>c.human);me.tactic={form:'4-4-2',ment:0};startSeason(w);const t=1e12;w.next=t;let r=advance(w,me,t-1);assert.equal(r.n,0);r=advance(w,me,t+SLOT*2.5);assert.equal(r.n,4);assert(w.next>t+SLOT*2.5&&w.next%SLOT===0);assert.equal(r.w+r.d+r.l,4);
r=advance(w,me,t+SLOT*340);assert.equal(w.season,2);assert.equal(r.seasons.length,1);assert(me.squad.length>=16&&me.squad.length<=31,me.squad.length);console.log('idle ok',r.seasons,me.squad.length)}

// treino: 3 vagas, troca 1x por dia, esmeralda adianta 1 dia
{const w=createWorld(9,{human:{name:'Tr',city:'Natal'}}),me=w.clubs.find(c=>c.human);me.tactic={form:'4-4-2',ment:0};w.gems=5;startSeason(w);
for(const p of me.squad){const s=stats(p);assert(Math.max(...s)-Math.min(...s)<=4.01);assert(Math.abs(s.reduce((a,b)=>a+b)/5-p.s)<.01)}
assert.equal(fillSpots(w,me).length,SPOTS);assert(!choose(w,me,candidates(me)[0]));const a=me.trn[0].p,c=candidates(me)[0];assert(choose(w,me,c,a));const s0=c.s;week(w);
assert(lock(w,me.trn[0])===DAY-1&&!choose(w,me,candidates(me)[0],c.id));for(let i=1;i<DAY;i++)week(w);assert.equal(lock(w,me.trn[0]),0);const s1=c.s;assert(s1>s0);
const b=boost(w,me,c.id);assert(b.g>0&&w.gems===4&&!boost(w,me,c.id)&&lock(w,me.trn[0])===0);assert(Math.abs(stats(c).reduce((a,b)=>a+b)/5-c.s)<.05);console.log('treino ok',{dia:(s1-s0).toFixed(2),adiantar:b.g.toFixed(2),pot:(c.pot-c.s).toFixed(1)})}

// copa: 56 clubes, 6 fases, campeão único; patrocinador e missões
import {cupTie,CUP_AT} from '../src/cup.js';import {signSponsor,hasSponsor} from '../src/finance.js';import {missions,claim,hit,REWARD} from '../src/missions.js';
{const w=createWorld(21,{human:{name:'Copa',city:'Natal'}}),me=w.clubs.find(c=>c.human);me.tactic={form:'4-4-2',ment:0};w.gems=0;startSeason(w);assert.equal(w.cup.tie.length,24);assert.equal(w.cup.bye.length,8);assert(cupTie(w,me.id));
const c0=me.cash;assert(signSponsor(w,me,'safe')&&me.cash>c0&&!signSponsor(w,me,'win')&&hasSponsor(w,me));let seen=0;while(w.week<weeks(w)){week(w);if(w.last.cup)seen++}
assert(seen>=1);assert.deepEqual(w.cup.past.map(x=>x.length),[24,16,8,4,2,1]);assert(w.cup.champ);assert.equal(w.clubs.filter(c=>c.titles.some(t=>t.d===-1)).length,1);
const m=missions(w);assert.equal(m.length,3);assert.equal(claim(w,1),0);hit(w,'watch');const g=w.gems;assert.equal(claim(w,1),REWARD);assert.equal(claim(w,1),0);assert.equal(w.gems,g+REWARD);assert(load(save(w)).cup.champ);console.log('copa ok',w.clubs[w.cup.champ-1].name,w.cup.past.flat().filter(x=>x[4]).length+' nos pênaltis')}

import {daily,takeDaily,rival,record} from '../src/extras.js';import {captain} from '../src/lineup.js';
{const w=createWorld(33,{human:{name:'Ex',city:'Natal'}}),me=w.clubs.find(c=>c.human);me.tactic={form:'4-4-2',ment:0};w.gems=0;startSeason(w);const D=(d)=>new Date(2027,0,d,12);
assert.equal(takeDaily(w,D(1)),1);assert.equal(takeDaily(w,D(1)),0);assert.equal(takeDaily(w,D(2)),1);assert.equal(takeDaily(w,D(3)),2);assert.equal(takeDaily(w,D(5)),1);assert.equal(w.gems,5);
const rv=rival(w,me);assert(w.leagues.BR[3].includes(rv)&&rv!==me.id);assert(captain(me));const pick=me.squad.at(-1);me.cap=pick.id;assert.equal(captain(me),pick);me.squad.pop();assert(captain(me)&&captain(me)!==pick);me.squad.push(pick);
w.next=1e12;advance(w,me,1e12+SLOT*40);assert(w.rec.n>=18&&w.rec.w+w.rec.d+w.rec.l===w.rec.n);assert.equal(w.rec.gf,Object.values(w.rec.sc).reduce((a,b)=>a+b,0));console.log('extras ok',w.rec.n,w.rec.best)}

import {balance} from '../src/lineup.js';import {createMatch,playAll} from '../src/match.js';import {Rng} from '../src/rng.js';import {slots} from '../src/lineup.js';
{const r=new Rng(3),mk=(id,v)=>({club:id,form:'4-4-2',ment:0,bench:[],xi:slots('4-4-2').map((slot,i)=>({slot,p:{id:id*100+i,n:'',pos:slot,s:v[i],en:100,mo:65,tr:[],age:25}}))}),mix=(a,b)=>{const v=Array(11).fill(b);const ix=r.shuffle([...Array(11).keys()]).slice(0,3);for(const i of ix)v[i]=a;return v};
const duel=(f,n=3000)=>{let w=0,l=0;for(let i=0;i<n;i++){const A=mk(1,Array(11).fill(50)),B=mk(2,f()),h=i%2,m=playAll(createMatch(r,h?A:B,h?B:A)),d=(m.s[0].goals-m.s[1].goals)*(h?1:-1);if(d>0)w++;if(d<0)l++}return[w/n,l/n].map(x=>Math.round(x*100))};
const ex=duel(()=>mix(60,45)),same=duel(()=>mix(50+8*1.5,50-3*1.5));console.log('equilíbrio ok: parelho x 3 de 60 + 8 de 45',ex,'mesma média',same);assert(ex[0]>ex[1]+15&&same[0]>same[1]+10);
const up=k=>balance([...Array(3).fill(50+k),...Array(8).fill(50)]).eff;assert(up(15)<up(5)&&balance(Array(11).fill(52)).eff>up(8))}

// mercado todo dia: fora do 1º dia o negócio fica acertado e vale no 1º dia da próxima temporada
import {preIn,isOpen} from '../src/market.js';import {signings} from '../src/assist.js';import {endSeason as endS} from '../src/season.js';
{const w=createWorld(42,{human:{name:'Pre',city:'Natal'}}),me=w.clubs.find(c=>c.human);me.tactic={form:'4-4-2',ment:0};startSeason(w);while(w.week<120)week(w);assert(!isOpen(w));me.cash=2e7;
const x=signings(w,me,1)[0],from=x.p.club,c0=me.cash,n0=me.squad.length;const ok=userBid(w,me,x.p,[],x.k);assert(ok.ok);assert.equal(me.cash,c0-x.k);assert.equal(x.p.club,from);assert.equal(me.squad.length,n0);assert(!userBid(w,me,x.p,[],x.k).ok);
me.squad.forEach(p=>p.listed=1);let off;for(let i=0;i<60&&!off;i++){week(w);off=w.inbox.find(o=>!o.give)}assert(off,'chegam propostas fora do 1º dia');const o=w.clubs[off.club-1],oc=o.cash,sp=w.players.get(off.p);assert(acceptOffer(w,me,off));assert.equal(o.cash,oc-off.cash);assert.equal(sp.club,me.id);assert.equal(w.pre.length,2);
const w2=load(save(w));assert.equal(w2.pre.length,2);while(w.week<weeks(w))week(w);endS(w);startSeason(w);assert.equal(w.pre.length,0);assert.equal(w.came.length,2);if(w.players.has(x.p.id)){assert.equal(x.p.club,me.id);assert(me.squad.includes(x.p)&&!x.p.pre)}if(w.players.has(sp.id))assert.equal(sp.club,o.id);check2(w);console.log('mercado diário ok',w.came)}
function check2(w){const seen=new Set;for(const c of w.clubs)for(const p of c.squad){assert(!seen.has(p.id));seen.add(p.id);assert.equal(p.club,c.id);assert(!p.pre)}for(const p of w.free)assert(!p.club)}
