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

// Jogos e propostas dos próximos dias: o jogo é simulado antes (src/future.js) e cada aviso já sai com o placar certo.
// O aviso chega 3 min depois do jogo, para não estragar a partida de quem está assistindo.
export function future(w,me,list,now=Date.now(),on=()=>true){
  const o=[],nm=i=>w.clubs[i-1].name,hr=t=>{const h=new Date(t).getHours();return h>=8&&h<23};
  for(const x of list){const at=x.at+3*6e4;if(at<now+6e4||!hr(at))continue;
    if(on('r'))o.push({id:1000+x.i,at,title:tr(x.res>0?'Vitória':x.res<0?'Derrota':'Empate')+(x.cup?' · '+tr('Copa Cap!'):''),body:`${nm(x.h)} ${x.g[0]} x ${x.g[1]} ${nm(x.a)}`+(x.nx?'\n'+tr(`Próximo: ${nm(x.nx[0])} (${x.nx[1]})`):'')});
    if(on('o')&&x.of.length){const f=x.of[0];o.push({id:2000+x.i,at:at+5e3,title:tr(x.of.length>1?`${x.of.length} propostas novas`:'Proposta nova'),body:tr(f.give?`${nm(f.club)} quer trocar por ${f.n}`:`${nm(f.club)} oferece ${money(f.cash)} por ${f.n}`)})}}
  return o;
}
