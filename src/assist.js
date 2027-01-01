// Assistente: escolhe o próximo passo mais útil para quem não quer mexer em tudo.
import {marketValue,potEff,POS} from './players.js';import {askPrice,willing,wageDemand,wageRoom,starters,MAX_SQUAD,preIn,canRelease} from './market.js';
import {FORMATIONS,pickLineup,autoLineup,eff} from './lineup.js';import {upgradeCost,revenue,fixed,hasSponsor} from './finance.js';import {windowOpen} from './season.js';import {pending} from './train.js';
export const PRICE=1.08; // pagando isso, o clube vendedor sempre aceita
const starterRef=(me,q)=>{const s=starters(me,q),n=FORMATIONS[me.tactic.form][q];return s[Math.min(n,s.length)-1]};
// Reforços que cabem no caixa e no salário e são melhores que o titular mais fraco da posição.
export function signings(w,me,n=3,skip=[]){
  const op=windowOpen(w),busy=new Set(preIn(w).map(d=>w.players.get(d.p)?.pos));if(me.squad.length+preIn(w).length>=MAX_SQUAD)return[];
  const ref=Object.fromEntries(POS.map(q=>[q,starterRef(me,q)])),room=wageRoom(me),out=[];
  for(const p of w.players.values()){
    if(p.club===me.id||p.loan||p.pre||busy.has(p.pos)||(op&&p.moved===w.season)||p.age>31||skip.includes(p.id))continue;
    const r=ref[p.pos],gain=p.s-(r?.s??30);if(gain<1.5||!willing(me,p)||(p.club&&!canRelease(w.clubs[p.club-1],p)))continue;
    const k=p.club?Math.ceil(askPrice(w,w.clubs[p.club-1],p)*PRICE/1e4)*1e4:0;if(k>me.cash*.8||wageDemand(me,p)>Math.max(0,room)+(r?.wage||0)*.6)continue;
    out.push({p,k,gain,old:r,v:gain+(potEff(p)-p.s)*.4-Math.max(0,p.age-28)-3*k/Math.max(1,me.cash)});
  }
  return out.sort((a,b)=>b.v-a.v).slice(0,n);
}
const xiSum=L=>L.xi.reduce((t,x)=>t+eff(x.p,x.slot),0);
export function nextStep(w,me){
  const sk=w.skips||[];if(!hasSponsor(w,me))return{t:'spon',id:'sp'};
  if(me.tactic.xi&&!sk.includes('xi'+w.week)&&xiSum(autoLineup(me.squad,me.tactic.form))-xiSum(pickLineup(me.squad,me.tactic.form,me.tactic.xi))>12)return{t:'xi',id:'xi'+w.week};
  for(const o of w.inbox||[]){const p=w.players.get(o.p);if(!p||o.give||sk.includes(o.id))continue;const i=starters(me,p.pos).indexOf(p);if(i>=FORMATIONS[me.tactic.form][p.pos]&&me.squad.length>18&&o.cash>=marketValue(p)*.8)return{t:'sell',id:o.id,o,p}}
  {const n=pending(w,me);if(n>0)return{t:'train',id:'tr',n}}
  const s=signings(w,me,1,sk)[0];if(s)return{t:'buy',id:s.p.id,...s};
  const k=me.train<=me.acad?'train':'acad',c=upgradeCost(me[k]);if(!windowOpen(w)&&me[k]<10&&me.cash-c>.3*revenue(me)&&fixed(me)<.3*revenue(me)&&!sk.includes('up'+w.season))return{t:'up',id:'up'+w.season,k,c};
  return null;
}
