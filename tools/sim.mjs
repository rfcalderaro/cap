import fs from 'fs';import {createWorld,save,load} from '../src/world.js';import {playSeason,club} from '../src/season.js';import {marketValue} from '../src/players.js';import {revenue,wages} from '../src/finance.js';
const [,,S=50,seeds='1',out]=process.argv;const avg=a=>a.reduce((x,y)=>x+y,0)/(a.length||1);
for(const seed of seeds.split(',')){
  const w=createWorld(+seed),L=Object.keys(w.leagues),log=[],t0=Date.now(),orig=new Map(w.clubs.map(c=>[c.id,c.div])),gm=[];
  for(let s=0;s<S;s++){const r=playSeason(w);
    const g=Object.values(r.tables).flat();const d=w.stat.deals.filter(x=>x.fee>0);
    const ds=[0,1,2,3].map(k=>avg(r.tables['BR'+k].map(x=>club(w,x.id).hist.at(-1).str)));
    // índice de preço: taxa paga / referência fixa pela força e idade
    log.push({s:s+1,champs:r.champs,pts:r.tables.BR0[0].pts,ds,en:avg(r.tables.EN0.map(x=>club(w,x.id).hist.at(-1).str)),gpg:g.reduce((a,x)=>a+x.gf,0)/(g.length*78),idx:d.reduce((a,x)=>a+x.fee,0)/d.reduce((a,x)=>a+x.v,0),fee:avg(d.map(x=>x.fee)),n:d.length,max:Math.max(...d.map(x=>x.fee)),free:w.stat.deals.filter(x=>x.kind==='free').length,swaps:w.stat.swaps,loans:w.stat.loans,sacked:w.stat.sacked,broke:w.stat.broke,cash:avg(w.clubs.map(c=>c.cash)),brcash:avg(w.leagues.BR[0].map(i=>club(w,i).cash)),pl:w.players.size,top:Math.max(...[...w.players.values()].map(p=>p.s)),wr:avg(w.clubs.map(c=>wages(c)/revenue(c))),infra:avg(w.clubs.map(c=>c.train+c.acad))/2,sq:avg(w.clubs.map(c=>c.squad.length))})}
  const f=(x,n=1)=>+x.toFixed(n);
  console.log(`seed ${seed} ${(Date.now()-t0)/1000}s  save ${f(save(w).length/1e6)}MB`);
  for(const l of log)if(l.s<=2||l.s%8===0||l.s==S)console.log(l.s,'BR',l.ds.map(x=>f(x)).join('/'),'EN',f(l.en),'pts',l.pts,'gols',f(l.gpg,2),'idx',f(l.idx,2),'fee',f(l.fee/1e6,2),'n',l.n,'max',f(l.max/1e6),'free',l.free,'sw',l.swaps,'ln',l.loans,'dem',l.sacked,'queb',l.broke,'cx',f(l.cash/1e6),'cxBR1',f(l.brcash/1e6),'jog',l.pl,'top',f(l.top),'fol',f(l.wr,2),'inf',f(l.infra),'el',f(l.sq));
  for(const cc of L){const seq=log.map(l=>l.champs[cc]),cnt={};seq.forEach(x=>cnt[x]=(cnt[x]||0)+1);let st=1,mx=1;for(let i=1;i<seq.length;i++){st=seq[i]===seq[i-1]?st+1:1;mx=Math.max(mx,st)}
    const e=Object.entries(cnt).sort((a,b)=>b[1]-a[1]);console.log(cc,'campeões',e.length,'top',e.slice(0,4).map(x=>club(w,x[0]).name+' '+x[1]).join(', '),'seq',mx,'orig',[0,1,2,3].map(d=>e.filter(x=>orig.get(+x[0])===d).length).join('/'))}
  if(out)fs.writeFileSync(out,JSON.stringify({log,clubs:w.clubs.map(c=>({id:c.id,cc:c.cc,name:c.name,city:c.city,crest:c.crest,div:c.div,hist:c.hist,titles:c.titles,coach:c.coach.n,pers:c.coach.pers,o:orig.get(c.id)})),awards:w.awards.slice(-12),news:w.news.slice(-60)}));
}
