// Viabilidade do jogador: passivo (só o assistente) e ativo simples, a partir da 4ª divisão.
import {createWorld} from '../src/world.js';import {startSeason,week,weeks,endSeason,pre} from '../src/season.js';import {userBid,askPrice,willing,starters,wageDemand,wageRoom,acceptOffer} from '../src/market.js';import {canTrain,marketValue,potEff,trainSession} from '../src/players.js';import {upgradeCost,revenue,fixed} from '../src/finance.js';
const [,,mode,seed,S=10]=process.argv;const w=createWorld(+seed,{human:{name:'Eu',city:'Natal',size:2}}),me=w.clubs.find(c=>c.human);me.tactic={form:'4-4-2',ment:0};let buys=0;
for(let s=0;s<S;s++){startSeason(w);while(w.week<weeks(w)){week(w);
 if(mode==='ativo'){while(w.extra>0){const p=me.squad.filter(canTrain).sort((a,b)=>(b.pot-b.s)*(b.age<24?1.5:1)-(a.pot-a.s)*(a.age<24?1.5:1))[0];if(!p)break;w.extra--;trainSession(p)}
  if(w.week<48&&w.week%4===2){for(const o of[...w.inbox]){const p=w.players.get(o.p);if(p&&!o.give&&o.cash>marketValue(p)*1.05&&starters(me,p.pos).indexOf(p)>=1)acceptOffer(w,me,o)}
   let best=null,bv=1;for(const p of w.players.values()){if(p.club===me.id||p.loan||p.age>28||me.squad.length>26||!willing(me,p))continue;const st=starters(me,p.pos),ref=st[p.pos==='GK'?0:1]?.s??30,g=potEff(p)-ref;if(g<2)continue;const k=p.club?askPrice(w,w.clubs[p.club-1],p)*1.08:0;if(k>me.cash*.7||wageDemand(me,p)>wageRoom(me)+ (st.at(-1)?.wage||0))continue;const v=g/(1+k/Math.max(1,me.cash));if(v>bv){bv=v;best=[p,k]}}
   if(best&&userBid(w,me,best[0],[],Math.ceil(best[1])).ok)buys++}
  if(w.week===weeks(w)-1){for(const k of['train','acad'])if(me[k]<10&&me.cash-upgradeCost(me[k])>.25*revenue(me)&&fixed(me)<.27*revenue(me)){me.cash-=upgradeCost(me[k]);me[k]++}}}
 }endSeason(w)}
console.log(mode,seed,me.hist.map(h=>`${h.d+1}ª/${h.pos}(${Math.round(h.str)})`).join(' '),'caixa',(me.cash/1e6).toFixed(1),'compras',buys,'el',me.squad.length);
