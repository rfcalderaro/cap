import {marketValue,fairWage,potEff,POS} from './players.js';
import {squadStrength,FORMATIONS} from './lineup.js';
import {revenue,wages,fixed} from './finance.js';
import {clamp} from './rng.js';
import {news} from './news.js';import {WINDOW} from './config.js';
// Mercado: as mesmas funções respondem à IA e às propostas do jogador.
export const DEPTH={GK:2,CB:4,FB:4,DM:4,AM:4,FW:4},MAX_SQUAD=28,MIN_SQUAD=20,MAX_FOREIGN=7,FEE_TAX=.06;
export const PERS={ // perfil do técnico
  offensive:{form:['4-3-3','4-4-2'],ment:1,spend:.6,wage:.66,pay:1,youth:0},
  defensive:{form:['5-4-1','4-5-1'],ment:-1,spend:.55,wage:.65,pay:1,youth:0},
  youth:{form:['4-4-2','4-3-3'],ment:0,spend:.5,wage:.62,pay:.97,youth:1},
  spender:{form:['4-3-3','3-5-2'],ment:0,spend:.9,wage:.74,pay:1.12,youth:0},
  thrifty:{form:['4-4-2','4-5-1'],ment:0,spend:.4,wage:.58,pay:.9,youth:.3}};
const pers=c=>PERS[c.coach?.pers]||PERS.offensive;
export const starters=(c,pos)=>c.squad.filter(p=>p.pos===pos).sort((a,b)=>b.s-a.s);
const need=(pos)=>FORMATIONS['4-4-2'][pos];
export const foreign=c=>c.squad.reduce((n,p)=>n+(p.c!==c.cc),0);
export const glory=c=>Math.min(.36,c.titles.reduce((t,x)=>t+(x.d===0&&c.hist.length-x.s<5?.09:0),0)); // campeão recente paga mais: o elenco se valoriza
export function wageDemand(c,p){return fairWage(p.s)*(p.age<21?.7:1)*(1+clamp((p.s-c.str)*.02,-.08,.3))*(1+glory(c))}
export const wageRoom=c=>revenue(c)*pers(c).wage-wages(c);
export const willing=(c,p)=>p.s<c.str+11&&(p.c===c.cc||foreign(c)<MAX_FOREIGN);
// Quanto o clube pede pelo jogador.
export function askPrice(w,c,p){
  const r=starters(c,p.pos).indexOf(p),n=need(p.pos);let m=r<n?1.2+(p.s>c.str+4?.25:0):r<n*2?.98:.75;
  if(p.ct<=w.season)m*=.7;if(c.cash<0)m*=.75;if(p.listed)m*=.85;if(pers(c).youth&&p.age<22)m*=1.15;
  return marketValue(p)*m;
}
// Quanto o clube aceita pagar: ganho no time, perfil e quanto dinheiro tem sobrando.
export function maxBid(c,p,extra=0){
  const s=starters(c,p.pos),ref=s[Math.min(need(p.pos),s.length)-1]?.s??30,gain=potEff(p)*(pers(c).youth?.5:.25)+p.s*(pers(c).youth?.5:.75)-ref;
  const liq=clamp(Math.pow(Math.max(1,c.cash)/(.35*revenue(c)),.25),.75,1.4);
  return Math.min(marketValue(p)*pers(c).pay*liq*(1+clamp(gain,-6,10)*.045),Math.max(0,c.cash*pers(c).spend)+extra);
}
export function move(w,p,to,fee,kind='buy'){
  const from=w.clubs[p.club-1];
  if(from){from.squad.splice(from.squad.indexOf(p),1);from.cash+=fee*(1-FEE_TAX)}
  if(to){p.wage=wageDemand(to,p);to.squad.push(p);to.cash-=fee;p.club=to.id;p.ct=w.season+w.rng.int(1,4)-(p.age>31?1:0);if(p.ct<w.season)p.ct=w.season;p.mo=Math.min(100,p.mo+8)}
  p.listed=0;const t={s:w.season,p:p.n,pid:p.id,from:from?.id||0,to:to?.id||0,fee:Math.round(fee),kind,f:+p.s.toFixed(1),age:p.age,v:Math.round(marketValue(p))};
  w.stat.deals.push(t);for(const c of[from,to])if(c){c.deals.push(t);if(c.deals.length>40)c.deals.shift()}
  if(from)from.str=squadStrength(from.squad);if(to)to.str=squadStrength(to.squad);
  return t;
}
export const canRelease=(c,p)=>c.squad.length>MIN_SQUAD-2&&c.squad.filter(q=>q.pos===p.pos).length>need(p.pos)+(p.pos==='GK'?1:0);
// Proposta: `to` quer `want` de `from`, oferece `give` (jogadores) e `cash`. Resposta: aceita, contraproposta ou recusa.
export function respond(w,to,from,want,give=[],cash=0){
  if(!willing(to,want))return{ok:false,why:'player'};
  if(!canRelease(from,want)&&!give.some(g=>g.pos===want.pos))return{ok:false,why:'squad'};
  let got=cash*(1-FEE_TAX);
  for(const g of give){if(!willing(from,g))return{ok:false,why:'player'};const s=starters(from,g.pos),ref=s[Math.min(need(g.pos),s.length)-1]?.s??30;got+=marketValue(g)*clamp(1+(g.s-ref)*.03,.55,1.2)}
  const ask=askPrice(w,from,want);
  if(got>=ask)return{ok:true};
  const miss=(ask-got)/(1-FEE_TAX);
  return miss<ask*.6?{ok:false,counter:{cash:Math.ceil((cash+miss)/1e4)*1e4}}:{ok:false,why:'low'};
}
export function buildIndex(w){const ix={};for(const q of POS)ix[q]=[];for(const p of w.players.values())if(p.club&&!p.loan)ix[p.pos].push(p);for(const q of POS)ix[q].sort((a,b)=>a.s-b.s);return ix}
const lb=(a,s)=>{let l=0,h=a.length;while(l<h){const m=l+h>>1;a[m].s<s?l=m+1:h=m}return l};
export function aiWindow(w,c,ix){
  const r=w.rng,P=pers(c);
  // lista de dispensáveis: sobra na posição, salário acima do orçamento ou caixa negativo
  const over=wageRoom(c)<0||c.cash<0;
  for(const q of POS){const s=starters(c,q);s.forEach((p,i)=>{p.listed=i>=DEPTH[q]||(over&&i>=need(q)&&r.chance(.5))||(c.cash<0&&r.chance(.2))?1:0})}
  if(over){const v=[...c.squad].sort((a,b)=>(b.wage/fairWage(b.s)*b.wage)-(a.wage/fairWage(a.s)*a.wage));v.slice(0,3).forEach(p=>p.listed=1)}
  // carência: posição com pior titular em relação ao time, ou sem reserva
  const gaps=POS.map(q=>{const s=starters(c,q),n=need(q);return{q,v:(s[n-1]?.s??25)-c.str-(s.length<DEPTH[q]?6:0)+r.range(-3,3),ref:s[n-1]?.s??25,short:s.length<DEPTH[q]}}).sort((a,b)=>a.v-b.v);
  for(const g of gaps.slice(0,2)){
    if(c.squad.length>=MAX_SQUAD)break;
    const a=ix[g.q],lo=lb(a,g.short&&g.v>-4?c.str-9:g.ref+.5),hi=lb(a,Math.max(g.ref+1,c.str)+9);let best=null,bv=0;
    const room=wageRoom(c);
    const test=(p,price)=>{const wd=wageDemand(c,p);if(wd>Math.max(room,g.short?fairWage(c.str-6):0)||!willing(c,p))return;const mx=price?maxBid(c,p):1e12;if(mx<price)return;const val=(p.s-g.ref+8)+(P.youth?1.2:.4)*(potEff(p)-p.s)-(p.age>30?(p.age-30)*1.6:0)-4*price/Math.max(1,c.cash)-3*wd/Math.max(1,room);if(val>bv){bv=val;best={p,price,mx}}};
    for(let i=0;i<14&&hi>lo;i++){const p=a[r.int(lo,hi-1)],f=p.club;if(!f||f===c.id||p.loan)continue;const fc=w.clubs[f-1];if(fc.human||!canRelease(fc,p)||(p.moved===w.season))continue;test(p,askPrice(w,fc,p))}
    for(const p of w.free)if(p.pos===g.q&&p.s>c.str-9&&!p.club)test(p,0);
    if(best){const{p,price,mx}=best;const fee=price?price+(Math.min(mx,price*1.25)-price)*r.range(0,.5):0;p.moved=w.season;const from=w.clubs[p.club-1];if(!from)w.free.splice(w.free.indexOf(p),1);move(w,p,c,fee,from?'buy':'free');if(fee>1.5e7||(p.s>c.str+6&&fee>3e6))news(w,'transfer',{p:p.n,from:from.id,to:c.id,fee:Math.round(fee)})}
  }
  if(r.chance(.25))trySwap(w,c,gaps,ix);
  if(r.chance(.35))tryLoan(w,c);
}
function trySwap(w,c,gaps,ix){
  const r=w.rng,g=gaps[0],a=ix[g.q],lo=lb(a,g.ref+1),hi=lb(a,g.ref+8);if(hi<=lo)return;
  for(let i=0;i<10;i++){
    const want=a[r.int(lo,hi-1)],o=w.clubs[want.club-1];if(!o||o===c||o.human||want.moved===w.season||want.loan)continue;
    // oferece quem sobra aqui e serve lá
    const give=c.squad.filter(p=>!p.loan&&p.moved!==w.season&&p.pos!==g.q&&canRelease(c,p)&&p.s>(starters(o,p.pos)[need(p.pos)-1]?.s??30)&&starters(c,p.pos).indexOf(p)>=need(p.pos)-1).sort((x,y)=>y.s-x.s)[0];
    if(!give||wageDemand(c,want)-give.wage>wageRoom(c))continue;
    let cash=0,a1=respond(w,c,o,want,[give],0);if(a1.counter){cash=a1.counter.cash;if(cash>c.cash*pers(c).spend||cash+marketValue(give)>marketValue(want)*1.35)continue;a1=respond(w,c,o,want,[give],cash)}
    if(!a1.ok)continue;
    want.moved=give.moved=w.season;move(w,want,c,cash,'swap');move(w,give,o,0,'swap');w.stat.swaps++;
    news(w,'swap',{a:want.n,b:give.n,from:o.id,to:c.id,cash});return;
  }
}
function tryLoan(w,c){ // empresta jovem sem espaço a um clube menor que o usará
  const r=w.rng,p=c.squad.find(p=>!p.loan&&p.age<22&&p.s<c.str-7&&p.pot>c.str-4&&p.moved!==w.season);if(!p||!canRelease(c,p)||c.squad.length<23)return;
  const o=w.clubs.filter(o=>o.cc===c.cc&&o!==c&&!o.human&&Math.abs(o.str-p.s)<4&&o.squad.length<26);if(!o.length)return;
  const t=r.pick(o);c.squad.splice(c.squad.indexOf(p),1);p.loan=c.id;p.club=t.id;p.moved=w.season;t.squad.push(p);c.lent+=p.wage*.5;w.stat.loans++;
}
export function endLoans(w){for(const p of w.players.values())if(p.loan){const t=w.clubs[p.club-1],h=w.clubs[p.loan-1];t.squad.splice(t.squad.indexOf(p),1);h.squad.push(p);p.club=h.id;p.loan=0}for(const c of w.clubs)c.lent=0}

// ---- lado do jogador ----
// Negocia-se todo dia. No 1º dia da temporada a troca é na hora; nos outros, fica acertada e vale no 1º dia da próxima.
export const isOpen=w=>w.week<WINDOW;
const moved=(w,p)=>p.pre||(isOpen(w)&&p.moved===w.season);
export const preIn=w=>(w.pre||[]).filter(d=>d.in);
const hold=(w,d)=>{(w.pre??=[]).push(d);for(const i of[d.p,...d.give])w.players.get(i).pre=1};
// Quem compra já separa o dinheiro. Se o jogador parar de jogar antes, o dinheiro volta.
export function settle(w,me){
  const L=w.pre||[],out=[];w.pre=[];
  for(const d of L){const o=w.clubs[d.club-1],[buyer,seller]=d.in?[me,o]:[o,me],p=w.players.get(d.p),g=d.give.map(i=>w.players.get(i));buyer.cash+=d.cash;for(const q of[p,...g])if(q)delete q.pre;
    if(!p||p.club!==(seller?.id||0)||g.some(q=>!q||q.club!==buyer.id)){out.push({n:d.n,ok:0,in:d.in});continue}
    if(!seller)w.free.splice(w.free.indexOf(p),1);p.moved=w.season;move(w,p,buyer,d.cash,g.length?'swap':seller?'buy':'free');for(const q of g){q.moved=w.season;move(w,q,seller,0,'swap')}out.push({n:d.n,ok:1,in:d.in})}
  return out;
}
const interested=(w,o,me,p)=>!o.human&&o!==me&&o.squad.length<MAX_SQUAD&&willing(o,p)&&wageDemand(o,p)<Math.max(wageRoom(o),0)+p.wage*.3&&p.s>o.str-8;
export function offersFor(w,me){
  const r=w.rng,put=(o,p,cash,give)=>w.inbox.push({id:w.nextId++,club:o.id,p:p.id,cash,give:give?.id||0});
  const mine=me.squad.filter(p=>!p.loan&&!moved(w,p)),tgt=mine.filter(p=>p.listed);
  for(const p of r.shuffle(mine.filter(p=>!p.listed)).slice(0,2))if(p.s>me.str-4)tgt.push(p);
  w.inbox=(w.inbox||[]).filter(o=>w.players.get(o.p)?.club===me.id&&(!o.give||w.players.get(o.give)?.club===o.club)).slice(-6);
  for(const p of tgt){if(w.inbox.some(o=>o.p===p.id))continue;
    const c=r.shuffle(w.clubs.filter(o=>interested(w,o,me,p)&&maxBid(o,p)>marketValue(p)*.6)).slice(0,p.listed?2:1);
    for(const o of c){
      const top=maxBid(o,p);
      if(r.chance(.35)){const g=o.squad.filter(g=>!g.loan&&!moved(w,g)&&g.pos!==p.pos&&canRelease(o,g)&&willing(me,g)&&Math.abs(g.s-me.str)<8&&marketValue(g)<top*1.2).sort((a,b)=>b.s-a.s)[0];
        if(g){put(o,p,Math.max(0,Math.round((top*.95-marketValue(g))/1e4)*1e4),g);continue}}
      put(o,p,Math.max(1e4,Math.round(top*r.range(.8,.97)/1e4)*1e4));
    }
  }
}
// Pedir outro valor numa proposta recebida: a IA paga até o limite dela.
export function haggle(w,off,cash){const o=w.clubs[off.club-1],p=w.players.get(off.p),g=w.players.get(off.give);return cash+(g?marketValue(g):0)<=maxBid(o,p)*1.02&&cash<=o.cash}
export function acceptOffer(w,me,off){
  const o=w.clubs[off.club-1],p=w.players.get(off.p),g=off.give&&w.players.get(off.give);
  const gone=(w.pre||[]).filter(d=>!d.in&&!d.give.length).length;if(!p||p.pre||g?.pre||p.club!==me.id||o.cash<off.cash||(g&&g.club!==o.id)||(!g&&me.squad.length-gone<=16))return false;
  if(!isOpen(w)){o.cash-=off.cash;hold(w,{p:p.id,n:p.n,club:o.id,give:g?[g.id]:[],cash:off.cash});p.listed=0;w.inbox=w.inbox.filter(x=>x.p!==off.p&&(!off.give||x.give!==off.give));return true}
  p.moved=w.season;move(w,p,o,off.cash,g?'swap':'buy');if(g){g.moved=w.season;move(w,g,me,0,'swap')}
  w.inbox=w.inbox.filter(x=>x.p!==off.p&&x.give!==off.give||(!off.give&&x.p!==off.p));return true;
}
export function userBid(w,me,p,give,cash){
  const op=isOpen(w);if(me.squad.length+preIn(w).length-(w.pre||[]).filter(d=>!d.in).length-give.length>=MAX_SQUAD)return{ok:false,why:'full'};if(cash>me.cash)return{ok:false,why:'cash'};
  if(moved(w,p)||give.some(g=>g.pre))return{ok:false,why:'moved'};
  if(!p.club){if(!willing(me,p))return{ok:false,why:'player'};if(!op){hold(w,{in:1,p:p.id,n:p.n,club:0,give:[],cash:0});return{ok:true}}w.free.splice(w.free.indexOf(p),1);p.moved=w.season;move(w,p,me,0,'free');return{ok:true}}
  const o=w.clubs[p.club-1],a=respond(w,me,o,p,give,cash);
  if(a.ok&&!op){me.cash-=cash;hold(w,{in:1,p:p.id,n:p.n,club:o.id,give:give.map(g=>g.id),cash});w.inbox=(w.inbox||[]).filter(x=>!give.some(g=>g.id===x.p));return a}
  if(a.ok){p.moved=w.season;move(w,p,me,cash,give.length?'swap':'buy');for(const g of give){g.moved=w.season;move(w,g,o,0,'swap')}w.inbox=(w.inbox||[]).filter(x=>!give.some(g=>g.id===x.p))}
  return a;
}
export function loanOut(w,me,p){
  const o=w.clubs.filter(o=>o.cc===me.cc&&o!==me&&!o.human&&Math.abs(o.str-p.s)<5&&o.squad.length<27).sort((a,b)=>Math.abs(a.str-p.s)-Math.abs(b.str-p.s))[0];
  if(!o||me.squad.length<=18||p.pre||p.moved===w.season)return null;
  me.squad.splice(me.squad.indexOf(p),1);p.loan=me.id;p.club=o.id;p.moved=w.season;p.listed=0;o.squad.push(p);me.lent+=p.wage*.5;return o;
}
