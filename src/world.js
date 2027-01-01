import {Rng,clamp} from './rng.js';
import {COUNTRIES} from '../data/countries.js';
import {newPlayer,newName,fairWage,youthPos} from './players.js';
import {DEPTH,PERS} from './market.js';
import {squadStrength} from './lineup.js';
import {randomCrest} from './crest.js';
import {N} from './config.js';
export {N,ROUNDS,MOVE} from './config.js';
const DIVS=[66,61,57,53.5];
export function newCoach(w,cc,level){const r=w.rng;return{n:newName(r,cc,w.names),cc,age:r.int(36,60),pers:r.pick(Object.keys(PERS)),skill:clamp(r.norm(50+(level-55)*.5,11),20,95),since:w.season,form:0}}
export function createWorld(seed,{human=null}={}){
  const w={seed,rng:new Rng(seed),season:1,week:0,nextId:1,names:new Set(),players:new Map(),clubs:[],leagues:{},free:[],coaches:[],news:[],awards:[],stat:{deals:[],swaps:0,loans:0,sacked:0,broke:0}};
  const r=w.rng;
  for(const cc in COUNTRIES){const C=COUNTRIES[cc];if(C.off)continue;
    // cidades maiores tendem a começar mais acima, com bastante sorte
    const list=C.clubs.map(c=>({...c,k:c.size+r.norm(0,.8)})).sort((a,b)=>b.k-a.k);
    w.leagues[cc]=Array.from({length:C.divs},()=>[]);
    list.forEach((d,i)=>{const div=Math.floor(i/N),isH=human&&cc===(human.cc||'BR')&&i===list.length-1;w.leagues[cc][div].push(addClub(w,cc,isH?{...d,...human}:d,div,isH).id)});
  }
  for(let i=0;i<40;i++)w.coaches.push(newCoach(w,r.pick(Object.keys(w.leagues)),50));
  return w;
}
function addClub(w,cc,d,div,human){
  const r=w.rng,C=COUNTRIES[cc],lvl=DIVS[div]+C.level*(div?.8:1)+r.norm(0,2.2),pot=[25e3,30e3,36e3][d.size-1]*r.range(.85,1.15);
  const infra=clamp(Math.round([6.5,4.5,3,2][div]+C.level*.12+r.norm(0,.7)),1,10);
  const c={id:w.clubs.length+1,cc,name:d.name,city:d.city,size:d.size,crest:d.crest||randomCrest(r),div,human:!!human,cash:0,pot,fans:pot*[1,.7,.52,.4][div],mood:55,stad:Math.round(pot*[.95,.7,.53,.42][div]/500)*500,train:infra,acad:clamp(infra+r.int(-1,1),1,10),coach:null,squad:[],lent:0,str:0,hist:[],titles:[],deals:[],rivals:{},trust:60,pts0:0};
  w.clubs.push(c);
  for(const q in DEPTH)for(let i=0;i<DEPTH[q];i++){
    const age=r.int(17,34),st=i<DEPTH[q]/2?2:-4,a=q==='GK'?age-3:age,s=lvl+st+r.norm(0,3)-(a<22?(22-a)*1.7:0);
    const p=newPlayer(w,r.chance(cc==='BR'?.04:.16)?r.pick(Object.keys(COUNTRIES).filter(x=>x!==cc)):cc,q,age,s,s+(a<27?Math.abs(r.norm(0,1.1))*(27-a):0));
    p.club=c.id;p.wage=fairWage(p.s);p.ct=w.season+r.int(0,3);c.squad.push(p);
  }
  c.str=squadStrength(c.squad);if(!human)c.coach=newCoach(w,cc,lvl);
  c.cash=C.money*[14e6,7e6,3.2e6,1.6e6][div]*r.range(.5,1.2);
  return c;
}
export function youth(w,c,n){ // novos da base
  const r=w.rng,C=COUNTRIES[c.cc],out=[];
  for(let i=0;i<n;i++){const age=r.int(16,18),pot=clamp(r.norm(44+1.9*c.acad+C.level*.5+(c.cc==='BR'?1.5:0),9.5),30,96),s=pot-r.range(13,25)+(age-16)*2;
    const p=newPlayer(w,c.cc,youthPos(r),age,s,pot);p.club=c.id;p.wage=fairWage(p.s)*.6;p.ct=w.season+3;c.squad.push(p);out.push(p)}
  return out;
}
// ---- salvar/carregar ----
export function save(w){return JSON.stringify({...w,rng:w.rng.s,names:0,stat:{...w.stat,deals:w.stat.deals.slice(-60)},players:[...w.players.values()],free:w.free.map(p=>p.id),clubs:w.clubs.map(c=>({...c,squad:c.squad.map(p=>p.id)}))})}
export function load(j){const o=JSON.parse(j);o.rng=new Rng(o.rng);o.players=new Map(o.players.map(p=>[p.id,p]));o.names=new Set([...o.players.values()].map(p=>p.n));o.free=o.free.map(i=>o.players.get(i));for(const c of o.clubs)c.squad=c.squad.map(i=>o.players.get(i));return o}
