import {clamp} from './rng.js';
import {youth,newCoach} from './world.js';
import {N,ROUNDS,MOVE,TURNS,WINDOW,pre} from './config.js';
import {ensureCup,cupNow,cupRound,shootout,winner} from './cup.js';export {pre};
import {autoLineup,squadStrength,pickLineup,captain} from './lineup.js';
import {createMatch,playAll} from './match.js';
import {growWeek,fairWage,POS} from './players.js';
import {trainClub} from './train.js';
import {PERS,DEPTH,MAX_SQUAD,buildIndex,aiWindow,offersFor,endLoans,settle,move,starters,wageDemand} from './market.js';
import {weekly,prize,idleTax,fansStep,revenue,fixed,upgradeCost,stadCost,workCost,WMAX,signSponsor,sponsorWin,sponsorEnd} from './finance.js';
import {news} from './news.js';
// `week` = uma partida (30 min reais).
export const MARKET_TICKS=4;
export {weeks,round} from './cal.js';import {weeks,round,rounds,align} from './cal.js';
export const windowOpen=w=>w.week<WINDOW;
export const club=(w,id)=>w.clubs[id-1];
export const fixtures=(ids,r)=>Array.from({length:TURNS},()=>turn(ids,r)).flat();
function turn(ids,r){const a=r.shuffle([...ids]),n=a.length,out=[];
  for(let k=0;k<n-1;k++){const rd=[];for(let i=0;i<n/2;i++){const x=a[i],y=a[n-1-i];rd.push((i===0?k%2:i%2)?[x,y]:[y,x])}out.push(rd);a.splice(1,0,a.pop())}
  return out.concat(out.map(rd=>rd.map(([x,y])=>[y,x])));}
export function startSeason(w){
  w.week=0;delete w.cal;w.inbox=[];w.stat.deals=[];for(const c of w.clubs)if(c.human)for(const p of c.squad)p.s0=p.s;w.stat.swaps=w.stat.loans=w.stat.sacked=w.stat.broke=0;w.tables={};w.fix={};
  for(const cc in w.leagues)w.leagues[cc].forEach((ids,d)=>{w.fix[cc+d]=fixtures(ids,w.rng);w.tables[cc+d]=ids.map(id=>({id,p:0,w:0,d:0,l:0,gf:0,ga:0,pts:club(w,id).pts0}))});
  for(const c of w.clubs)if(!c.human)signSponsor(w,c,'safe');ensureCup(w);const hu=w.clubs.find(c=>c.human);w.came=hu&&w.pre?.length?settle(w,hu):[];align(w);
}
export const sorted=t=>[...t].sort((a,b)=>b.pts-a.pts||b.w-a.w||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf||a.id-b.id);
export function lineupFor(w,c){
  if(c.human&&c.tactic){return{club:c.id,cap:captain(c)?.id,ment:c.tactic.ment,...pickLineup(c.squad,c.tactic.form,c.tactic.xi)}}
  const P=PERS[c.coach.pers],a=autoLineup(c.squad,P.form[0]),b=autoLineup(c.squad,P.form[1]),v=l=>l.xi.reduce((t,x)=>t+x.p.s,0);
  return{club:c.id,cap:captain(c)?.id,ment:P.ment,...(v(a)>=v(b)?a:b)};
}
export function applyResult(w,m,key){
  const [A,B]=m.s;if(key){const t=w.tables[key],ra=t.find(x=>x.id===A.club),rb=t.find(x=>x.id===B.club);
  for(const[x,y,g,h]of[[ra,rb,A.goals,B.goals],[rb,ra,B.goals,A.goals]]){x.p++;x.gf+=g;x.ga+=h;if(g>h){x.w++;x.pts+=3}else if(g===h){x.d++;x.pts++}else x.l++}}
  for(const e of m.ev){if(e.t==='goal'){e.p.go++;if(e.as)e.as.as++}if(e.t==='red')e.p.ban=2;if(e.t==='injury'){e.p.inj=Math.max(1,Math.round(w.rng.range(1,5)**(e.p.tr.includes('glass')?1.6:1.25)*(e.p.club===A.club?1-.12*(club(w,A.club).turf||0):1)));e.p.en=Math.min(e.p.en,70)}}
  m.s.forEach((s,i)=>{const d=s.goals-m.s[1-i].goals,c=club(w,s.club),cb=s.mins.get(s.cap)>0?(w.players.get(s.cap)?.tr.includes('leader')?1.6:.8):0;for(const[id,mn]of s.mins){const p=w.players.get(id);if(mn>0){p.ap++;p.wkm=mn/90;p.rt+=6+clamp(d,-2,2)*.25+(p.s-c.str)*.04}p.mo=clamp(p.mo+(d>0?3:d<0?-3:0)+cb,10,100)}for(const e of m.ev)if(e.t==='goal'&&e.i===i){e.p.rt+=.9;if(e.as)e.as.rt+=.5}
    c.form=((c.form||'')+(d>0?'W':d<0?'L':'D')).slice(-5)});
}
// Uma semana: janela de mercado na pré-temporada, depois rodada, treino e contas.
export function week(w,{onMatch=null}={}){
  const r=w.rng,P=pre(w),W=P+2*ROUNDS,rd=round(w);ensureCup(w);
  if(windowOpen(w)){
    const tick=Array.from({length:MARKET_TICKS},(_,k)=>Math.floor(k*WINDOW/MARKET_TICKS)).includes(w.week);
    if(tick){const ix=buildIndex(w);for(const c of r.shuffle(w.clubs.filter(c=>!c.human)))aiWindow(w,c,ix)}
    if(w.week%4===1)for(const c of w.clubs)if(c.human)offersFor(w,c);
    if(w.week===P||w.week===WINDOW-1)fillSquads(w);if(w.week===WINDOW-1)w.inbox=[]}
  else if(w.week%16===1)for(const c of w.clubs)if(c.human)offersFor(w,c);
  if(rd<0){let on=new Set;if(cupNow(w)){const ro=w.cup.r;on=new Set(w.cup.tie.flat());cupRound(w,(h,a)=>{const H=club(w,h),A=club(w,a),hu=H.human||A.human,m=shootout((hu&&onMatch?.(w,H,A,'cup'))||playAll(createMatch(r,lineupFor(w,H),lineupFor(w,A))),r);applyResult(w,m,null);if(hu)w.last={...summary(w,m,H.human?H:A,false),cup:ro+1};return m})}
    friendlies(w,onMatch,on)}
  else{
    for(const key in w.fix)for(const[h,a]of w.fix[key][rd]){const H=club(w,h),A=club(w,a);
      const m=(onMatch&&(H.human||A.human)&&onMatch(w,H,A,key))||playAll(createMatch(r,lineupFor(w,H),lineupFor(w,A)));
      applyResult(w,m,key);if(m.s[0].goals!==m.s[1].goals)sponsorWin(w,m.s[0].goals>m.s[1].goals?H:A);if(H.human||A.human)w.last=summary(w,m,H.human?H:A,false);weekly(H,true);weekly(A,false);
      const d=m.s[0].goals-m.s[1].goals,gap=H.str-A.str;if((d>0&&gap<-9)||(d<0&&gap>9))news(w,'upset',{win:d>0?h:a,lose:d>0?a:h,sc:[m.s[0].goals,m.s[1].goals]})}
    if(rd===Math.floor(rounds(w)/3)||rd===Math.floor(rounds(w)*2/3))for(const c of w.clubs)reviewCoach(w,c,.45);
  }
  for(const c of w.clubs){const foc=c.focus??1;trainClub(w,c);
    for(const p of c.squad){growWeek(p,c.train,c.coach?.skill??50,foc,p.wkm||0,r,W);
      p.en=Math.min(100,p.en+(100-p.en)*.4+8-2*foc);if(p.inj)p.inj--;if(p.ban)p.ban--;
      p.mo+=((p.wkm?62:c.squad.indexOf(p)>18||p.age<21?55:44)-p.mo)*.08;p.wkm=0;if(c.human){(p.h??=[]).push(+p.s.toFixed(2));if(p.h.length>120)p.h=p.h.filter((_,i)=>i%2)}}}
  w.week++;w.tick=(w.tick||0)+1;
}
// Amistosos: contam como ritmo de jogo e cansam menos; a partida do jogador é disputada de verdade.
export function friendlyRival(w,c){const o=w.leagues[c.cc].flat().filter(i=>i!==c.id&&Math.abs(club(w,i).str-c.str)<7);return club(w,o[(w.season*31+w.week*7+c.id)%o.length]||w.leagues[c.cc].flat().find(i=>i!==c.id))}
// Reservas nos amistosos: dá ritmo e evolução a quem joga pouco (opção do jogador; técnicos formadores sempre fazem isso).
export const usesReserves=c=>c.human?c.friRes!==false:c.coach.pers==='youth';
export function friendlyLineup(w,c,res=usesReserves(c)){const L=lineupFor(w,c);if(!res)return L;
  const on=new Set(L.xi.map(x=>x.p)),B=autoLineup(c.squad.filter(p=>!on.has(p)),L.form);if(B.xi.length<11)for(const x of L.xi)if(B.xi.length<11&&!B.xi.some(y=>y.slot==='GK'&&x.slot==='GK'))B.xi.push(x);const in_=new Set(B.xi.map(x=>x.p));return{...L,...B,bench:B.bench.concat(L.xi.map(x=>x.p).filter(p=>!in_.has(p))).slice(0,8)}}
export const friendlyMatch=(w,c,o)=>createAndPlay(w,friendlyLineup(w,c),friendlyLineup(w,o,usesReserves(c)));
const createAndPlay=(w,a,b)=>playAll(createMatch(w.rng,a,b));
function friendlies(w,onMatch,skip){
  for(const c of w.clubs){if(skip.has(c.id))continue;if(c.human){const o=friendlyRival(w,c),m=onMatch?.(w,c,o,null)||friendlyMatch(w,c,o);w.last=summary(w,m,c,true);for(const s of m.s)for(const id of s.mins.keys()){const p=w.players.get(id);p.en=Math.min(100,p.en+8)}continue}
    for(const x of friendlyLineup(w,c).xi){x.p.wkm=.6;x.p.en=Math.max(20,x.p.en-(x.slot==='GK'?3:9))}}
  for(const c of w.clubs)if(c.human&&!skip.has(c.id))for(const s of w.last.ids){const p=w.players.get(s);if(p&&p.club===c.id)p.wkm=.6}
}
export const summary=(w,m,c,fr)=>{const i=m.s[0].club===c.id?0:1;return{fm:[m.s[i].form,m.s[1-i].form],fr,s:w.season,wk:w.week,h:m.s[0].club,a:m.s[1].club,g:[m.s[0].goals,m.s[1].goals],res:m.pen?(winner(m)===i?1:-1):Math.sign(m.s[i].goals-m.s[1-i].goals),...(m.pen?{pen:m.pen}:{}),sc:m.ev.filter(e=>e.t==='goal').map(e=>[e.min,e.p.n,e.i]),ids:[...m.s[i].mins].filter(x=>x[1]>0).map(x=>x[0])}};
function fillSquads(w){ // elenco mínimo: agentes livres e, se faltar, garotos da base
  const by={};for(const p of w.free)(by[p.pos]??=[]).push(p);for(const q in by)by[q].sort((a,b)=>b.s-a.s);
  for(const c of w.clubs)for(const q of POS){let n=DEPTH[q]-1-(q==='GK'?0:0);n=q==='GK'?2:n;let have=c.squad.filter(p=>p.pos===q).length;
    while(have<n){const a=by[q]||[],i=a.findIndex(p=>p.s<c.str+4&&p.c===c.cc);if(i>=0&&a[i].s>c.str-16){const p=a.splice(i,1)[0];w.free.splice(w.free.indexOf(p),1);move(w,p,c,0,'free');p.wage*=.8}else{const[p]=youth(w,c,1);p.pos=q}have++}}
}
function reviewCoach(w,c,k){
  if(c.human)return;const key=c.cc+c.div,t=sorted(w.tables[key]),pos=t.findIndex(x=>x.id===c.id)+1,exp=1+t.filter(x=>club(w,x.id).str>c.str).length;
  c.trust=clamp(c.trust+(exp-pos)*3+(pos<=3?8:0)-(pos>N-MOVE?8:0),0,100);
  if(c.trust<28&&w.rng.chance(k))sack(w,c,pos);
}
function sack(w,c,pos){
  const r=w.rng,o=c.coach;w.coaches.sort((a,b)=>Math.abs(a.skill-50-(c.str-55)*.5)-Math.abs(b.skill-50-(c.str-55)*.5));
  c.coach=w.coaches.splice(r.int(0,Math.min(5,w.coaches.length-1)),1)[0];c.coach.since=w.season;c.trust=60;w.stat.sacked++;
  if(o.age<66)w.coaches.push(o);while(w.coaches.length<40)w.coaches.push(newCoach(w,r.pick(Object.keys(w.leagues)),r.range(42,70)));
  news(w,'sacked',{c:c.id,o:o.n,n:c.coach.n,pos});
}
export function endSeason(w){
  const r=w.rng,res={season:w.season,champs:{},tables:{}};
  // classificação, prêmios, história, torcida
  for(const cc in w.leagues)w.leagues[cc].forEach((ids,d)=>{const t=sorted(w.tables[cc+d]);res.tables[cc+d]=t;if(d===0)res.champs[cc]=t[0].id;
    t.forEach((x,i)=>{const c=club(w,x.id);c.cash+=prize(c,i+1,N);sponsorEnd(w,c,i+1);c.hist.push({s:w.season,d,pos:i+1,str:+c.str.toFixed(1),pts:x.pts,cash:Math.round(c.cash)});
      if(i===0){c.titles.push({s:w.season,d});news(w,'champion',{c:c.id,d})}fansStep(c,i+1,N);
      for(const j of[i-1,i+1])if(t[j]){const o=t[j].id;c.rivals[o]=(c.rivals[o]||0)*.9+(i<4?3:1)+(club(w,o).city===c.city?3:0)}});
    const ps=ids.flatMap(id=>club(w,id).squad),top=ps.reduce((a,b)=>b.go>a.go?b:a),mvp=ps.reduce((a,b)=>b.rt+b.s*.15>a.rt+a.s*.15?b:a);
    if(d===0||cc===(w.clubs.find(c=>c.human)?.cc||'BR'))w.awards.push({s:w.season,cc,d,scorer:[top.n,top.go,top.club],mvp:[mvp.n,+(mvp.rt/Math.max(1,mvp.ap)).toFixed(1),mvp.club]})});
  for(const c of w.clubs)reviewCoach(w,c,.7);
  // acesso e rebaixamento
  for(const cc in w.leagues){const L=w.leagues[cc];const up=[],dn=[];for(let d=0;d<L.length-1;d++){dn[d]=res.tables[cc+d].slice(-MOVE).map(x=>x.id);up[d]=res.tables[cc+(d+1)].slice(0,MOVE).map(x=>x.id)}
    for(let d=0;d<L.length-1;d++){L[d]=L[d].filter(i=>!dn[d].includes(i)).concat(up[d]);L[d+1]=L[d+1].filter(i=>!up[d].includes(i)).concat(dn[d]);
      for(const i of up[d]){const c=club(w,i);c.div=d;for(const p of c.squad)p.wage*=1.12;news(w,'up',{c:i,d})}for(const i of dn[d]){const c=club(w,i);c.div=d+1;for(const p of c.squad)p.wage*=.72;news(w,'down',{c:i,d:d+1})}}}
  endLoans(w);
  // idade, aposentadoria, contratos
  w.season++;
  for(const p of w.free){if(!p.pre&&(p.age>32||r.chance(.45)||p.s<34))p.gone=1}w.free=w.free.filter(p=>!p.gone||(w.players.delete(p.id),w.names.delete(p.n),0));
  for(const p of w.players.values()){p.age++;p.tot[0]+=p.ap;p.tot[1]+=p.go;p.tot[2]+=p.as;p.ap=p.go=p.as=p.rt=0;p.en=100;p.inj=Math.max(0,p.inj-6);p.ban=0;
    const a=p.pos==='GK'?p.age-3:p.age;if(a>=33&&r.chance((a-32)*.17)||a>=39){const c=club(w,p.club);if(c)c.squad.splice(c.squad.indexOf(p),1);else w.free.splice(w.free.indexOf(p),1);if(p.tot[0]>1000&&p.s>62)news(w,'retire',{p:p.n,c:p.club,ap:p.tot[0],go:p.tot[1]});w.players.delete(p.id);w.names.delete(p.n)}}
  for(const c of w.clubs){
    c.str=squadStrength(c.squad);const drop=p=>{c.squad.splice(c.squad.indexOf(p),1);p.club=0;p.ct=0;w.free.push(p)};
    // no clube do jogador, o assistente renova com a mesma regra, se a renovação automática estiver ligada
    if(!c.human||c.autoRenew!==false){for(const p of[...c.squad]){if(p.pre)p.ct=Math.max(p.ct,w.season);if(p.ct>=w.season)continue;const i=starters(c,p.pos).indexOf(p),keep=i<DEPTH[p.pos]&&(p.s>c.str-11||p.age<21)&&p.age<35,big=p.s>c.str+7&&r.chance(.6);
        if(keep&&!big){p.wage=wageDemand(c,p);p.ct=w.season+r.int(1,3)}else drop(p)}
      // renovação antecipada de quem cresceu
      for(const p of c.squad)if(p.wage<fairWage(p.s)*.55&&p.s>c.str-2&&r.chance(.6)){p.wage=wageDemand(c,p)*.95;p.ct=Math.max(p.ct,w.season+2)}
      for(const p of[...c.squad].sort((a,b)=>a.s-b.s))if(c.squad.length>(c.human?MAX_SQUAD:MAX_SQUAD-3)&&!p.pre&&starters(c,p.pos).length>3&&(p.age>22||p.pot<c.str-3))drop(p);
    }
    else for(const p of[...c.squad])if(p.ct<w.season&&!p.pre)drop(p); // contrato vencido: sai de graça, como em qualquer clube
    const y=youth(w,c,2+(r.chance(c.acad/16)?1:0)).sort((a,b)=>b.pot-a.pot)[0];if(y.pot>86)news(w,'gem',{p:y.n,c:c.id,age:y.age});
    c.cash-=idleTax(c);c.pts0=0;c.pot=clamp(c.pot*Math.exp(r.norm(0,.12))+(30500-c.pot)*.05,18e3,46e3);invest(w,c);
    if(c.coach){c.coach.age++;c.coach.skill=clamp(c.coach.skill+r.norm(c.coach.age<50?.5:-.4,1.5),20,95);if(c.coach.age>67&&!c.human)sack(w,c,0)}
    c.str=squadStrength(c.squad);
  }
  if(w.awards.length>400)w.awards.splice(0,100);
  return res;
}
function invest(w,c){
  const rev=revenue(c),r=w.rng;
  if(c.cash<-.3*rev){ // quebrou: dívida renegociada, perde estrutura, craque e pontos
    w.stat.broke++;c.cash=0;c.pts0=-15;c.train=Math.max(1,c.train-1);c.acad=Math.max(1,c.acad-1);for(const p of c.squad.filter(p=>!p.pre).sort((a,b)=>b.wage-a.wage).slice(0,3)){c.squad.splice(c.squad.indexOf(p),1);p.club=0;w.free.push(p)}news(w,'broke',{c:c.id});return}
  if(c.human)return;
  if(c.cash<0||fixed(c)>.36*rev){const k=c.train>=c.acad?'train':'acad';if(c[k]>1)c[k]--;return}
  for(let i=0;i<2;i++){const spare=c.cash-.3*rev;if(spare<=0)return;
    const k=(PERS[c.coach.pers].youth?r.chance(.65):r.chance(.4))?'acad':'train';
    if(c.fans*.98>c.stad&&stadCost(2000,c.stad)<spare&&r.chance(.6)){c.cash-=stadCost(2000,c.stad);c.stad+=2000}
    else if(c[k]<10&&upgradeCost(c[k])<spare&&fixed(c)<.27*rev){c.cash-=upgradeCost(c[k]);c[k]++}
    else{const q=['conf','shop','turf'].sort((x,y)=>(c[x]||0)-(c[y]||0))[0],v=workCost(c,q);if((c[q]||0)<WMAX&&v<spare*.5){c.cash-=v;c[q]=(c[q]||0)+1}}}
}
export function playSeason(w,o){startSeason(w);while(w.week<weeks(w))week(w,o);return endSeason(w)}
