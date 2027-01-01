import {FIT,POS} from './players.js';
export const FORMATIONS={'4-4-2':{GK:1,CB:2,FB:2,DM:2,AM:2,FW:2},'4-3-3':{GK:1,CB:2,FB:2,DM:1,AM:2,FW:3},'4-5-1':{GK:1,CB:2,FB:2,DM:2,AM:3,FW:1},'3-5-2':{GK:1,CB:3,FB:2,DM:1,AM:2,FW:2},'5-4-1':{GK:1,CB:3,FB:2,DM:2,AM:2,FW:1}};
// Duelo: quem está na chave vence os dois da lista. EDGE muda os gols esperados dos dois lados.
export const BEATS={'4-3-3':['3-5-2','4-4-2'],'3-5-2':['4-4-2','4-5-1'],'4-4-2':['4-5-1','5-4-1'],'4-5-1':['5-4-1','4-3-3'],'5-4-1':['4-3-3','3-5-2']},EDGE=.12;
export const edge=(a,b)=>BEATS[a]?.includes(b)?1:BEATS[b]?.includes(a)?-1:0;
export const eff=(p,slot)=>p.s*FIT[p.pos][slot]*(.62+.38*Math.min(1,p.en/92))*(.96+.08*p.mo/100);
const ORDER=['GK','CB','DM','FW','FB','AM'];
export const available=p=>!p.inj&&!p.ban;
// Melhor onze para a formação: mesma função usada no botão "escalar automático" do jogador.
export function autoLineup(squad,form){
  const f=FORMATIONS[form],pool=squad.filter(available),used=new Set(),xi=[];
  for(const slot of ORDER)for(let i=0;i<f[slot];i++){
    let b=null,bs=-1;for(const p of pool){if(used.has(p))continue;const e=eff(p,slot);if(e>bs){bs=e;b=p}}
    if(b){used.add(b);xi.push({p:b,slot})}
  }
  xi.sort((a,b)=>POS.indexOf(a.slot)-POS.indexOf(b.slot));
  const rest=pool.filter(p=>!used.has(p)).sort((a,b)=>b.s-a.s),gk=rest.find(p=>p.pos==='GK');
  const bench=(gk?[gk]:[]).concat(rest.filter(p=>p.pos!=='GK')).slice(0,8);
  return{form,xi,bench};
}
export function squadStrength(squad){ // força média do melhor onze em condição plena
  const f=FORMATIONS['4-4-2'];let t=0,n=0;
  for(const s in f){const a=squad.filter(p=>p.pos===s).map(p=>p.s).sort((x,y)=>y-x).slice(0,f[s]);for(let i=0;i<f[s];i++){t+=a[i]??25;n++}}
  return t/n;
}

export const slots=form=>Object.entries(FORMATIONS[form]).flatMap(([q,n])=>Array(n).fill(q));
// Escalação escolhida à mão (ids por vaga); vagas vazias ou com indisponíveis são completadas sozinhas.
export function pickLineup(squad,form,ids){
  if(!ids)return autoLineup(squad,form);
  const sl=slots(form),by=new Map(squad.map(p=>[p.id,p])),used=new Set(),xi=sl.map((slot,i)=>{const p=by.get(ids[i]);if(p&&available(p)&&!used.has(p)){used.add(p);return{p,slot}}return{p:null,slot}});
  for(const x of xi)if(!x.p){let b=null,v=-1;for(const p of squad)if(available(p)&&!used.has(p)&&eff(p,x.slot)>v){v=eff(p,x.slot);b=p}if(b){x.p=b;used.add(b)}}
  const rest=squad.filter(p=>available(p)&&!used.has(p)).sort((a,b)=>b.s-a.s),gk=rest.find(p=>p.pos==='GK');
  return{form,xi:xi.filter(x=>x.p),bench:(gk?[gk]:[]).concat(rest.filter(p=>p.pos!=='GK')).slice(0,8)};
}
// Capitão: +3% nos próprios atributos em campo e moral para quem jogou. Sem escolha, é o líder ou o mais experiente entre os melhores.
export const CAP=1.03;
export function captain(c){const p=c.cap&&c.squad.find(p=>p.id===c.cap);if(p)return p;let b=null,v=-1;for(const p of c.squad){const q=p.s+p.age*.35+(p.tr.includes('leader')?6:0);if(q>v){v=q;b=p}}return b}
// Equilíbrio: a força do time é a média menos uma parte do desvio padrão dos 11. Até FREE de desvio não custa nada.
// Com K=.7, subir só três jogadores muito acima do resto deixa o time pior, e não melhor.
export const BAL_K=.7,BAL_FREE=2;
export function balance(v){const n=v.length||1,m=v.reduce((a,b)=>a+b,0)/n,sd=Math.sqrt(v.reduce((a,b)=>a+(b-m)**2,0)/n),loss=Math.max(0,sd-BAL_FREE)*BAL_K;return{mean:m,sd,loss,eff:m-loss,pct:Math.round(100*Math.max(0,1-Math.max(0,sd-BAL_FREE)/10))}}
