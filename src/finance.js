import {COUNTRIES} from '../data/countries.js';
import {clamp} from './rng.js';
import {ROUNDS} from './config.js';
const HOME=ROUNDS/2,GATE=13/HOME; // o ingresso é calibrado para 13 jogos grandes em casa; mais jogos dividem a mesma receita
// Regras de dinheiro, iguais para IA e jogador. Valores por temporada.
export const TV=[14e6,8.4e6,5.6e6,3.9e6],TICKET=[27,18,13,10],SPONSOR=[125,95,75,65];
export const upkeep=l=>1.1e5*l**1.7;
export const upgradeCost=l=>1.2e6*l**1.6;        // do nível l para l+1 (treino, base)
export const stadCost=(seats)=>seats*620;
export const stadUpkeep=c=>c.stad*42;
export const wages=c=>{let t=0;for(const p of c.squad)t+=p.wage*(p.loan?.5:1);return t+c.lent};
export const attendance=c=>Math.min(c.stad,c.fans*(.65+.5*c.mood/100));
export function revenue(c,div=c.div){
  const m=COUNTRIES[c.cc].money;return m*(TV[div]*1.12+attendance(c)*TICKET[div]*13+c.fans*SPONSOR[div]);
}
export const fixed=c=>upkeep(c.train)+upkeep(c.acad)+stadUpkeep(c);
export function weekly(c,homeGame){
  const m=COUNTRIES[c.cc].money;let v=m*(TV[c.div]*.75+c.fans*SPONSOR[c.div])/ROUNDS-(wages(c)+fixed(c))/ROUNDS;
  if(homeGame)v+=m*attendance(c)*TICKET[c.div]*GATE;c.cash+=v;
}
// O restante da TV é pago por posição: campeão recebe 1,3x da média desta parte.
export const prize=(c,pos,n)=>COUNTRIES[c.cc].money*TV[c.div]*.37*(1.3-.6*(pos-1)/(n-1));
// Imposto sobre caixa parado: evita acúmulo sem fim e inflação. Vale para todos.
export const idleTax=(c)=>Math.max(0,c.cash-.8*revenue(c))*.35;
export function fansStep(c,pos,n){
  const div=[1,.7,.52,.4][c.div],perf=1-(pos-1)/(n-1),tgt=c.pot*div*(.72+.5*perf);
  c.fans+=(tgt-c.fans)*.3;c.mood=clamp(c.mood*.5+(30+55*perf)*.5,10,100);
}

// Patrocinador da temporada: garantido (tudo agora), por vitória na liga ou por terminar entre os 3 primeiros.
export const sponsorOffers=c=>{const v=x=>Math.round(revenue(c)*x/1e4)*1e4,u=x=>Math.round(revenue(c)*x/1e3)*1e3;return{safe:v(.08),win:u(.0015),goal:v(.25)}};
export const hasSponsor=(w,c)=>c.spo?.s===w.season;
export function signSponsor(w,c,k){if(hasSponsor(w,c))return false;const v=sponsorOffers(c)[k];if(v===undefined)return false;c.spo={s:w.season,k,v,t:0};if(k==='safe'){c.cash+=v;c.spo.t=v}return true}
export const sponsorWin=(w,c)=>{if(hasSponsor(w,c)&&c.spo.k==='win'){c.cash+=c.spo.v;c.spo.t+=c.spo.v}};
export function sponsorEnd(w,c,pos){if(!hasSponsor(w,c)){if(c.human)signSponsor(w,c,'safe');return}if(c.spo.k==='goal'&&pos<=3){c.cash+=c.spo.v;c.spo.t=c.spo.v}}
