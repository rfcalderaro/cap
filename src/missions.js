// Missões do dia: 3 por dia (48 partidas). Ao virar o dia, o que foi cumprido e não foi recolhido entra sozinho.
export const REWARD=2,DAY=48;
const A=[['win',3],['goals',6],['clean',2]];
export const dayOf=w=>Math.floor((w.tick||0)/DAY);
export function missions(w){
  const d=dayOf(w);if(w.mis?.d!==d){for(const x of w.mis?.l||[])if(x.n>=x.g&&!x.ok)w.gems=(w.gems||0)+REWARD;const a=A[d%3];w.mis={d,l:[[...a],['watch',1],['boost',1]].map(([k,g])=>({k,g,n:0,ok:0}))}}
  return w.mis.l;
}
export const hit=(w,k,n=1)=>{for(const x of missions(w))if(x.k===k&&!x.ok)x.n=Math.min(x.g,x.n+n)};
export const claim=(w,i)=>{const x=missions(w)[i];if(!x||x.ok||x.n<x.g)return 0;x.ok=1;w.gems=(w.gems||0)+REWARD;return REWARD};
export function afterMatch(w,me){const L=w.last,i=L.h===me.id?0:1;if(L.res>0)hit(w,'win');if(L.g[i])hit(w,'goals',L.g[i]);if(!L.g[1-i])hit(w,'clean')}
