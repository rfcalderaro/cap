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
{const w=createWorld(5,{human:{name:'Idle',city:'Natal'}}),me=w.clubs.find(c=>c.human);me.tactic={form:'4-4-2',ment:0};startSeason(w);const t=1e12;w.next=t;let r=advance(w,me,t-1);assert.equal(r.n,0);r=advance(w,me,t+SLOT*2.5);assert.equal(r.n,3);assert.equal(w.next,t+SLOT*3);assert.equal(r.w+r.d+r.l,3);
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
