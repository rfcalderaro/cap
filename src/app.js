import {GAME,GEMS,WINDOW} from './config.js';import {T,fill,money} from './i18n.js';import {store} from './store.js';import {SLOT,MAX_DAYS,advanceAsync,closeSeason} from './idle.js';
import {createWorld,save,load,N,ROUNDS,MOVE} from './world.js';import {startSeason,week,pre,weeks,round,windowOpen,sorted,lineupFor,friendlyLineup,friendlyRival} from './season.js';
import {COUNTRIES} from '../data/countries.js';import {crestSvg,SHAPES,PATTERNS,SYMBOLS} from './crest.js';import {POS,marketValue} from './players.js';
import {FORMATIONS,slots,pickLineup,eff,available} from './lineup.js';import {createMatch,step,substitute,setMentality} from './match.js';
import {askPrice,userBid,willing,wageDemand,acceptOffer,haggle,loanOut,foreign,MAX_FOREIGN} from './market.js';import {revenue,wages,fixed,attendance,upgradeCost,stadCost,upkeep,prize} from './finance.js';
import {nextStep,signings} from './assist.js';import {SPOTS,stats,canTrain,tidy,candidates,lock,choose as pickTrain,fillSpots,pending,boost,boostLock} from './train.js';
const $=s=>document.querySelector(s),app=$('#app'),dlg=$('#dlg');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let w=null,me=null,tab='home',ui={cc:'BR',div:3,sort:'pos',mk:{pos:'',max:'cash',age:'',scope:'buy'},wv:'table',open:{}},live=null;
const club=id=>w.clubs[id-1],pl=id=>w.players.get(id),window_=()=>windowOpen(w),rd=()=>round(w);
const I={home:'M4 11 12 4l8 7v9h-5v-6H9v6H4z',squad:'M8 4 3 7l2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 0 1-8 0z',train:'M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12',market:'M4 8h13l-3-3M20 16H7l3 3',world:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',gem:'M7 4h10l4 5-9 11L3 9zM3 9h18M9 9l3 11 3-11',play:'M7 4v16l13-8z',menu:'M4 7h16M4 12h16M4 17h16',x:'M6 6l12 12M18 6 6 18',back:'M15 5l-7 7 7 7'};
const ic=(k,s=22)=>`<svg class="ic" viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true"><path d="${I[k]}"/></svg>`;
const crest=(c,s=28)=>crestSvg(c.crest,s);
const clubBtn=(c,s=24)=>`<button class="cl" data-a="club" data-id="${c.id}">${crest(c,s)}<span>${esc(c.name)}</span></button>`;
const stars=p=>{const v=Math.max(1,Math.min(5,Math.round((p.pot-38)/10)));return `<span class="st" title="Potencial" aria-label="Potencial ${v} de 5">${'★'.repeat(v)}<i>${'★'.repeat(5-v)}</i></span>`};
const bar=(v,cls='')=>`<span class="bar ${cls}${v<55?' low':''}"><i style="width:${Math.round(v)}%"></i></span>`;
const f1=x=>x.toFixed(1).replace('.',',');
const toast=m=>{const t=$('#toast');t.textContent=m;t.className='on';clearTimeout(toast.t);toast.t=setTimeout(()=>t.className='',2600)};
let sv=Promise.resolve();
const persist=()=>{if(!w)return;w.at=Date.now();const j=save(w);sv=sv.then(()=>store.set('save',j)).then(()=>window.capCloud?.push(j)).catch(e=>{console.error(e);toast('Não consegui salvar neste aparelho.')});return sv};
const sheet=(html)=>{dlg.innerHTML=`<button class="x" data-a="close" aria-label="Fechar">${ic('x')}</button>${html}`;if(!dlg.open)dlg.showModal();dlg.scrollTop=0};
const close=()=>dlg.open&&dlg.close();
dlg.addEventListener('click',e=>{if(e.target===dlg)close()});

// ---------- criar time ----------
const det=(id,t,h)=>`<details data-d="${id}" ${ui.open[id]?'open':''}><summary>${t}</summary><div>${h}</div></details>`;
let nw;
const HEX=['#1B8F4E','#D7263D','#1B4DB1','#F4B400','#6A2C91','#101113','#F26419','#13A3A3','#8C1C13','#3A86FF','#E05297','#FFFFFF'];
const SN={shield:'Escudo',round:'Círculo',pointed:'Pontudo',square:'Quadrado',diamond:'Losango',hex:'Hexágono',plain:'Liso',stripes:'Listras',half:'Metade',band:'Faixa',hoops:'Aros',chevron:'Divisa',quarters:'Quartos',sash:'Diagonal',star:'Estrela',ball:'Bola',wave:'Onda',tower:'Torre',sun:'Sol',leaf:'Folha',bolt:'Raio',mount:'Montanha',crown:'Coroa',cross:'Cruz'};
const crestEditor=k=>{const o=(key,arr)=>`<div class="pick" role="group">${arr.map(v=>`<button data-a="ck" data-k="${key}" data-v="${v}" aria-label="${SN[v]}" aria-pressed="${k[key]===v}">${crestSvg({...k,[key]:v},38)}</button>`).join('')}</div>`,cs=(key)=>`<div class="pick cs" role="group">${HEX.map(v=>`<button data-a="ck" data-k="${key}" data-v="${v}" aria-label="Cor ${v}" aria-pressed="${k[key]===v}" style="--c:${v}"></button>`).join('')}</div>`;
  return `<h3>Cor principal</h3>${cs('c1')}<h3>Segunda cor</h3>${cs('c2')}<h3>Forma</h3>${o('shape',Object.keys(SHAPES))}<h3>Desenho</h3>${o('pattern',PATTERNS)}<h3>Símbolo</h3>${o('symbol',Object.keys(SYMBOLS))}`};
const rnd=a=>a[Math.floor(Math.random()*a.length)],rndCrest=()=>({shape:rnd(Object.keys(SHAPES)),pattern:rnd(PATTERNS),symbol:rnd(Object.keys(SYMBOLS)),c1:rnd(HEX.slice(0,-1)),c2:'#FFFFFF'});
function viewNew(){
  nw??={name:'',city:'',crest:rndCrest()};
  document.body.className='new';
  app.innerHTML=`<div class="create"><div class="prev">${crestSvg(nw.crest,150)}<b id="pn">${esc(nw.name)||'Seu time'}</b></div><div><h1>Crie seu time</h1>
  <label>Nome<input id="nm" maxlength="20" value="${esc(nw.name)}" autocomplete="off"></label><label>Cidade<input id="ct" maxlength="24" value="${esc(nw.city)}" autocomplete="off"></label>
  <h3>Escudo</h3><button class="wide" data-a="rnd">Sortear outro escudo</button>${det('crest','Montar o escudo do meu jeito',crestEditor(nw.crest))}<button class="big" data-a="create">Começar a jogar</button>${window.capCloud&&!window.capCloud.user?'<button class="wide" data-a="login">Já tenho um time: entrar com Google</button>':''}<p class="mut" id="err" role="alert"></p></div></div>`;
}
// ---------- moldura ----------
function frame(html){
  document.body.className='';
  app.innerHTML=`<header><button class="cl me" data-a="club" data-id="${me.id}">${crest(me,34)}<span><b>${esc(me.name)}</b><small>Divisão ${me.div+1}, temp. ${w.season}</small></span></button>
  <span class="mon"><b>${money(me.cash)}</b></span><button class="gem" data-a="gems" aria-label="Esmeraldas">${ic('gem',18)}${w.gems}</button><button class="ib" data-a="menu" aria-label="Menu">${ic('menu')}</button></header>
  <nav>${Object.keys(T.tab).map(k=>`<button data-a="tab" data-k="${k}" aria-current="${tab===k}">${ic(k)}<span>${T.tab[k]}</span>${k==='market'&&w.inbox?.length?'<em></em>':''}</button>`).join('')}</nav>
  <main>${html}</main>${tab==='home'?'':'<button class="cta" data-a="tab" data-k="home" id="cta"></button>'}`;clock();
}
const myFix=()=>w.fix[me.cc+me.div][rd()]?.find(f=>f.includes(me.id));
const myGame=()=>{if(w.week>=weeks(w))return null;if(rd()<0)return{f:[me.id,friendlyRival(w,me).id],fr:1};return{f:myFix(),fr:0}};
const cd=()=>{const s=Math.max(0,Math.ceil((w.next-Date.now())/1e3));return `${s/60|0}:${String(s%60).padStart(2,'0')}`};
function clock(){if(!w)return;const h=$('#cd');if(h)h.textContent=cd();const c=$('#cta');if(!c)return;const g=myGame();if(!g){c.innerHTML=`<span>Fim de temporada em</span><b>${cd()}</b>`;return}const o=club(g.f.find(i=>i!==me.id));c.innerHTML=`${crest(o,30)}<span><small>${g.fr?'Amistoso':`Rodada ${rd()+1} de ${ROUNDS}`}</small>${esc(o.name)}</span><b>${cd()}</b>`}
const render=()=>{if(!w)return viewNew();const y=scrollY;frame({home,squad,train,market,world}[tab]());scrollTo(0,y)};
const table=(key,n=99)=>{const t=sorted(w.tables[key]),i=t.findIndex(x=>x.id===me.id),from=n<14?Math.max(0,Math.min(i-2,N-n)):0,div=+key.at(-1),last=w.leagues[key.slice(0,2)].length-1;
  return `<table class="tb"><thead><tr><th></th><th class="l">Time</th><th>J</th><th>V</th><th>SG</th><th>P</th></tr></thead><tbody>${t.slice(from,from+n).map((x,k)=>{const p=from+k+1;return `<tr class="${x.id===me.id?'mine':''}"><td class="${p<=MOVE&&div?'up':p===1?'up':p>N-MOVE&&div<last?'dn':''}">${p}</td><td class="l">${clubBtn(club(x.id),22)}</td><td>${x.p}</td><td>${x.w}</td><td>${x.gf-x.ga}</td><td><b>${x.pts}</b></td></tr>`}).join('')}</tbody></table>`};
const newsText=n=>{const c=k=>typeof n[k]==='number'&&n[k]?esc(club(n[k]).name):n[k];const o={...n,s:n.s};for(const k of['c','from','to','win','lose'])if(n[k])o[k]=c(k);for(const k of['p','a','b','o','n'])if(n[k])o[k]=esc(n[k]);if(n.fee)o.fee=money(n.fee);if(n.sc)o.sc=n.sc.join(' a ');if(n.k==='champion')o.cc=COUNTRIES[club(n.c).cc].name.pt;return T.news[n.k](o)};
const newsList=(n,all)=>{const a=w.news.filter(x=>all||[x.c,x.from,x.to,x.win,x.lose].some(i=>i&&club(i)?.cc==='BR')).slice(-n).reverse();return a.length?`<ul class="nw">${a.map(x=>`<li>${newsText(x)}</li>`).join('')}</ul>`:'<p class="mut">Ainda sem notícias.</p>'};
const dur=ms=>{const m=Math.max(1,Math.round(ms/6e4));return m<60?m+' min':`${m/60|0} h${m%60?' '+m%60+' min':''}`};
// ---------- clube ----------
const first=p=>esc(p.n);
function assist(){
  const n=nextStep(w,me);if(!n)return `<section class="as ok"><h2>Tudo pronto!</h2><p>Seu time joga sozinho. Pode fechar o jogo e voltar quando quiser.</p></section>`;
  const no=`<button data-a="skip" data-id="${n.id}">Agora não</button>`,box=(h,p,b,x=no)=>`<section class="as"><small>Sugestão do seu assistente</small><h2>${h}</h2><p>${p}</p><div>${b}${x}</div></section>`;
  if(n.t==='xi')return box('Seu time pode ficar mais forte','Há jogadores melhores ou mais descansados no banco.','<button class="pri" data-a="auto">Escalar os melhores</button>');
  if(n.t==='sell')return box(`Vender ${first(n.p)}?`,`O ${esc(club(n.o.club).name)} paga <b>${money(n.o.cash)}</b>. Ele é reserva no seu time.`,`<button class="pri" data-a="acc" data-id="${n.o.id}">Vender</button>`);
  if(n.t==='train')return box('Escolha quem vai treinar',`${n.n===1?'Há <b>1 vaga livre</b>':`Há <b>${n.n} vagas livres</b>`} no treino. Quem treina fica mais forte sozinho.`,'<button class="pri" data-a="trainall">Escolher por mim</button>','<button data-a="tab" data-k="train">Eu escolho</button>');
  if(n.t==='buy')return box(`Contratar ${first(n.p)}?`,`${T.posn[n.p.pos]}, ${n.p.age} anos, força ${Math.round(n.p.s)}. ${n.old?`Seu titular mais fraco na posição tem força ${Math.round(n.old.s)}. `:''}${n.k?`Custa <b>${money(n.k)}</b> e você tem ${money(me.cash)}.`:'Ele está <b>sem clube e vem de graça</b>.'}`,`<button class="pri" data-a="quick" data-id="${n.p.id}" data-k="${n.k}">Contratar</button>`,`<button data-a="skip" data-id="${n.id}">Ver outro</button>`);
  return box(n.k==='train'?'Melhorar o centro de treino':'Melhorar a base',`${n.k==='train'?'Seus jogadores vão evoluir mais rápido.':'Os novos jovens chegam melhores.'} Custa <b>${money(n.c)}</b> e você tem ${money(me.cash)}.`,`<button class="pri" data-a="upg" data-k="${n.k}">Melhorar</button>`);
}
function home(){
  const g=myGame(),L=w.last,t=sorted(w.tables[me.cc+me.div]),pos=t.findIndex(x=>x.id===me.id)+1,s=c=>`<div>${crest(c,76)}<b>${esc(c.name)}</b></div>`;let top='';
  if(g){const[h,a]=g.f.map(club);top=`<section class="hero"><p class="ctr">${g.fr?'Próximo jogo: amistoso':`Próximo jogo: rodada ${rd()+1} de ${ROUNDS}`}</p><div class="vs">${s(h)}<div class="tm"><small>começa em</small><strong id="cd">${cd()}</strong></div>${s(a)}</div></section>`}
  const lm=L?`<section class="lm ${L.res>0?'w':L.res<0?'l':''}"><b>${L.res>0?'Você venceu':L.res<0?'Você perdeu':'Empate'}</b><span>${esc(club(L.h).name)} ${L.g[0]} x ${L.g[1]} ${esc(club(L.a).name)}</span></section>`:'';
  const exp=me.squad.filter(p=>p.ct<=w.season),bal=revenue(me)-wages(me)-fixed(me),dev=me.squad.filter(p=>p.h?.length>1).map(p=>({p,d:p.s-(p.s0??p.s)})).sort((a,b)=>b.d-a.d).slice(0,3).filter(x=>x.d>.2),al=[];
  if(exp.length&&w.week>=weeks(w)*.6&&me.autoRenew===false)al.push(`${exp.length} ${exp.length>1?'contratos acabam':'contrato acaba'} no fim da temporada.`);if(me.cash<0)al.push('Seu caixa está negativo. Venda um jogador para não quebrar.');if(me.squad.length>28)al.push('Você tem jogadores demais. Venda ou dispense alguém para poder contratar.');
  const place=t[0].p?`Você está em <b>${pos}º</b> de ${N}. ${me.div?pos<=MOVE?'Assim, você sobe de divisão!':`Os ${MOVE} primeiros sobem de divisão.`:pos===1?'Você é o líder!':''}`:`A liga está começando. ${me.div?`Os ${MOVE} primeiros sobem de divisão.`:''}`;
  return `${top}${lm}${al.length?`<ul class="al">${al.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}${assist()}<section><h2>Como está a liga</h2><p>${place}</p>${table(me.cc+me.div,5)}</section>
  ${dev.length?`<section><h2>Quem mais melhorou</h2>${dev.map(x=>`<button class="row" data-a="pl" data-id="${x.p.id}"><b>${esc(x.p.n)}</b><small>${T.pos[x.p.pos]}, ${x.p.age} anos</small><span class="pos">+${f1(x.d)}</span></button>`).join('')}</section>`:''}
  ${det('fin','Dinheiro do clube',`<dl><dt>Em caixa</dt><dd>${money(me.cash)}</dd><dt>Entra na temporada</dt><dd>${money(revenue(me))}</dd><dt>Salários</dt><dd>${money(wages(me))}</dd><dt>Estádio e treino</dt><dd>${money(fixed(me))}</dd><dt>Sobra no fim</dt><dd class="${bal<0?'neg':'pos'}">${money(bal)}</dd></dl>`)}${det('news','Notícias',newsList(8))}`;
}
// ---------- elenco ----------
function squad(){
  const t=me.tactic,L=pickLineup(me.squad,t.form,t.xi),sl=slots(t.form);
  const rows=[['FW'],['AM'],['DM'],['CB','FB'],['GK']].map(r=>{let a=sl.map((s,i)=>({s,i})).filter(x=>r.includes(x.s));if(r.includes('FB')){const f=a.filter(x=>x.s==='FB');a=[f[0],...a.filter(x=>x.s==='CB'),f[1]]}return a}).filter(r=>r.length);
  const at=L.xi;const chip=({s,i})=>{const x=at[i];if(!x)return `<button class="chip" data-a="slot" data-i="${i}"><b>?</b><span>${T.pos[s]}</span></button>`;const e=eff(x.p,s);return `<button class="chip${x.p.pos!==s?' odd':''}" data-a="slot" data-i="${i}"><b>${Math.round(e)}</b><span>${esc(x.p.n.split(' ').at(-1))}</span><small>${T.pos[s]}</small>${bar(x.p.en)}</button>`};
  const inX=new Set(at.map(x=>x.p.id)),list=[...me.squad].sort((a,b)=>POS.indexOf(a.pos)-POS.indexOf(b.pos)||b.s-a.s);
  return `<div class="g2 sq"><section><button class="big" data-a="auto">Escalar os melhores</button><p class="mut ctr">Ou toque em um jogador para trocar.</p>  <div class="pitch">${rows.map(r=>`<div>${r.map(chip).join('')}</div>`).join('')}</div>${det('tac','Mais opções do time',`<div class="tac"><label>Formação<select data-c="form">${Object.keys(FORMATIONS).map(f=>`<option ${f===t.form?'selected':''}>${f}</option>`).join('')}</select></label><label>Jeito de jogar<select data-c="ment" class="wd">${T.ment.map((m,i)=>`<option value="${i-1}" ${t.ment===i-1?'selected':''}>${m}</option>`).join('')}</select></label></div><p class="mut">Nos amistosos, quem joga?</p><div class="seg" role="group" aria-label="Quem joga os amistosos"><button data-a="fri" data-i="1" aria-pressed="${me.friRes!==false}">Reservas</button><button data-a="fri" data-i="0" aria-pressed="${me.friRes===false}">Titulares</button></div>`)}</section>
  <section><h2>Todos os jogadores (${me.squad.length})</h2><p class="mut">O número é a força. As estrelas mostram até onde ele pode chegar.</p>${list.map(p=>row(p,inX.has(p.id)?'on':'')).join('')}</section></div>`;
}
const status=p=>p.inj?`<em class="bad">Lesão ${p.inj} sem</em>`:p.ban?'<em class="bad">Suspenso</em>':p.listed?'<em>À venda</em>':p.ct<=w.season&&p.club===me.id?(me.autoRenew===false?'<em>Contrato no fim</em>':''):'';
const row=(p,cls='')=>`<button class="row ${cls}" data-a="pl" data-id="${p.id}"><i class="ps">${T.pos[p.pos]}</i><span class="nm"><b>${esc(p.n)}</b><small>${p.age} anos ${stars(p)} ${status(p)}</small></span>${bar(p.en)}<span class="s">${Math.round(p.s)}</span></button>`;
// ---------- treino ----------
const statList=(p,d)=>{const n=p.pos==='GK'?T.statGK:T.stat;return `<ul class="sts">${stats(p).map((v,i)=>`<li><span>${n[i]}</span>${bar(v,'w')}<b>${Math.round(v)}</b>${d?`<em>${d[i]>0?'+'+d[i]:''}</em>`:''}</li>`).join('')}</ul>`};
function train(){
  const L=tidy(me),cost=k=>upgradeCost(me[k]),wait=n=>dur(Math.max(6e4,w.next-Date.now())+(n-1)*SLOT);
  const card=x=>{const p=pl(x.p),k=lock(w,x),b=boostLock(w,x),end=p.pot-p.s<=.3,st=stats(p).map(Math.round),d=st.map((v,i)=>v-(x.s0?.[i]??v));
    return `<section class="tc"><button class="row" data-a="pl" data-id="${p.id}"><i class="ps">${T.pos[p.pos]}</i><span class="nm"><b>${esc(p.n)}</b><small>${p.age} anos ${stars(p)}</small></span><span class="s">${f1(p.s)}</span></button>${statList(p,d)}
    ${end?'<p>Já chegou ao máximo. Escolha outro jogador.</p>':p.inj?'<p class="neg">Machucado. Volta a treinar quando sarar.</p>':''}<div><button ${end||p.inj||b||w.gems<1?'disabled':'class="pri"'} data-a="boost" data-id="${p.id}">${b?`Adiantar de novo em ${wait(b)}`:`Adiantar 1 dia por 1 ${ic('gem',18)}`}</button><button data-a="swap" data-id="${p.id}" ${k?'disabled':''}>${k?`Trocar em ${wait(k)}`:'Trocar jogador'}</button></div></section>`};
  const free=pending(w,me);
  const up=(k,n,d)=>`<div class="up"><div><b>${n}</b> <span class="mut">nível ${me[k]} de 10</span><small>${d}</small></div><button data-a="upg" data-k="${k}" ${me[k]>=10||me.cash<cost(k)?'disabled':''}>${me[k]>=10?'Máximo':money(cost(k))}</button></div>`;
  return `<h2>Quem está treinando</h2><p>${SPOTS} jogadores treinam ao mesmo tempo e melhoram sozinhos. Você pode trocar cada um uma vez por dia.</p>${free?'<button class="big" data-a="trainall">Escolher por mim</button>':''}
  <div class="tcs">${L.map(card).join('')}${Array.from({length:SPOTS-L.length},()=>`<button class="tc free" data-a="swap" data-id="0" ${candidates(me).length?'':'disabled'}><b>+</b>Escolher jogador</button>`).join('')}</div><div>
  <section>${det('infra','Melhorar o clube',`<h3>Força do treino</h3><div class="seg">${T.focus.map((n,i)=>`<button data-a="focus" data-i="${i}" aria-pressed="${(me.focus??1)===i}">${n}</button>`).join('')}</div><p class="mut">Forte evolui mais rápido, mas cansa.</p>
  <h3>Obras</h3>${up('train','Centro de treino','Todos evoluem mais rápido e envelhecem melhor.')}${up('acad','Categorias de base','Jovens com mais potencial a cada temporada.')}<div class="up"><div><b>Estádio</b> <span class="mut">${me.stad.toLocaleString('pt-BR')} lugares</span><small>Público atual: ${Math.round(attendance(me)).toLocaleString('pt-BR')} por jogo.</small></div><button data-a="stad" ${me.cash<stadCost(1000)?'disabled':''}>+1.000 por ${money(stadCost(1000))}</button></div><p class="mut">Cada nível custa manutenção por temporada: hoje ${money(fixed(me))}.</p>`)}</section></div>`;
}
// ---------- mercado ----------
function found(){const m=ui.mk,mx=m.max==='cash'?Math.max(0,me.cash):m.max?+m.max*1e6:1e15,out=[];if(m.scope==='mine')return me.squad.filter(p=>p.listed).map(p=>({p,k:marketValue(p)}));
  for(const p of w.players.values()){if(p.club===me.id||p.loan||(m.pos&&p.pos!==m.pos)||(m.age&&p.age>+m.age)||p.moved===w.season||!willing(me,p))continue;const k=p.club?askPrice(w,club(p.club),p):0;if(m.scope==='free'?p.club:!p.club)continue;if(k<=mx)out.push({p,k})}
  const q=p=>p.s+(p.pot-p.s)*.3-Math.max(0,p.age-29)*1.8;return out.sort((a,b)=>q(b.p)-q(a.p)).slice(0,40)}
function market(){
  const m=ui.mk,op=window_(),of=w.inbox||[];
  return `${op?'':`<p class="al">Janela fechada. Ela reabre em ${dur((weeks(w)-w.week)*SLOT+w.next-Date.now())}, no começo da próxima temporada. Você já pode observar jogadores.</p>`}
  ${of.length?`<section><h2>Propostas recebidas</h2>${of.map(o=>{const p=pl(o.p),g=o.give&&pl(o.give);return `<div class="off">${clubBtn(club(o.club))}<p>Quer <button class="lk" data-a="pl" data-id="${p.id}">${esc(p.n)}</button> (${Math.round(p.s)}) e oferece ${g?`<button class="lk" data-a="pl" data-id="${g.id}">${esc(g.n)}</button> (${T.pos[g.pos]}, ${Math.round(g.s)}, ${g.age} anos)${o.cash?' mais ':''}`:''}${o.cash?`<b>${money(o.cash)}</b>`:''}. <span class="mut">Valor dele: ${money(marketValue(p))}</span></p><div><button class="pri" data-a="acc" data-id="${o.id}">Aceitar</button><button data-a="hag" data-id="${o.id}">Pedir mais</button><button data-a="rej" data-id="${o.id}">Recusar</button></div></div>`}).join('')}</section>`:''}
  ${op?(()=>{const g=signings(w,me,3,w.skips||[]);return `<section><h2>Bons reforços para você</h2>${g.map(x=>`<div class="off"><button class="row" data-a="pl" data-id="${x.p.id}"><i class="ps">${T.pos[x.p.pos]}</i><span class="nm"><b>${esc(x.p.n)}</b><small>${x.p.age} anos ${stars(x.p)}</small></span><span class="s">${Math.round(x.p.s)}</span></button><p class="mut">${x.old?`Mais forte que ${esc(x.old.n)} (${Math.round(x.old.s)}).`:'Falta alguém nessa posição.'}</p><div><button class="pri" data-a="quick" data-id="${x.p.id}" data-k="${x.k}">Contratar ${x.k?'por '+money(x.k):'de graça'}</button></div></div>`).join('')||'<p>Nenhum reforço melhor cabe no seu dinheiro agora. Venda alguém ou espere juntar mais.</p>'}</section>`})():''}
  ${det('find','Procurar jogador',`<div class="seg">${[['buy','Clubes'],['free','Sem clube'],['mine','Meus à venda']].map(([k,n])=>`<button data-a="scope" data-k="${k}" aria-pressed="${m.scope===k}">${n}</button>`).join('')}</div>
  <div class="tac"><label>Posição<select data-c="mpos"><option value="">Todas</option>${POS.map(q=>`<option value="${q}" ${m.pos===q?'selected':''}>${T.posn[q]}</option>`).join('')}</select></label><label>Preço até<select data-c="mmax">${[['cash','Meu caixa'],['','Qualquer'],['1','$ 1 mi'],['2','$ 2 mi'],['4','$ 4 mi'],['8','$ 8 mi'],['20','$ 20 mi']].map(([v,n])=>`<option value="${v}" ${m.max===v?'selected':''}>${n}</option>`).join('')}</select></label><label>Idade até<select data-c="mage">${[['','Qualquer'],['20','20'],['23','23'],['27','27'],['30','30']].map(([v,n])=>`<option value="${v}" ${m.age===v?'selected':''}>${n}</option>`).join('')}</select></label></div>
  ${found().map(({p,k})=>`<button class="row" data-a="pl" data-id="${p.id}"><i class="ps">${T.pos[p.pos]}</i><span class="nm"><b>${esc(p.n)}</b><small>${p.age} anos ${stars(p)} ${p.club?esc(club(p.club).name):'Sem clube'}</small></span><span class="pr">${k?money(k):'Grátis'}</span><span class="s">${Math.round(p.s)}</span></button>`).join('')||'<p class="mut">Nenhum jogador com esses filtros.</p>'}`)}`;
}
// ---------- mundo ----------
function world(){
  const L=w.leagues,D=L[ui.cc].length;ui.div=Math.min(ui.div,D-1);const key=ui.cc+ui.div,ps=L[ui.cc][ui.div].flatMap(i=>club(i).squad).filter(p=>p.go).sort((a,b)=>b.go-a.go).slice(0,10);
  const body={table:()=>`<div class="g2"><section>${table(key)}</section><section><h2>Artilharia</h2>${ps.map(p=>`<button class="row" data-a="pl" data-id="${p.id}"><span class="nm"><b>${esc(p.n)}</b><small>${esc(club(p.club).name)}</small></span><span class="s">${p.go}</span></button>`).join('')||'<p class="mut">Ninguém marcou ainda.</p>'}</section></div>`,
    news:()=>`<section>${newsList(60,true)}</section>`,
    hist:()=>{const a=w.awards.filter(x=>x.cc===ui.cc&&x.d===ui.div).slice(-20).reverse();const ch=s=>w.clubs.find(c=>c.titles.some(t=>t.s===s&&t.d===ui.div)&&c.cc===ui.cc);return `<section>${a.length?`<div class="scroll"><table class="tb hs"><thead><tr><th>T</th><th class="l">Campeão</th><th class="l">Artilheiro</th><th class="l">Melhor jogador</th></tr></thead><tbody>${a.map(x=>`<tr><td>${x.s}</td><td class="l">${ch(x.s)?clubBtn(ch(x.s),20):''}</td><td class="l">${esc(x.scorer[0])} (${x.scorer[1]})</td><td class="l">${esc(x.mvp[0])}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mut">O histórico começa no fim da primeira temporada.</p>'}</section>`}}[ui.wv]();
  return `<div class="seg">${[['table','Ligas'],['news','Notícias'],['hist','Histórico']].map(([k,n])=>`<button data-a="wv" data-k="${k}" aria-pressed="${ui.wv===k}">${n}</button>`).join('')}</div>${ui.wv==='news'?'':`<div class="tac"><label>País<select data-c="cc">${Object.keys(L).map(c=>`<option value="${c}" ${c===ui.cc?'selected':''}>${COUNTRIES[c].name.pt}</option>`).join('')}</select></label><label>Divisão<select data-c="div">${L[ui.cc].map((_,i)=>`<option value="${i}" ${i===ui.div?'selected':''}>${i+1}ª divisão</option>`).join('')}</select></label></div>`}${body}`;
}
// ---------- gráfico simples ----------
function spark(v,{inv=false,lo=Math.min(...v),hi=Math.max(...v),fmt=x=>f1(x),label=''}={}){
  if(v.length<2)return '<p class="mut">O gráfico aparece a partir da próxima temporada.</p>';if(hi-lo<1){hi+=.5;lo-=.5}
  const W=320,H=110,X=i=>34+i*(W-44)/(v.length-1),Y=y=>inv?12+(y-lo)/(hi-lo)*(H-24):H-12-(y-lo)/(hi-lo)*(H-24);
  return `<svg class="sp" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}: de ${fmt(v[0])} para ${fmt(v.at(-1))}"><path class="gr" d="M34 12H${W}M34 ${H-12}H${W}"/><text x="0" y="16">${fmt(inv?lo:hi)}</text><text x="0" y="${H-8}">${fmt(inv?hi:lo)}</text><polyline points="${v.map((y,i)=>X(i)+','+Y(y)).join(' ')}"/><circle cx="${X(v.length-1)}" cy="${Y(v.at(-1))}" r="4"/></svg>`;
}
// ---------- fichas ----------
const quickPrice=p=>p.club?Math.ceil(askPrice(w,club(p.club),p)*1.08/1e4)*1e4:0;
function playerSheet(p){
  const mine=p.club===me.id&&!p.loan,c=p.club?club(p.club):null,val=marketValue(p),known=mine||p.sc,op=window_();
  let act='';
  if(mine)act=`${p.ct<=w.season+1?`<button class="pri" data-a="renew" data-id="${p.id}">Renovar por 3 anos (${money(Math.max(p.wage,wageDemand(me,p)))} por temporada)</button>`:''}<button data-a="list" data-id="${p.id}">${p.listed?'Tirar da venda':'Pôr à venda'}</button>${op&&p.age<24?`<button data-a="loan" data-id="${p.id}">Emprestar até o fim da temporada</button>`:''}<button data-a="fire" data-id="${p.id}">Dispensar (${money(p.wage*.5)})</button>`;
  else if(op&&!p.loan&&willing(me,p)&&p.moved!==w.season)act=c?`${quickPrice(p)<=me.cash?`<button class="pri" data-a="quick" data-id="${p.id}" data-k="${quickPrice(p)}">Contratar por ${money(quickPrice(p))}</button>`:`<p class="mut">Custa ${money(quickPrice(p))}. Você tem ${money(me.cash)}.</p>`}<button data-a="bid" data-id="${p.id}">Negociar ou trocar por jogador</button>`:`<button class="pri" data-a="sign" data-id="${p.id}">Contratar (${money(wageDemand(me,p))} por temporada)</button>`;
  else act=`<p class="mut">${!op?'Janela fechada.':p.loan?'Está emprestado.':p.moved===w.season?T.why.moved:T.why.player}</p>`;
  if(!known)act+=`<button data-a="scout" data-id="${p.id}" ${w.gems<2?'disabled':''}>Olheiro: ver potencial exato por 2 ${ic('gem',16)}</button>`;
  sheet(`<h2>${esc(p.n)}</h2><p class="mut">${T.posn[p.pos]}, ${p.age} anos, ${COUNTRIES[p.c].name.pt}${c?', '+esc(c.name):', sem clube'}</p><div class="big3"><div><b>${f1(p.s)}</b><small>Força</small></div><div><b>${known?Math.round(p.pot):stars(p)}</b><small>Potencial</small></div><div><b>${money(val)}</b><small>Valor</small></div></div>
  ${p.tr.length?`<p class="tg">${p.tr.map(t=>`<span>${T.trait[t]}</span>`).join('')}</p>`:''}${statList(p)}${mine&&p.h?`<h3>Evolução</h3>${spark(p.h.concat(p.s),{label:'Força'})}`:''}
  <dl><dt>Energia</dt><dd>${bar(p.en)}</dd><dt>Moral</dt><dd>${bar(p.mo)}</dd><dt>Temporada</dt><dd>${p.ap} jogos, ${p.go} gols, ${p.as} assistências</dd><dt>Carreira</dt><dd>${p.tot[0]+p.ap} jogos, ${p.tot[1]+p.go} gols</dd>${c?`<dt>Salário por temporada</dt><dd>${money(p.wage)}</dd><dt>Contrato</dt><dd>até a temporada ${p.ct}</dd>`:''}</dl><div class="acts">${act}</div>`);
}
let bid;
function bidSheet(){
  const p=pl(bid.id),c=club(p.club),mine=me.squad.filter(q=>!q.loan&&q.moved!==w.season).sort((a,b)=>b.s-a.s),tot=bid.cash;
  sheet(`<h2>Proposta por ${esc(p.n)}</h2><p class="mut">${esc(c.name)} pede cerca de ${money(askPrice(w,c,p)*1.06)}. Salário: ${money(wageDemand(me,p))} por temporada.</p>
  <label>Dinheiro<output id="bc">${money(tot)}</output><input type="range" id="cash" min="0" max="${Math.max(0,Math.floor(me.cash/1e4)*1e4)}" step="10000" value="${tot}"></label>
  <h3>Incluir na troca (até 2)</h3><div class="gv">${mine.map(q=>`<button data-a="give" data-id="${q.id}" aria-pressed="${bid.give.includes(q.id)}"><b>${esc(q.n)}</b><small>${T.pos[q.pos]} ${Math.round(q.s)}, ${money(marketValue(q))}</small></button>`).join('')}</div>
  ${bid.msg?`<p class="al" role="status">${bid.msg}</p>`:''}<div class="acts">${bid.ctr?`<button class="pri" data-a="ctr">Aceitar contraproposta: ${money(bid.ctr)}</button>`:''}<button class="${bid.ctr?'':'pri'}" data-a="send">Enviar proposta</button></div>`);
}
function clubSheet(c){
  const h=c.hist,r=Object.entries(c.rivals).sort((a,b)=>b[1]-a[1]).slice(0,3),t=c.titles,op=[...c.squad].sort((a,b)=>b.s-a.s);
  sheet(`<div class="ch">${crest(c,64)}<div><h2>${esc(c.name)}</h2><p class="mut">${esc(c.city)}, ${COUNTRIES[c.cc].name.pt}, ${c.div+1}ª divisão</p></div></div><div class="big3"><div><b>${f1(c.str)}</b><small>Força</small></div><div><b>${money(c.cash)}</b><small>Caixa</small></div><div><b>${t.length}</b><small>Títulos</small></div></div>
  ${c.coach?`<p>Técnico: <b>${esc(c.coach.n)}</b>, ${T.pers[c.coach.pers].toLowerCase()}, desde a temporada ${c.coach.since}.</p>`:''}
  <h3>Força por temporada</h3>${spark(h.map(x=>x.str).concat(c.str),{label:'Força'})}<h3>Posição no país por temporada</h3>${spark(h.map(x=>x.d*N+x.pos),{inv:true,lo:1,hi:w.leagues[c.cc].length*N,fmt:x=>Math.round(x)+'º',label:'Posição'})}
  ${t.length?`<h3>Troféus</h3><p>${t.slice(-12).map(x=>`${x.d+1}ª divisão (temp. ${x.s})`).join(', ')}</p>`:''}${r.length?`<h3>Maiores rivais</h3><p class="rv">${r.map(([i])=>clubBtn(club(i),22)).join('')}</p>`:''}
  <h3>Transferências</h3>${c.deals.length?`<ul class="nw">${c.deals.slice(-6).reverse().map(d=>`<li>${d.to===c.id?'Chegou':'Saiu'} ${esc(d.p)} (${Math.round(d.f)}) ${d.kind==='swap'?'em troca':''} ${d.fee?money(d.fee):d.kind==='free'?'de graça':''}</li>`).join('')}</ul>`:'<p class="mut">Nenhuma ainda.</p>'}
  <h3>Elenco</h3>${op.map(p=>row(p)).join('')}<div class="acts"><button data-a="edit" data-id="${c.id}">Editar nome e cores</button></div>`);
}
let ed;const editSheet=()=>sheet(`<h2>Editar clube</h2><p class="mut">Muda só neste aparelho.</p><div class="prev">${crestSvg(ed.crest,96)}</div><label>Nome<input id="en" maxlength="24" value="${esc(ed.name)}"></label>${crestEditor(ed.crest)}<div class="acts"><button class="pri" data-a="edsave">Salvar</button></div>`);
// ---------- partida ----------
function startMatch(){
  const g=myGame(),f=g.f,H=club(f[0]),A=club(f[1]),L=c=>g.fr?friendlyLineup(w,c,me.friRes!==false):lineupFor(w,c);close();live={m:createMatch(w.rng,L(H),L(A)),i:f[0]===me.id?0:1,H,A,sp:1,log:[],paused:false,t:null};
  live.m.s[live.i].ment=me.tactic.ment;document.body.className='live';drawMatch();loop();
}
const line=e=>{const n=e.p?.n&&esc(e.p.n),pk=a=>a[Math.floor(Math.random()*a.length)];if(e.t==='goal')return fill(pk(T.goal),{p:n})+(e.as?fill(T.as,{a:esc(e.as.n)}):'');if(e.t==='sub')return fill(T.sub,{o:esc(e.out.n),p:esc(e.in.n)});const t=T[e.t];return fill(Array.isArray(t)?pk(t):t,{p:n})};
function loop(){clearTimeout(live.t);if(live.paused||live.m.done)return;live.t=setTimeout(()=>{tick();loop()},850/live.sp)}
const auto=()=>[live.i!==0,live.i!==1];
function tick(quiet){const ev=step(live.m,auto());for(const e of ev)live.log.unshift({...e,x:line(e)});if(!quiet){drawMatch(ev.some(e=>e.t==='goal'))}}
function drawMatch(goal){
  const{m,H,A,i}=live,[h,a]=m.s,me_=m.s[i];
  app.innerHTML=`<div class="mt"><div class="sb${goal?' gl':''}"><div>${crest(H,56)}<b>${esc(H.name)}</b></div><div class="sc"><strong>${h.goals} <i>x</i> ${a.goals}</strong><small>${m.done?'Fim de jogo':m.min+"'"}</small></div><div>${crest(A,56)}<b>${esc(A.name)}</b></div></div>
  <div class="pg"><i style="width:${m.min/.9}%"></i></div><p class="mut ctr">Finalizações: ${h.shots} x ${a.shots}</p>
  <div class="ctl">${m.done?'<button class="big" data-a="mend">Continuar</button>':`<button data-a="msp">${live.sp===1?'Mais rápido':live.sp===2?'Mais rápido ainda':'Normal'}</button><button data-a="mtac">Trocar jogador</button><button data-a="mskip">Ver o resultado</button>`}</div>
  <ol class="nr" aria-live="polite">${live.log.slice(0,30).map(e=>`<li class="${e.t} ${e.i===i?'us':''}"><time>${e.min}'</time><span>${e.x}</span></li>`).join('')||'<li><time>0\'</time><span>Bola rolando!</span></li>'}</ol></div>`;
}
function tacSheet(){live.paused=true;clearTimeout(live.t);const s=live.m.s[live.i];
  sheet(`<h2>Mexer no time</h2><h3>Postura</h3><div class="seg">${T.ment.map((n,k)=>`<button data-a="mm" data-i="${k-1}" aria-pressed="${s.ment===k-1}">${n}</button>`).join('')}</div><h3>Substituições: ${s.subs} restantes</h3><p class="mut">${live.out?'Agora escolha quem entra.':'Toque em quem sai.'}</p>
  ${live.out?s.bench.map(p=>`<button class="row" data-a="min" data-id="${p.id}"><i class="ps">${T.pos[p.pos]}</i><span class="nm"><b>${esc(p.n)}</b></span>${bar(p.en)}<span class="s">${Math.round(p.s)}</span></button>`).join(''):s.xi.map(x=>`<button class="row" data-a="mout" data-id="${x.p.id}" ${s.subs?'':'disabled'}><i class="ps">${T.pos[x.slot]}</i><span class="nm"><b>${esc(x.p.n)}</b></span>${bar(x.p.en)}<span class="s">${Math.round(eff(x.p,x.slot))}</span></button>`).join('')}<div class="acts"><button class="pri" data-a="close">Voltar ao jogo</button></div>`)}
dlg.addEventListener('close',()=>{if(live&&!live.m.done){live.out=null;live.paused=false;drawMatch();loop()}});
function endMatch(){if(!live)return;const m=live.m;clearTimeout(live.t);live=null;w.next+=SLOT;closeSeason.play(w,me,()=>m);if(w.last.res>0&&!w.last.fr)toast('Vitória: +1 esmeralda');persist();render();scrollTo(0,0);summaries()}
function summaries(){
  const r=w.sum;if(!r)return;w.sum=null;persist();ui.div=me.div;
  sheet(`<div class="fin">${crest(me,96)}<h2>${r.pos===1?'Campeão!':r.to<r.d?'Acesso conquistado!':r.to>r.d?'Rebaixado':`${r.pos}º lugar`}</h2><p>${r.pos}º na ${r.d+1}ª divisão na temporada ${r.s}. Agora você joga a ${r.to+1}ª divisão.</p></div><dl><dt>Campeão do Brasil</dt><dd>${esc(club(r.champ).name)}</dd>${r.best?`<dt>Quem mais evoluiu</dt><dd>${esc(r.best[0])} (+${f1(r.best[1])})</dd>`:''}<dt>Saíram do clube</dt><dd>${r.gone}</dd>${r.gems?`<dt>Esmeraldas</dt><dd>+${r.gems}</dd>`:''}</dl><h3>Subiram da base</h3>${r.youth.map(pl).filter(Boolean).map(p=>row(p)).join('')}<div class="acts"><button class="pri" data-a="close">Continuar</button></div>`);
}
// Relógio: na hora do jogo, abre ao vivo se a tela está visível; se não, a partida acontece sozinha.
let busy=false;
async function pulse(){
  if(!w||busy||nw)return;const late=Date.now()-w.next;
  if(live){if(live.m.done&&(live.end??=Date.now())<Date.now()-2e4)endMatch();return}
  if(late<0)return clock();
  if(late<9e4&&!document.hidden&&!dlg.open&&w.week<weeks(w))return startMatch();
  if(late<9e4&&!document.hidden&&dlg.open)return clock(); // espera a janela aberta por até 90 s
  busy=true;try{await catchUp()}finally{busy=false}
}
async function catchUp(){
  const n=Math.floor((Date.now()-w.next)/SLOT)+1;if(n>6){document.body.className='new';app.innerHTML=`<div class="wait"><div><p>Jogando o que você perdeu…</p><progress id="pr" max="1" value="0"></progress></div></div>`}
  const r=await advanceAsync(w,me,Date.now(),v=>{const e=$('#pr');if(e)e.value=v});persist();render();
  const sum=w.sum;if(r.n>1)sheet(`<h2>Bem-vindo de volta!</h2><p>Seu time jogou ${r.n} partidas${r.seasons.length?` e virou ${r.seasons.length===1?'a temporada':r.seasons.length+' temporadas'}`:''}.${r.skipped?` O jogo avança no máximo ${MAX_DAYS} dias sem você.`:''}</p><div class="big3"><div><b>${r.w}</b><small>Vitórias</small></div><div><b>${r.d}</b><small>Empates</small></div><div><b>${r.l}</b><small>Derrotas</small></div></div><dl><dt>Caixa</dt><dd class="${r.cash<0?'neg':'pos'}">${r.cash<0?'':'+'}${money(r.cash)}</dd><dt>Classificação</dt><dd>${w.week<=pre(w)+1?'Pré-temporada':sorted(w.tables[me.cc+me.div]).findIndex(x=>x.id===me.id)+1+'º na '+(me.div+1)+'ª divisão'}</dd>${r.seasons.map(x=>`<dt>Temporada ${x.s}</dt><dd>${x.pos}º na ${x.d+1}ª divisão</dd>`).join('')}</dl><div class="acts"><button class="pri" data-a="${sum?'sums':'close'}">Continuar</button></div>`);else summaries();
}
setInterval(()=>pulse().catch(console.error),1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)pulse().catch(console.error)});
// ---------- ações ----------
const A={
  tab:d=>{tab=d.k;render();scrollTo(0,0)},close,club:d=>clubSheet(club(d.id)),pl:d=>{const p=pl(+d.id);p?playerSheet(p):toast('Ele não está mais no jogo.')},
  ck:d=>{const k=ed?ed:nw;if(ed)ed.name=$('#en').value;k.crest={...k.crest,[d.k]:d.v};if(ed){const y=dlg.scrollTop;editSheet();dlg.scrollTop=y}else{const y=scrollY;viewNew();scrollTo(0,y)}},
  create:async()=>{const n=nw.name.trim(),c=nw.city.trim();if(!n||!c){$('#err').textContent='Preencha o nome e a cidade.';return}
    app.innerHTML='<p class="wait">Criando 196 clubes…</p>';await new Promise(r=>setTimeout(r,50));w=createWorld((Math.random()*2**32)>>>0,{human:{name:n,city:c,crest:nw.crest,size:2}});me=w.clubs.find(c=>c.human);me.tactic={form:'4-4-2',ment:0,xi:null};me.focus=1;w.gems=10;w.next=Date.now()+9e4;startSeason(w);nw=null;persist();render();scrollTo(0,0);sheet(`<h2>Bem-vindo ao ${GAME.name}</h2><ol class="how"><li><b>Seu time joga sozinho</b> a cada 30 minutos, mesmo com o jogo fechado.</li><li><b>Siga as sugestões</b> do assistente na tela Clube. É só tocar no botão verde.</li><li><b>Suba da 4ª até a 1ª divisão</b> e seja campeão.</li></ol><p>O primeiro jogo é daqui a pouquinho!</p><div class="acts"><button class="pri" data-a="close">Vamos lá</button></div>`)},
  rnd:()=>{nw.crest=rndCrest();viewNew()},
  skip:d=>{w.skips=(w.skips||[]).concat(isNaN(d.id)?d.id:+d.id).slice(-60);persist();render()},
  trainall:()=>{const a=fillSpots(w,me);persist();render();if(!a.length)return toast('Ninguém disponível para treinar agora.');sheet(`<h2>Treino começou!</h2><p>${a.length===1?'Ele já está treinando':'Eles já estão treinando'} e vai melhorando a cada partida.</p>${a.map(p=>row(p)).join('')}<div class="acts"><button class="pri" data-a="close">Muito bem</button></div>`.replace('Eles já estão treinando e vai','Eles já estão treinando e vão'))},
  swap:d=>sheet(`<h2>Quem vai treinar?</h2><p class="mut">Mais estrelas, mais ele pode crescer.</p>${candidates(me).map(p=>`<button class="row" data-a="tr" data-id="${p.id}" data-o="${d.id}"><i class="ps">${T.pos[p.pos]}</i><span class="nm"><b>${esc(p.n)}</b><small>${p.age} anos ${stars(p)}</small></span><span class="s">${Math.round(p.s)}</span></button>`).join('')||'<p>Ninguém disponível agora.</p>'}`),
  tr:d=>{const p=pl(+d.id),ok=pickTrain(w,me,p,+d.o);persist();close();render();toast(ok?p.n+' começou a treinar!':'Esta vaga ainda não pode ser trocada.')},
  boost:d=>{const p=pl(+d.id),b=boost(w,me,p.id);if(!b)return;persist();render();const n=p.pos==='GK'?T.statGK:T.stat,u=b.up.map((v,i)=>v>0?`${n[i]} +${v}`:'').filter(Boolean);toast(`${p.n}: ${u.join(', ')||'força +'+f1(b.g)}`)},
  quick:d=>{const p=pl(+d.id),k=+d.k;sheet(`<h2>Contratar ${esc(p.n)}?</h2><dl><dt>Preço</dt><dd>${k?money(k):'De graça'}</dd><dt>Salário por temporada</dt><dd>${money(wageDemand(me,p))}</dd><dt>Seu dinheiro depois</dt><dd>${money(me.cash-k)}</dd></dl><div class="acts"><button class="pri" data-a="quick2" data-id="${p.id}" data-k="${k}">Sim, contratar</button><button data-a="close">Não</button></div>`)},
  quick2:d=>{const p=pl(+d.id);done(userBid(w,me,p,[],+d.k),p.id)},
  sums:()=>summaries(),autoren:()=>{me.autoRenew=me.autoRenew===false;persist();A.menu()},
  menu:()=>sheet(`<h2>${GAME.name}</h2><div class="acts"><button data-a="autoren">Renovar contratos sozinho: ${me.autoRenew===false?"não":"sim"}</button><button data-a="theme">Trocar tema claro ou escuro</button><button data-a="login">${window.capCloud?.user?'Conta Google: conectada':'Entrar com Google'}</button><button data-a="wipe">Apagar e começar de novo</button></div><p class="mut">${window.capCloud?.user?'Seu time é salvo neste aparelho e na sua conta Google.':'Seu time é salvo neste aparelho. Entre com o Google para não perder se trocar de celular.'}</p>`),
  login:()=>window.capCloud?(window.capCloud.user?sheet(`<h2>Conta Google</h2><p>${esc(window.capCloud.user.email||'')}</p><p class="mut">Seu time é salvo na nuvem a cada poucos minutos.</p><div class="acts"><button class="pri" data-a="syncnow">Salvar agora</button><button data-a="logout">Sair da conta</button></div>`):window.capCloud.login()):toast('O login com Google funciona só no site do jogo.'),
  logout:async()=>{await window.capCloud.logout();close();toast('Você saiu. O time continua neste aparelho.')},syncnow:async()=>{const ok=await window.capCloud.flush(save(w));toast(ok?'Salvo na nuvem':'Não consegui salvar na nuvem.')},
  usecloud:()=>pend('cloud'),uselocal:()=>pend('local'),
  theme:()=>{const r=document.documentElement,dark=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.dataset.theme=dark?'light':'dark';try{localStorage.capTheme=r.dataset.theme}catch{}},
  wipe:()=>sheet(`<h2>Apagar tudo?</h2><p>Seu time e todas as temporadas serão perdidos. Não dá para desfazer.</p><div class="acts"><button data-a="wipe2">Apagar</button><button class="pri" data-a="close">Manter meu time</button></div>`),
  wipe2:async()=>{await sv;await store.del('save');w=me=null;close();render()},
  gems:()=>sheet(`<h2>${w.gems} esmeraldas</h2><p>Você ganha 1 por vitória na liga, 10 por acesso e 20 por título. Use para adiantar treinos e em olheiros. Elas nunca compram vitória.</p><h3>Pacotes</h3>${GEMS.packs.map(p=>`<div class="up"><div><b>${p.n} esmeraldas</b><small>${p.brl.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}</small></div><button disabled>Em breve</button></div>`).join('')}`),
  focus:d=>{me.focus=+d.i;persist();render()},
  upg:d=>{const c=upgradeCost(me[d.k]);if(me.cash<c||me[d.k]>=10)return;me.cash-=c;me[d.k]++;persist();render();toast('Estrutura melhorada')},stad:()=>{const c=stadCost(1000);if(me.cash<c)return;me.cash-=c;me.stad+=1000;persist();render()},
  fri:d=>{me.friRes=d.i==='1';persist();render()},auto:()=>{me.tactic.xi=null;persist();render();toast('Pronto! Os melhores vão jogar.')},
  slot:d=>{const i=+d.i,s=slots(me.tactic.form)[i],cur=pickLineup(me.squad,me.tactic.form,me.tactic.xi).xi,on=new Set(cur.map(x=>x.p.id));sheet(`<h2>${T.posn[s]}</h2>${me.squad.filter(available).sort((a,b)=>eff(b,s)-eff(a,s)).map(p=>`<button class="row ${on.has(p.id)?'on':''}" data-a="put" data-i="${i}" data-id="${p.id}"><i class="ps">${T.pos[p.pos]}</i><span class="nm"><b>${esc(p.n)}</b><small>${on.has(p.id)?'Titular':'Reserva'}</small></span>${bar(p.en)}<span class="s">${Math.round(eff(p,s))}</span></button>`).join('')}`)},
  put:d=>{const t=me.tactic,ids=pickLineup(me.squad,t.form,t.xi).xi.map(x=>x.p.id),i=+d.i,id=+d.id,j=ids.indexOf(id);if(j>=0)ids[j]=ids[i];ids[i]=id;t.xi=ids;persist();close();render()},
  renew:d=>{const p=pl(+d.id);p.wage=Math.max(p.wage,wageDemand(me,p));p.ct=w.season+3;p.mo=Math.min(100,p.mo+8);persist();render();playerSheet(p);toast('Contrato renovado')},
  list:d=>{const p=pl(+d.id);p.listed=p.listed?0:1;persist();render();playerSheet(p);if(p.listed)toast(window_()?'As propostas chegam junto com as próximas partidas':'Propostas chegam na próxima janela')},
  loan:d=>{const o=loanOut(w,me,pl(+d.id));if(o){persist();render();close();toast('Emprestado ao '+o.name)}else toast('Nenhum clube interessado agora, ou elenco curto demais.')},
  fire:d=>{const p=pl(+d.id);sheet(`<h2>Dispensar ${esc(p.n)}?</h2><p>Você paga ${money(p.wage*.5)} e ele sai de graça.</p><div class="acts"><button data-a="fire2" data-id="${p.id}">Dispensar</button><button class="pri" data-a="close">Manter</button></div>`)},
  fire2:d=>{const p=pl(+d.id);if(me.squad.length<=16)return toast('Elenco curto demais.');me.squad.splice(me.squad.indexOf(p),1);me.cash-=p.wage*.5;p.club=0;p.ct=0;p.listed=0;w.free.push(p);w.inbox=(w.inbox||[]).filter(o=>o.p!==p.id);persist();close();render()},
  scout:d=>{if(w.gems<2)return;w.gems-=2;const p=pl(+d.id);p.sc=1;persist();render();playerSheet(p)},
  sign:d=>done(userBid(w,me,pl(+d.id),[],0),+d.id),
  bid:d=>{const p=pl(+d.id);bid={id:p.id,give:[],cash:Math.min(Math.max(0,Math.floor(me.cash/1e4)*1e4),Math.round(marketValue(p)/1e4)*1e4)};bidSheet()},
  give:d=>{const i=+d.id;bid.give=bid.give.includes(i)?bid.give.filter(x=>x!==i):bid.give.concat(i).slice(-2);bid.msg=bid.ctr=null;const y=dlg.scrollTop;bidSheet();dlg.scrollTop=y},
  send:()=>{const r=userBid(w,me,pl(bid.id),bid.give.map(pl),bid.cash);if(r.ok)return done(r,bid.id);bid.ctr=r.counter&&r.counter.cash<=me.cash?r.counter.cash:null;bid.msg=r.counter?`Eles querem ${money(r.counter.cash)}${bid.give.length?' além da troca':''}.${bid.ctr?'':' Você não tem esse valor.'}`:T.why[r.why];bidSheet();dlg.scrollTop=dlg.scrollHeight},
  ctr:()=>{bid.cash=bid.ctr;A.send()},
  acc:d=>{const o=w.inbox.find(x=>x.id==d.id),n=pl(o.p).n;if(acceptOffer(w,me,o)){persist();toast('Negócio fechado: '+n)}else toast('O negócio não é mais possível.');render()},
  hag:d=>{const o=w.inbox.find(x=>x.id==d.id),c=Math.ceil((o.cash*1.15+(o.cash?0:marketValue(pl(o.p))*.1))/1e4)*1e4;if(haggle(w,o,c)){o.cash=c;toast('Eles aceitaram subir para '+money(c))}else{w.inbox=w.inbox.filter(x=>x!==o);toast('Eles desistiram do negócio.')}persist();render()},
  rej:d=>{w.inbox=w.inbox.filter(x=>x.id!=d.id);persist();render()},
  scope:d=>{ui.mk.scope=d.k;render()},wv:d=>{ui.wv=d.k;render()},
  edit:d=>{const c=club(d.id);ed={id:c.id,name:c.name,crest:{...c.crest}};editSheet()},edsave:()=>{const c=club(ed.id);c.name=$('#en').value.trim()||c.name;c.crest=ed.crest;ed=null;persist();render();clubSheet(c)},
  msp:()=>{live.sp={1:2,2:4,4:1}[live.sp];drawMatch();loop()},mtac:tacSheet,mskip:()=>{while(!live.m.done)tick(true);clearTimeout(live.t);drawMatch()},mend:endMatch,
  mm:d=>{setMentality(live.m,live.i,+d.i);tacSheet()},mout:d=>{live.out=+d.id;tacSheet()},min:d=>{const n=live.m.ev.length;substitute(live.m,live.i,live.out,+d.id);for(const e of live.m.ev.slice(n))live.log.unshift({...e,x:line(e)});live.out=null;tacSheet()}
};
const done=(r,id)=>{if(r.ok){persist();close();render();toast('Bem-vindo, '+pl(id).n+'!')}else toast(T.why[r.why])};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)A[b.dataset.a](b.dataset)});
dlg.addEventListener('close',()=>{ed=null});
document.addEventListener('change',e=>{const k=e.target.dataset.c,v=e.target.value;if(!k)return;if(k==='form'){me.tactic.form=v;me.tactic.xi=null;persist()}if(k==='ment'){me.tactic.ment=+v;persist()}if(k==='mpos')ui.mk.pos=v;if(k==='mmax')ui.mk.max=v;if(k==='mage')ui.mk.age=v;if(k==='cc')ui.cc=v;if(k==='div')ui.div=+v;render()});
document.addEventListener('toggle',e=>{const d=e.target.dataset?.d;if(d)ui.open[d]=e.target.open},true);
document.addEventListener('input',e=>{if(e.target.id==='nm'){nw.name=e.target.value;$('#pn').textContent=nw.name||'Seu time'}if(e.target.id==='ct')nw.city=e.target.value;if(e.target.id==='cash'){bid.cash=+e.target.value;$('#bc').textContent=money(bid.cash)}});
export async function boot(json){
  try{const t=localStorage.capTheme;if(t)document.documentElement.dataset.theme=t}catch{}
  try{json??=await store.get('save')}catch(e){console.error(e)}
  if(json){w=load(json);me=w.clubs.find(c=>c.human);ui.div=me.div;w.next??=Date.now()+SLOT;if(Date.now()>=w.next+9e4){busy=true;try{await catchUp()}finally{busy=false}}else{render();summaries()}}
  else render();
}
// ---------- nuvem ----------
let pend=()=>{};
// Escolha entre o time do aparelho e o da nuvem, quando são times diferentes.
export const choose=(l,c)=>new Promise(ok=>{pend=v=>{ok(v);close()};sheet(`<h2>Qual time você quer usar?</h2><p>Já existe um time salvo na sua conta Google. O outro será substituído.</p><div class="acts"><button class="pri" data-a="usecloud">Da conta: ${esc(c)}</button><button data-a="uselocal">Deste aparelho: ${esc(l)}</button></div>`);dlg.addEventListener('close',()=>ok(null),{once:true})});
export const info=()=>w&&{id:w.seed,at:w.at||0,name:me.name,json:()=>save(w)};
export async function replace(json){if(live){clearTimeout(live.t);live=null}w=null;busy=true;await sv;await store.set('save',json);busy=false;nw=null;await boot(json)}
export {toast,close,render as redraw};
export const ready=boot().catch(e=>{console.error(e);app.innerHTML='<p class="wait">Não consegui abrir o jogo salvo.</p>'});
