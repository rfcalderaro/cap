// Avisos agendados no próprio celular (só no app). Nada sai do aparelho e não há servidor.
import {tr} from './lang.js';import {money} from './i18n.js';import {SLOT} from './idle.js';import {inCup,cupWait} from './cup.js';import {weeks,windowOpen} from './season.js';import {lock} from './train.js';import {nextRound} from './friends.js';
export function alerts(w,me,now=Date.now(),on=()=>true){
  const o=[],at=(k,t,title,body)=>{const h=new Date(t).getHours();if(t>now+6e4&&t<now+7*864e5&&h>=8&&h<23)o.push({id:k,at:t,title:tr(title),body:tr(body)})},first=Math.max(now,w.next);
  if(w.cup&&!w.cup.champ&&inCup(w,me.id))at(1,first+(cupWait(w)-1)*SLOT-5*6e4,'Copa Cap!','Seu jogo começa em 5 minutos.');
  const d=new Date(now);d.setDate(d.getDate()+1);d.setHours(19,0,0,0);at(2,+d,'Prêmio do dia','Sua esmeralda está esperando.');
  const L=(me.trn||[]).map(x=>lock(w,x)).filter(Boolean);if(L.length)at(3,first+(Math.max(...L)-1)*SLOT+6e4,'Treino','Você já pode trocar quem está treinando.');
  {const n=new Date(first+(weeks(w)-w.week)*SLOT);if(n.getHours()<8)n.setHours(8,0,0,0);at(4,+n,'Nova temporada','Mercado: hoje as trocas valem na hora.')}
  if(!on('g'))o.length=0;
  if(on('f')&&w.fl?.length){let t=now;for(let i=0,n=0;i<9&&n<3;i++){const r=nextRound(t);t=r.at;if(r.r%3===2){at(10+n,t+2*6e4,'Liga dos amigos','Saiu a rodada de hoje. Veja a tabela!');n++}}}
  return o.sort((a,b)=>a.at-b.at);
}

// Resumo a cada 3 horas, dia e noite: 0h, 3h, 6h, 9h, 12h... Nenhum aviso por jogo.
// O jogo é simulado antes (src/future.js), por isso o resumo já sai com os placares certos.
// Chega 3 min depois da hora, para não estragar a partida de quem está assistindo.
const digestAt=t=>{const d=new Date(t);d.setMinutes(3,0,0);for(;;d.setHours(d.getHours()+1))if(+d>=t&&d.getHours()%3===0)return+d};
export function future(w,me,list,now=Date.now(),on=()=>true){
  const o=[],nm=i=>w.clubs[i-1].name,sc=x=>`${nm(x.h)} ${x.g[0]} x ${x.g[1]} ${nm(x.a)}`,B=new Map,end=list.length?list.at(-1).at+SLOT+3*6e4:0;
  for(const x of list){const t=digestAt(x.at+3*6e4);B.has(t)?B.get(t).push(x):B.set(t,[x])}
  // O último período pode estar incompleto: sem todos os jogos, não há resumo.
  for(const [at,l] of B){if(at<now+6e4||at>=end)continue;const r=[],z=l.at(-1),n=f=>l.filter(f).length,of=l.flatMap(x=>x.of);
    if(on('r')){r.push(`${tr('Vitórias')} ${n(x=>x.res>0)} · ${tr('Empates')} ${n(x=>!x.res)} · ${tr('Derrotas')} ${n(x=>x.res<0)}`);
      for(const x of l)if(x.cup)r.push(tr('Copa Cap!')+': '+sc(x));if(!z.cup)r.push(tr('Último jogo')+': '+sc(z))}
    if(on('o')&&of.length){const f=of[0];r.push(tr(of.length>1?`${of.length} propostas novas`:f.give?`${nm(f.club)} quer trocar por ${f.n}`:`${nm(f.club)} oferece ${money(f.cash)} por ${f.n}`))}
    if(on('r')&&z.nx)r.push(tr(`Próximo: ${nm(z.nx[0])} (${z.nx[1]})`));
    if(r.length)o.push({id:5000+l[0].i,at,title:tr(on('r')?'Resumo dos jogos':'Propostas'),body:r.join('\n')})}
  return o;
}
