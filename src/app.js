import {V} from './ver.js';import {GAME,GEMS,WINDOW} from './config.js';import {T,fill,money} from './i18n.js';import {store} from './store.js';import {SLOT,MAX_DAYS,advanceAsync,closeSeason} from './idle.js';
import {lang,LOC,LANGS,tr,setLang,chosen,start as startLang} from './lang.js';import {flag} from './flags.js';import {rounds,align,nextSlot} from './cal.js';import {tree,find,layout} from './bracket.js';import {createWorld,save,load,N,MOVE} from './world.js';import {startSeason,week,pre,weeks,round,windowOpen,sorted,lineupFor,friendlyLineup,friendlyRival} from './season.js';
import {COUNTRIES} from '../data/countries.js';import {crestSvg,SHAPES,PATTERNS,SYMBOLS} from './crest.js';import {POS,marketValue} from './players.js';
import {edge,captain,CAP,balance,FORMATIONS,slots,pickLineup,eff,available} from './lineup.js';import {createMatch,step,substitute,setMentality} from './match.js';
import {wageRoom,askPrice,userBid,willing,wageDemand,acceptOffer,haggle,loanOut,foreign,MAX_FOREIGN} from './market.js';import {revenue,wages,fixed,attendance,upgradeCost,stadCost,workCost,WMAX,upkeep,prize,sponsorOffers,signSponsor,hasSponsor} from './finance.js';
import {clean,friend,HIDE,GAP,MAXT} from './chat.js';import {face,shirt,kitOf,KITS} from './face.js';import {daily,takeDaily,DAILY,rival,DERBY,mvp,record} from './extras.js';import {resultImage,shareImage} from './share.js';import {stadium} from './stadium.js';import {snapshot,table as frTable,nextRound,cleanCode,lineup as frLineup,MAXL,PRIZE_W,weekOf,roundTime} from './friends.js';import {isNative,alertsOn,alertsAsked,setAlerts,wants,want,watchFriends,schedule,shareText} from './native.js';import {createPitch,kits} from './pitch.js';import {sfx,buzz,muted,toggleMute} from './sound.js';import {cupTie,cupNow,inCup,cupWait,ensureCup,shootout,PRIZE,CUP_AT} from './cup.js';import {missions,claim,hit,REWARD} from './missions.js';
import {nextGame,rivalOf,formOf,chances,scouted,scout,record as past} from './duel.js';import {nextStep,signings} from './assist.js';import {SPOTS,stats,canTrain,tidy,candidates,lock,choose as pickTrain,fillSpots,pending,boost,boostLock,boostGain} from './train.js';
const $=s=>document.querySelector(s),app=$('#app'),dlg=$('#dlg');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let w=null,me=null,tab='home',ui={cc:'BR',div:3,sort:'pos',mk:{pos:'',max:'cash',age:'',scope:'buy'},wv:'table',open:{}},live=null;
const club=id=>w.clubs[id-1],pl=id=>w.players.get(id),window_=()=>windowOpen(w),rd=()=>round(w);
const I={flag:'M6 21V4h11l-2 4 2 4H6',send:'M4 12 20 4l-5 16-4-7z',home:'M4 11 12 4l8 7v9h-5v-6H9v6H4z',squad:'M8 4 3 7l2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 0 1-8 0z',train:'M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12',market:'M4 8h13l-3-3M20 16H7l3 3',world:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',gem:'M7 4h10l4 5-9 11L3 9zM3 9h18M9 9l3 11 3-11',play:'M7 4v16l13-8z',menu:'M4 7h16M4 12h16M4 17h16',x:'M6 6l12 12M18 6 6 18',back:'M15 5l-7 7 7 7',bolt:'M13 3 5 14h6l-1 7 8-11h-6z',pass:'M4 17c4-9 10-9 15-5M19 6v6h-6',target:'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',shield:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z',muscle:'M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12',glove:'M7 21v-5l-3-5 2-1 2 2V5h2v5-6h2v6-5h2v6-4h2v8l-2 4v2z',exit:'M4 12h13M12 7l5 5-5 5M21 4v16',cup:'M7 4h10v5a5 5 0 0 1-10 0zM7 6H3c0 4 2 5 4 5M17 6h4c0 4-2 5-4 5M12 14v4M8 20h8',check:'M5 13l5 5 9-11',swap:'M4 8h13l-3-3M20 16H7l3 3',ball:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8l4 3-1.5 4.5h-5L8 11zM12 3v5M16 11l5-1M14.5 15.5l3 4M9.5 15.5l-3 4M8 11l-5-1',coin:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15 9c-1-2-6-2-6 .5S15 12 15 14.5s-5 2.5-6 .5M12 6v12',heart:'M12 20C4 14 3 10 4 7s6-3 8 1c2-4 7-4 8-1s0 7-8 13z',energy:'M4 8h14v8H4zM21 11v2M7 11v2M10 11v2',sound:'M4 10v4h4l5 4V6L8 10zM16 9c2 2 2 4 0 6M19 7c3 3 3 7 0 10',mute:'M4 10v4h4l5 4V6L8 10zM16 10l5 5M21 10l-5 5',ff:'M4 6l7 6-7 6zM13 6l7 6-7 6z',skip:'M5 5l10 7-10 7zM19 5v14',news:'M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M7 9h7M7 13h7',cpu:'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',user:'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-5 4-7 8-7s8 2 8 7',moon:'M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z',trash:'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13',doc:'M6 3h9l4 4v14H6zM9 12h7M9 16h7',plus:'M12 5v14M5 12h14',up:'M12 20V5M6 11l6-6 6 6',down:'M12 4v15M6 13l6 6 6-6',eye:'M2 12c5-8 15-8 20 0-5 8-15 8-20 0zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',dice:'M5 4h14v16H5zM9 8v.1M15 8v.1M12 12v.1M9 16v.1M15 16v.1',search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5',clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l4 2',build:'M4 20V9l8-5 8 5v11zM9 20v-6h6v6',sofa:'M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v6H3zM6 18v2M18 18v2',bag:'M5 8h14l1 12H4zM9 8V7a3 3 0 0 1 6 0v1',grass:'M3 20h18M6 20c0-5-1-8-3-10M8 20c0-6 1-10 3-14M12 20c0-5 1-8 4-11M16 20c0-4 2-7 5-8',seat:'M3 9c5-4 13-4 18 0v8c-5 3-13 3-18 0zM3 9c5 4 13 4 18 0',hist:'M4 20V10M10 20V4M16 20v-8M21 20H3',bal:'M12 4v16M7 20h10M5 8h14M5 8l-3 6h6zM19 8l-3 6h6z',users:'M9 5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM2 20c0-5 3-6 7-6s7 1 7 6M16 5a3.5 3.5 0 0 1 0 7M18 14c3 .5 4 2 4 6',bell:'M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4',chat:'M4 5h16v11H10l-5 4v-4H4z',out:'M10 4H4v16h6M9 12h11M16 8l4 4-4 4',minus:'M6 12h12',gift:'M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-5 0-5-4-3-4s3 4 3 4 1-4 3-4 2 4-3 4z',share:'M12 15V3M7 8l5-5 5 5M5 13v7h14v-7',flame:'M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-6 2 1 3 2 3 4 2-2 2-5 1-9z',star:'M12 3l2.7 6 6.3.6-4.8 4.2 1.5 6.2L12 16.7 6.3 20l1.5-6.2L3 9.6 9.3 9z',phone:'M7 3h10v18H7zM11 18h2',shirt:'M8 4 3 7l2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 0 1-8 0z'};
const ic=(k,s=22)=>`<svg class="ic" viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true"><path d="${I[k]}"/></svg>`;
const crest=(c,s=28)=>crestSvg(c.crest,s);
// Sinal de quem comanda o time: pessoa (verde) ou computador.
const who=(c,s=14)=>`<i class="wh${c.human?' hu':''}" role="img" aria-label="${c.human?'Jogador':'Computador'}">${ic(c.human?'user':'cpu',s)}</i>`;
const clubBtn=(c,s=24)=>`<button class="cl" data-a="club" data-id="${c.id}">${crest(c,s)}<span>${esc(c.name)}</span>${who(c)}</button>`;
const stars=p=>{const v=Math.max(1,Math.min(5,Math.round((p.pot-38)/10)));return `<span class="st" title="Potencial" aria-label="Potencial ${v} de 5">${'★'.repeat(v)}<i>${'★'.repeat(5-v)}</i></span>`};
const bar=(v,cls='')=>`<span class="bar ${cls}${v<55?' low':''}"><i style="width:${Math.round(v)}%"></i></span>`;
const fc=(p,s=44)=>{const c=p.club&&club(p.club);return face(p,s,c?kitOf(c):undefined)};
const LV=p=>{const g=(p.pot-p.s)*(p.age<23?1:p.age<27?.75:p.age<30?.45:.2);return g>7?3:g>3?2:1},grow=p=>{const v=LV(p);return `<span class="gr${v}" aria-label="Cresce ${['pouco','médio','muito'][v-1]}">${ic('up',16).repeat(v)} ${['pouco','médio','muito'][v-1]}</span>`};
const g2=x=>lang==='en'?x.toFixed(2):x.toFixed(2).replace('.',',');
const f1=x=>lang==='en'?x.toFixed(1):x.toFixed(1).replace('.',',');
const toast=m=>{const t=$('#toast');t.textContent=tr(m);t.className='on';clearTimeout(toast.t);toast.t=setTimeout(()=>t.className='',2600)};
let sv=Promise.resolve();
const persist=()=>{if(!w)return;w.at=Date.now();const j=save(w);sv=sv.then(()=>store.set('save',j)).then(()=>{schedule(w,me,j);watchFriends(w);return window.capCloud?.push(j)}).catch(e=>{console.error(e);toast('Não consegui salvar neste aparelho.')});return sv};
const sheet=(html)=>{dlg.innerHTML=`<button class="x" data-a="close" aria-label="Fechar">${ic('x')}</button>${html}`;if(!dlg.open)dlg.showModal();dlg.scrollTop=0};
const close=()=>dlg.open&&dlg.close();
dlg.addEventListener('click',e=>{if(e.target===dlg)close()});

// ---------- criar time ----------
const det=(id,t,h,i)=>`<details data-d="${id}" ${ui.open[id]?'open':''}><summary><span>${i?ic(i)+' ':''}${t}</span></summary><div>${h}</div></details>`;
let nw;
const HEX=['#1B8F4E','#D7263D','#1B4DB1','#F4B400','#6A2C91','#101113','#F26419','#13A3A3','#8C1C13','#3A86FF','#E05297','#FFFFFF'];
const SN={shield:'Escudo',round:'Círculo',pointed:'Pontudo',square:'Quadrado',diamond:'Losango',hex:'Hexágono',plain:'Liso',stripes:'Listras',half:'Metade',band:'Faixa',hoops:'Aros',chevron:'Divisa',quarters:'Quartos',sash:'Diagonal',star:'Estrela',ball:'Bola',wave:'Onda',tower:'Torre',sun:'Sol',leaf:'Folha',bolt:'Raio',mount:'Montanha',crown:'Coroa',cross:'Cruz'};
const crestEditor=k=>{const o=(key,arr)=>`<div class="pick" role="group">${arr.map(v=>`<button data-a="ck" data-k="${key}" data-v="${v}" aria-label="${SN[v]}" aria-pressed="${k[key]===v}">${crestSvg({...k,[key]:v},38)}</button>`).join('')}</div>`,cs=(key)=>`<div class="pick cs" role="group">${HEX.map(v=>`<button data-a="ck" data-k="${key}" data-v="${v}" aria-label="Cor ${v}" aria-pressed="${k[key]===v}" style="--c:${v}"></button>`).join('')}</div>`;
  return `<h3>Cor principal</h3>${cs('c1')}<h3>Segunda cor</h3>${cs('c2')}<h3>Forma</h3>${o('shape',Object.keys(SHAPES))}<h3>Desenho</h3>${o('pattern',PATTERNS)}<h3>Símbolo</h3>${o('symbol',Object.keys(SYMBOLS))}`};
const rnd=a=>a[Math.floor(Math.random()*a.length)],rndCrest=()=>({shape:rnd(Object.keys(SHAPES)),pattern:rnd(PATTERNS),symbol:rnd(Object.keys(SYMBOLS)),c1:rnd(HEX.slice(0,-1)),c2:'#FFFFFF'});
function viewNew(){
  nw??={name:'',city:'',crest:rndCrest()};
  document.body.className='new';
  const pick=(h,l,a,back)=>`<div class="wel"><div class="lg">${GAME.name}</div>${h?`<h1>${h}</h1>`:''}<div class="fl">${l.map(([k,n,cc,x])=>`<button data-a="${a}" data-k="${k}">${flag(cc)}<b>${n}</b>${x?`<small>${x}</small>`:''}</button>`).join('')}</div>${back?`<button class="lk" data-a="nlang">${ic('back')} Idioma</button>`:''}</div>`,
  ask=(i,h,p,b,a,n)=>`<div class="wel ask"><div class="lg">${GAME.name}</div><i class="bi">${ic(i,64)}</i><h1>${h}</h1><p>${p}</p><button class="big" data-a="${a}">${b}</button><button class="wide" data-a="${n}">Agora não</button></div>`;
  if(!chosen()||nw.lang){app.innerHTML=pick('',LANGS,'setlang');return}
  if(!nw.g&&!window.capCloud?.user){app.innerHTML=ask('user','Entre com Google','Seu time fica salvo e abre em outro celular.','Entrar com Google','login','nogoogle');return}
  if(nw.bell){app.innerHTML=ask('bell','Ligue os avisos','Copa, treino e prêmios','Ligar avisos','bellon','belloff');return}
  if(!nw.cc){app.innerHTML=pick('Escolha sua liga',Object.entries(COUNTRIES).filter(x=>!x[1].off).map(([k,c])=>[k,c.name.pt,k,`${c.divs} divisões`]),'setcc',1);return}
  app.innerHTML=`<div class="create"><button class="cl ccb" data-a="setcc" data-k="">${flag(nw.cc,34)}<span>${COUNTRIES[nw.cc].name.pt}</span>${ic('swap',18)}</button><h1>Crie seu time</h1>
  <div class="prev">${crestSvg(nw.crest,132)}<b id="pn">${esc(nw.name)||'Seu time'}</b></div><div class="two2"><button data-a="rnd">${ic('dice')} Sortear</button><button data-a="ced">${ic('shield')} Montar</button></div>
  <label>Nome<input id="nm" maxlength="20" value="${esc(nw.name)}" autocomplete="off"></label><label>Cidade<input id="ct" maxlength="24" value="${esc(nw.city)}" autocomplete="off"></label>
  <button class="big" data-a="create">Começar a jogar</button></div>`;
}
// ---------- moldura ----------
function frame(html){
  document.body.className='';
  app.innerHTML=`<header><button class="cl me" data-a="club" data-id="${me.id}">${crest(me,34)}<span><b>${esc(me.name)}</b><small>${me.div+1}ª divisão</small></span></button>
  <span class="mon"><b>${money(me.cash)}</b></span><button class="gem" data-a="gems" aria-label="Esmeraldas">${ic('gem',18)}${w.gems}</button><button class="ib" data-a="menu" aria-label="Menu">${ic('menu')}</button></header>
  <nav>${Object.keys(T.tab).map(k=>`<button data-a="tab" data-k="${k}" aria-current="${tab===k}">${ic(k)}<span>${T.tab[k]}</span>${k==='market'&&w.inbox?.length?'<em></em>':''}</button>`).join('')}</nav>
  <main>${html}</main>${tab==='home'||tab==='chat'?'':'<button class="cta" data-a="tab" data-k="home" id="cta"></button>'}`;clock();
}
const myFix=()=>w.fix[me.cc+me.div][rd()]?.find(f=>f.includes(me.id));
const myGame=()=>nextGame(w,me);
const cd=()=>{const s=Math.max(0,Math.ceil((w.next-Date.now())/1e3));return `${s/60|0}:${String(s%60).padStart(2,'0')}`};
const PH=['1ª fase','16 avos','Oitavas','Quartas','Semifinal','Final'],ph=(c,r)=>PH[r===c.f?0:r],derby=g=>!g.fr&&g.f.includes(rival(w,me)),gname=g=>derby(g)?'Clássico':g.cup?`Copa: ${ph(w.cup,w.cup.r)}`:g.fr?'Amistoso':`Rodada ${rd()+1} de ${rounds(w)}`;
function clock(){if(!w)return;const h=$('#cd');if(h)h.textContent=cd();const c=$('#cta');if(!c)return;const g=myGame();if(!g){c.innerHTML=`<span>Fim de temporada em</span><b>${cd()}</b>`;return}const o=club(g.f.find(i=>i!==me.id));c.innerHTML=`${crest(o,30)}<span><small>${gname(g)}</small>${esc(o.name)}</span><b>${cd()}</b>`}
const render=()=>{if(!w)return viewNew();const y=scrollY;frame({home,squad,train,market,world,friends,chat}[tab]());scrollTo(0,y)};
const table=(key,n=99)=>{const t=sorted(w.tables[key]),i=t.findIndex(x=>x.id===me.id),from=n<14?Math.max(0,Math.min(i-2,N-n)):0,div=+key.at(-1),last=w.leagues[key.slice(0,2)].length-1;
  return `<table class="tb"><thead><tr><th></th><th class="l">Time</th><th>J</th><th>V</th><th>SG</th><th>P</th></tr></thead><tbody>${t.slice(from,from+n).map((x,k)=>{const p=from+k+1;return `<tr class="${x.id===me.id?'mine':''}"><td class="${p<=MOVE&&div?'up':p===1?'up':p>N-MOVE&&div<last?'dn':''}">${p}</td><td class="l">${clubBtn(club(x.id),22)}</td><td>${x.p}</td><td>${x.w}</td><td>${x.gf-x.ga}</td><td><b>${x.pts}</b></td></tr>`}).join('')}</tbody></table>`};
const newsText=n=>{const c=k=>typeof n[k]==='number'&&n[k]?esc(club(n[k]).name):n[k];const o={...n,s:n.s};for(const k of['c','from','to','win','lose'])if(n[k])o[k]=c(k);for(const k of['p','a','b','o','n'])if(n[k])o[k]=esc(n[k]);if(n.fee)o.fee=money(n.fee);if(n.sc)o.sc=n.sc.join(' a ');if(n.k==='champion')o.cc=COUNTRIES[club(n.c).cc].name.pt;return T.news[n.k](o)};
const newsList=(n,all)=>{const a=w.news.filter(x=>all||[x.c,x.from,x.to,x.win,x.lose].some(i=>i&&club(i)?.cc===me.cc)).slice(-n).reverse();return a.length?`<ul class="nw">${a.map(x=>`<li>${newsText(x)}</li>`).join('')}</ul>`:'<p class="mut">Ainda sem notícias.</p>'};
const dur=ms=>{const m=Math.max(1,Math.round(ms/6e4));return m>=2880?Math.round(m/1440)+' dias':m<60?m+' min':`${m/60|0} h${m%60?' '+m%60+' min':''}`};
// ---------- clube ----------
function assist(){
  const n=nextStep(w,me);if(!n)return '';
  const box=(i,h,p,b,no=1)=>`<section class="as"><div class="ah">${i}<div><h2>${h}</h2><p>${p}</p></div></div><div class="ab">${b}${no?`<button data-a="skip" data-id="${n.id}" aria-label="Agora não">${ic('x')}</button>`:''}</div></section>`,I2=k=>`<i class="bi">${ic(k,30)}</i>`,go=(a,t,x='')=>`<button class="pri" data-a="${a}" ${x}>${t}</button>`;
  if(n.t==='spon')return box(I2('coin'),'Patrocinador','Escolha 1 de 3',go('spon','Escolher'),0);
  if(n.t==='xi')return box(I2('squad'),'Time cansado','Há gente melhor no banco',go('auto',ic('check')+' Escalar'));
  if(n.t==='sell')return box(fc(n.p,60),`Vender ${esc(n.p.n)}?`,`Reserva. Pagam <b>${money(n.o.cash)}</b>`,go('acc',ic('check')+' Vender',`data-id="${n.o.id}"`));
  if(n.t==='train')return box(I2('train'),'Treino',`${n.n} ${n.n===1?'vaga livre':'vagas livres'}`,go('trainall',ic('check')+' Escolher por mim'),0);
  if(n.t==='buy')return box(fc(n.p,60),esc(n.p.n),`${T.pos[n.p.pos]}, força <b>${Math.round(n.p.s)}</b>${n.old?` no lugar de ${Math.round(n.old.s)}`:''}`,go('quick',`Contratar ${n.k?money(n.k):'grátis'}`,`data-id="${n.p.id}" data-k="${n.k}"`));
  return box(I2('build'),n.k==='train'?'Centro de treino':'Categorias de base',`Nível ${me[n.k]+1}`,go('upg',`Melhorar ${money(n.c)}`,`data-k="${n.k}"`));
}
const MI={win:['cup','Vencer'],goals:['ball','Gols'],clean:['shield','Sem levar gol'],watch:['eye','Ver 1 jogo'],boost:['bolt','Adiantar treino']};
const mission=(x,i)=>{const[k,t]=MI[x.k],d=x.n>=x.g;return `<button class="ms ${x.ok?'ok':d?'go':''}" data-a="${d&&!x.ok?'claim':x.k==='boost'?'tab':'mi'}" data-k="train" data-i="${i}" ${x.ok?'disabled':''}><i>${ic(x.ok?'check':k,30)}</i><span>${t}</span>${x.ok?'<b>Feito</b>':d?`<b>+${REWARD} ${ic('gem',18)}</b>`:`<b>${x.n}/${x.g}</b><u><i style="width:${100*x.n/x.g}%"></i></u>`}</button>`};
const score=L=>`${esc(club(L.h).name)} <b>${L.g[0]}${L.pen?` (${L.pen[0]})`:''} x ${L.pen?`(${L.pen[1]}) `:''}${L.g[1]}</b> ${esc(club(L.a).name)}`;
function cupCard(){
  if(w.cup?.s!==w.season)return '';const c=w.cup,t=cupTie(w,me.id),alive=inCup(w,me.id),won=c.champ===me.id;
  const tx=won?'Campeão!':c.champ?'Campeão: '+esc(club(c.champ).name):alive?`${ph(c,c.r)} em ${dur((cupWait(w)-1)*SLOT+Math.max(6e4,w.next-Date.now()))}`:'Você saiu. Siga a disputa';
  return `<button class="cc" data-a="cup">${ic('cup',34)}<span><b>Copa Cap!</b><small>${tx}</small></span>${t&&!won?crest(club(t.find(i=>i!==me.id)),38):''}</button>`;
}
function dayCard(){const d=daily(w);if(d.done)return '';return `<section class="as"><div class="ah"><i class="bi">${ic('gift',30)}</i><div><h2>Prêmio do dia</h2><div class="dd">${DAILY.map((n,i)=>`<i class="${i<d.i?'on':i===d.i?'now':''}">${i<d.i?ic('check',16):n}</i>`).join('')}</div></div></div><div class="ab"><button class="pri" data-a="day">Pegar +${DAILY[d.i]} ${ic('gem',20)}</button></div></section>`}
function home(){
  const g=myGame(),L=w.last,t=sorted(w.tables[me.cc+me.div]),pos=t.findIndex(x=>x.id===me.id)+1,s=c=>`<div>${crest(c,76)}<b>${esc(c.name)}</b><span class="fo">${who(c,18)} ${formOf(w,me,g,c)}</span></div>`;let top='';
  if(g){const[h,a]=g.f.map(club);top=`<section class="hero"><p class="ctr">${ic(derby(g)?'flame':g.cup?'cup':'ball',20)} ${gname(g)}${derby(g)?` <span class="dg">+${DERBY} ${ic('gem',16)}</span>`:''}</p><div class="vs">${s(h)}<div class="tm"><strong id="cd">${cd()}</strong></div>${s(a)}</div><button class="fb" data-a="forms">${ic('target')} Escolher formação</button></section>`}
  const lm=L?`<section class="lm ${L.res>0?'w':L.res<0?'l':''}" aria-label="${L.res>0?'Vitória':L.res<0?'Derrota':'Empate'}"><i>${ic(L.res>0?'check':L.res<0?'x':'minus',20)}</i><span>${score(L)}</span><button data-a="share" aria-label="Compartilhar">${ic('share')}</button></section>`:'';
  const al=[];if(me.cash<0)al.push('Caixa negativo. Venda um jogador.');if(me.squad.length>28)al.push('Jogadores demais. Venda ou dispense alguém.');if(me.autoRenew===false&&w.week>=weeks(w)*.6&&me.squad.some(p=>p.ct<=w.season))al.push('Há contratos acabando.');
  const bal=revenue(me)-wages(me)-fixed(me),sp=me.spo?.s===w.season?me.spo:null;
  return `${top}${lm}${al.length?`<ul class="al">${al.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}${isNative()&&!alertsAsked()?`<section class="as"><div class="ah"><i class="bi">${ic('bell',30)}</i><div><h2>Avisos</h2><p>Copa, treino e prêmios</p></div></div><div class="ab"><button class="pri" data-a="alerts">${ic('check')} Ativar</button><button data-a="noalerts" aria-label="Agora não">${ic('x')}</button></div></section>`:''}${dayCard()}${assist()}<section><div class="mss">${missions(w).map(mission).join('')}</div></section><div class="duo">${cupCard()}<button class="cc tb2" data-a="room" aria-label="Troféus">${ic('star',34)}<b>${me.titles.length}</b></button></div>
  <button class="cc" data-a="tab" data-k="friends">${ic('users',34)}<span><b>Amigos</b><small>${w.fl?.length?`Próxima rodada às ${new Date(nextRound(Date.now()).at).getHours()}h`:'Crie sua liga'}</small></span></button><button class="cc" data-a="chgo" data-k="g">${ic('chat',34)}<span><b>Chat</b><small>Converse com outros técnicos</small></span></button>
  <section><h2>${t[0].p?`${pos}º lugar`:'Liga'} ${me.div&&t[0].p&&pos<=MOVE?`<span class="tagup">${ic('up',18)} sobe</span>`:''}</h2>${table(me.cc+me.div,5)}</section>
  <button class="stb" data-a="works" aria-label="Estádio e obras">${stadium(me,kitOf(me),{crop:1})}<span>${ic('seat')} ${me.stad.toLocaleString(LOC)} ${ic('train')} ${me.train} ${ic('user')} ${me.acad}</span></button>${det('fin','Dinheiro',`<dl><dt>Entra</dt><dd>${money(revenue(me))}</dd><dt>Salários</dt><dd>${money(wages(me))}</dd><dt>Estrutura</dt><dd>${money(fixed(me))}</dd>${sp?`<dt>Patrocinador</dt><dd>${money(sp.t)}</dd>`:''}<dt>Sobra na temporada</dt><dd class="${bal<0?'neg':'pos'}">${money(bal)}</dd></dl>`,'coin')}`;
}
// ---------- elenco ----------
function squad(){
  const t=me.tactic,L=pickLineup(me.squad,t.form,t.xi),sl=slots(t.form);
  const rows=[['FW'],['AM'],['DM'],['CB','FB'],['GK']].map(r=>{let a=sl.map((s,i)=>({s,i})).filter(x=>r.includes(x.s));if(r.includes('FB')){const f=a.filter(x=>x.s==='FB');a=[f[0],...a.filter(x=>x.s==='CB'),f[1]]}return a}).filter(r=>r.length);
  const at=L.xi;const chip=({s,i})=>{const x=at[i];if(!x)return `<button class="chip" data-a="slot" data-i="${i}"><b>?</b><span>${T.pos[s]}</span></button>`;const cp=x.p===captain(me),e=eff(x.p,s)*(cp?CAP:1);return `<button class="chip${x.p.pos!==s?' odd':''}" data-a="slot" data-i="${i}"><i>${fc(x.p,40)}<b>${Math.round(e)}</b>${cp?'<u class="cp">C</u>':''}</i><span>${esc(x.p.n.split(' ').at(-1))}</span>${bar(x.p.en)}</button>`};
  const inX=new Set(at.map(x=>x.p.id)),list=[...me.squad].sort((a,b)=>POS.indexOf(a.pos)-POS.indexOf(b.pos)||b.s-a.s);
  return `<div class="g2 sq"><section><button class="big" data-a="auto">${ic('check')} Escalar os melhores</button><div class="two"><button data-a="caps"><u class="cp">C</u> Capitão</button><button data-a="kit">${shirt(kitOf(me),30)} Uniforme</button></div>${(b=>`<button class="bl" data-a="bal">${ic('bal',26)}<span>Equilíbrio</span>${bar(b.pct,'w')}<b class="${b.loss>=1?'neg':''}">${b.loss>=.1?'-'+f1(b.loss)+' força':'Ótimo'}</b></button>`)(balance(at.map(x=>x.p.s)))}<button class="bl" data-a="forms">${mini(t.form)}<span>Formação</span><b>${t.form}</b></button>  <div class="pitch">${rows.map(r=>`<div>${r.map(chip).join('')}</div>`).join('')}</div>${det('tac','Tática',`<div class="tac"><label>Jeito de jogar<select data-c="ment" class="wd">${T.ment.map((m,i)=>`<option value="${i-1}" ${t.ment===i-1?'selected':''}>${m}</option>`).join('')}</select></label></div><p class="mut">Amistosos</p><div class="seg" role="group" aria-label="Quem joga os amistosos"><button data-a="fri" data-i="1" aria-pressed="${me.friRes!==false}">Reservas</button><button data-a="fri" data-i="0" aria-pressed="${me.friRes===false}">Titulares</button></div>`,'target')}</section>
  <section><h2>Elenco (${me.squad.length})</h2>${list.map(p=>row(p,inX.has(p.id)?'on':'')).join('')}</section></div>`;
}
const status=p=>p.pre?`<em>${p.club===me.id?'Sai':'Acertado'}</em>`:p.inj?`<em class="bad">Lesão ${p.inj} sem</em>`:p.ban?'<em class="bad">Suspenso</em>':p.listed?'<em>À venda</em>':p.ct<=w.season&&p.club===me.id?(me.autoRenew===false?'<em>Contrato no fim</em>':''):'';
const row=(p,cls='')=>`<button class="row ${cls}" data-a="pl" data-id="${p.id}">${fc(p)}<span class="nm"><b>${esc(p.n)}${p.club===me.id&&p===captain(me)?' <u class="cp">C</u>':''}</b><small>${T.pos[p.pos]} · ${p.age} ${stars(p)} ${status(p)}</small></span>${bar(p.en)}<span class="s">${Math.round(p.s)}</span></button>`;
// ---------- treino ----------
const SI=['bolt','pass','target','shield','muscle'],SG=['glove','pass','exit','shield','muscle'];
const statList=(p,d)=>{const n=p.pos==='GK'?T.statGK:T.stat,k=p.pos==='GK'?SG:SI;return `<ul class="sts">${stats(p).map((v,i)=>`<li>${ic(k[i],24)}<b>${Math.round(v)}</b><small>${n[i]}</small>${d?.[i]>0?`<em>+${d[i]}</em>`:''}</li>`).join('')}</ul>`};
function train(){
  const L=tidy(me),wait=n=>dur(Math.max(6e4,w.next-Date.now())+(n-1)*SLOT);
  const card=x=>{const p=pl(x.p),k=lock(w,x),b=boostLock(w,x),end=p.pot-p.s<=.3,st=stats(p).map(Math.round),d=st.map((v,i)=>v-(x.s0?.[i]??v));
    return `<section class="tc"><button class="row" data-a="pl" data-id="${p.id}">${fc(p,54)}<span class="nm"><b>${esc(p.n)}</b><small>${T.pos[p.pos]} · ${grow(p)}</small></span><span class="s">${f1(p.s)}</span></button>${statList(p,d)}
    ${end?'<p>No máximo! Troque.</p>':p.inj?'<p class="neg">Machucado</p>':''}<div><button ${end||p.inj||b||w.gems<1?'disabled':'class="pri"'} data-a="boost" data-id="${p.id}">${b?`${ic('clock',18)} ${wait(b)}`:`${ic('bolt',18)} +${g2(boostGain(p))} ${ic('gem',18)} 1`}</button><button data-a="swap" data-id="${p.id}" aria-label="Trocar" ${k?'disabled':''}>${ic('swap',20)} ${k?wait(k):'Trocar'}</button></div></section>`};
  const free=pending(w,me);
  return `<h2>Treino ${L.length}/${SPOTS}</h2>${free?'<button class="big" data-a="trainall">Escolher por mim</button>':''}
  <div class="tcs">${L.map(card).join('')}${Array.from({length:SPOTS-L.length},()=>`<button class="tc free" data-a="swap" data-id="0" ${candidates(me).length?'':'disabled'}><b>+</b>Jogador</button>`).join('')}</div><div>
  <section>${det('infra','Ritmo do treino',`<div class="seg">${T.focus.map((n,i)=>`<button data-a="focus" data-i="${i}" aria-pressed="${(me.focus??1)===i}">${n}</button>`).join('')}</div>`,'bolt')}</section></div>`;
}
// ---------- mercado ----------
const opensIn=()=>dur((weeks(w)-w.week)*SLOT+Math.max(0,w.next-Date.now()));
function found(){const m=ui.mk,mx=m.max==='cash'?Math.max(0,me.cash):m.max?+m.max*1e6:1e15,out=[];if(m.scope==='mine')return me.squad.filter(p=>p.listed).map(p=>({p,k:marketValue(p)}));
  for(const p of w.players.values()){if(p.club===me.id||p.loan||(m.pos&&p.pos!==m.pos)||(m.age&&p.age>+m.age)||p.pre||(window_()&&p.moved===w.season)||!willing(me,p))continue;const k=p.club?askPrice(w,club(p.club),p):0;if(m.scope==='free'?p.club:!p.club)continue;if(k<=mx)out.push({p,k})}
  const q=p=>p.s+(p.pot-p.s)*.3-Math.max(0,p.age-29)*1.8;return out.sort((a,b)=>q(b.p)-q(a.p)).slice(0,40)}
// Proposta: quem sai, o que chega e se vale a pena.
const worth=o=>(o.cash+(o.give&&pl(o.give)?marketValue(pl(o.give)):0))/Math.max(1,marketValue(pl(o.p)));
function offer(o){const p=pl(o.p),g=o.give&&pl(o.give),r=worth(o),side=(k,c,t,b)=>`<div class="sd ${k}"><small>${crest(c,24)} ${t}</small>${b}</div>`,
  who=q=>`<button data-a="pl" data-id="${q.id}">${fc(q,56)}<b>${esc(q.n)}</b><span>${T.pos[q.pos]} <strong>${Math.round(q.s)}</strong></span></button>`,
  cash=`<span class="mn">${o.cash&&g?'+ ':''}${money(o.cash)}</span>`;
  return `<div class="deal"><div class="dh">${clubBtn(club(o.club),26)}<em class="${r>=1.05?'good':r>=.85?'':'bad'}">${r>=1.05?'Bom negócio':r>=.85?'Justo':'Pagam pouco'}</em></div>
  <div class="sds">${side('out',me,'Seu',who(p))}<span class="ar">${ic('swap',22)}</span>${side('in',club(o.club),g?'Deles':'Pagam',g?who(g)+(o.cash?cash:''):`<i>${ic('coin',40)}</i>${cash}`)}</div>
  <footer><button class="pri" data-a="acc" data-id="${o.id}">${ic(g?'swap':'check')} ${g?'Trocar':'Vender'}</button><button data-a="hag" data-id="${o.id}">Pedir mais</button><button data-a="rej" data-id="${o.id}" aria-label="Recusar">${ic('x')}</button></footer></div>`}
function market(){
  const m=ui.mk,op=window_(),of=(w.inbox||[]).filter(o=>pl(o.p)).sort((a,b)=>worth(b)-worth(a));
  return `${op?'':`<p class="al">${ic('clock',20)} Negocie hoje. Trocas valem em <b>${opensIn()}</b></p>`}${w.pre?.length?`<section><h2>Fechados</h2>${w.pre.map(d=>{const p=pl(d.p);return p?`<div class="pd ${d.in?'in':''}"><i>${ic(d.in?'down':'up',20)}</i>${row(p)}<small>${d.in?'Chega':'Sai'}${d.cash?' · '+money(d.cash):''}${d.give.length?' + '+d.give.map(i=>esc(pl(i)?.n||'')).join(', '):''}</small></div>`:''}).join('')}</section>`:''}
  ${of.length?`<section><h2>Propostas</h2>${of.slice(0,3).map(offer).join('')}${of.length>3?det('moreof',`Mais ${of.length-3}`,of.slice(3).map(offer).join(''),'swap'):''}</section>`:''}
  ${(()=>{const g=signings(w,me,3,w.skips||[]);return `<section><h2>Reforços</h2>${g.map(x=>`<div class="off">${row(x.p)}<div><button class="pri" data-a="quick" data-id="${x.p.id}" data-k="${x.k}">Contratar ${x.k?money(x.k):'grátis'}</button>${x.old?`<span class="tagup">${ic('up',18)} +${Math.round(x.gain)} no time</span>`:''}</div></div>`).join('')||`<p class="mut">${wageRoom(me)<=0?'Salários altos demais. Venda alguém.':'Junte mais dinheiro ou venda alguém.'}</p>`}</section>`})()}
  ${det('find','Procurar',`<div class="seg">${[['buy','Clubes'],['free','Sem clube'],['mine','Meus']].map(([k,n])=>`<button data-a="scope" data-k="${k}" aria-pressed="${m.scope===k}">${n}</button>`).join('')}</div>
  <div class="tac"><label>Posição<select data-c="mpos"><option value="">Todas</option>${POS.map(q=>`<option value="${q}" ${m.pos===q?'selected':''}>${T.posn[q]}</option>`).join('')}</select></label><label>Preço até<select data-c="mmax">${[['cash','Meu caixa'],['','Qualquer'],['1','$ 1 mi'],['2','$ 2 mi'],['4','$ 4 mi'],['8','$ 8 mi'],['20','$ 20 mi']].map(([v,n])=>`<option value="${v}" ${m.max===v?'selected':''}>${n}</option>`).join('')}</select></label><label>Idade até<select data-c="mage">${[['','Qualquer'],['20','20'],['23','23'],['27','27'],['30','30']].map(([v,n])=>`<option value="${v}" ${m.age===v?'selected':''}>${n}</option>`).join('')}</select></label></div>
  ${found().map(({p,k})=>`<button class="row" data-a="pl" data-id="${p.id}">${fc(p)}<span class="nm"><b>${esc(p.n)}</b><small>${T.pos[p.pos]} · ${p.age} ${stars(p)}</small></span><span class="pr">${k?money(k):'Grátis'}</span><span class="s">${Math.round(p.s)}</span></button>`).join('')||'<p class="mut">Ninguém encontrado</p>'}`,'search')}`;
}
// ---------- amigos ----------
let fr={c:null,o:null,err:'',busy:0};
const site=()=>isNative()||!/^https?:$/.test(location.protocol)?'https://rfcalderaro.github.io/cap/':location.origin+location.pathname,uid=()=>window.capCloud?.user?.uid,snap=()=>snapshot(w,me);
const frC=m=>{try{return{name:m.n,crest:JSON.parse(m.c)}}catch{return{name:m.n,crest:me.crest}}},frCrest=(m,s)=>{const c=frC(m).crest,ok=c&&SHAPES[c.shape]&&SYMBOLS[c.symbol]&&PATTERNS.includes(c.pattern)&&/^#[0-9a-f]{6}$/i.test(c.c1)&&/^#[0-9a-f]{6}$/i.test(c.c2);return crestSvg(ok?c:{shape:'round',pattern:'plain',symbol:'ball',c1:'#5b6066',c2:'#FFFFFF'},s)};
async function openLeague(c){if(!uid()||!c)return;fr={c,o:fr.c===c?fr.o:null,err:'',busy:1};try{const f=window.capCloud.fr;await f.push(c,snap()).catch(()=>{});const o=await f.open(c);if(fr.c!==c)return;fr.o=o;fr.busy=0;
    // campeão da semana anterior ganha esmeraldas uma vez
    const T=o&&frTable(o.prev,o.ms),k=c+(o?.wk-1);if(T?.length>1&&T[0].p>=7&&T[0].id===uid()&&!(w.frw||[]).includes(k)){w.frw=(w.frw||[]).concat(k).slice(-20);w.gems=(w.gems||0)+PRIZE_W;persist();sheet(`<div class="fin">${ic('cup',110)}<h2>Campeão da semana!</h2><p>${esc(o.name)} · +${PRIZE_W} ${ic('gem',20)}</p></div><div class="acts"><button class="pri" data-a="close">Continuar</button></div>`);party()}
  }catch(e){console.error(e);if(fr.c===c){fr.busy=0;fr.err=/permission/i.test(e.code+e.message)?'A liga ainda não foi liberada, ou você não participa dela.':'Sem conexão. Tente de novo.'}}if(tab==='friends'&&!live)render()}
function friends(){
  const L=w.fl||[],head='<h2>Amigos</h2>';
  if(!uid())return `${head}<section class="as"><div class="ah"><i class="bi">${ic('users',30)}</i><div><h2>Liga com amigos</h2><p>3 rodadas por dia</p></div></div><div class="ab"><button class="pri" data-a="login">${ic('user')} Entrar com Google</button></div></section>`;
  const forms=`<section class="two"><button data-a="frnew">${ic('plus')} Criar liga</button><button data-a="frjoin">${ic('search')} Tenho código</button></section>`;
  if(!L.length)return `${head}<div class="fin mut">${ic('users',80)}<p>Crie uma liga e chame os amigos</p></div>${forms}`;
  const c=L.includes(fr.c)?fr.c:L[0];if(fr.c!==c||(!fr.o&&!fr.busy&&!fr.err))setTimeout(()=>openLeague(c));const o=fr.c===c?fr.o:null;
  const tabs=L.length>1?`<div class="seg">${L.map(x=>`<button data-a="fropen" data-id="${x}" aria-pressed="${x===c}">${x}</button>`).join('')}</div>`:'';
  if(!o)return `${head}${tabs}<p class="mut">${fr.err||'Abrindo…'}</p>${fr.err?`<button class="wide" data-a="fropen" data-id="${c}">Tentar de novo</button>`:''}${forms}`;
  const by=new Map(o.ms.map(m=>[m.id,m])),T=frTable(o.res,o.ms),n=nextRound(Date.now()),last=Math.max(-1,...Object.keys(o.res).map(Number)),g=i=>{const m=by.get(i);return m?`<span class="cl">${frCrest(m,24)}<span>${esc(m.n)}</span></span>`:'<span class="mut">Saiu</span>'};
  return `<h2>${esc(o.name)}</h2>${tabs}<button class="big" data-a="frinv" data-id="${c}">${ic('share')} Chamar amigos</button><p class="ctr mut">Código <b class="code">${c}</b></p>
  <p class="al">${ic('clock',20)} Próxima rodada em <b>${dur(n.at-Date.now())}</b></p>${o.ms.length<2?'<p class="ctr mut">Falta 1 amigo para começar</p>':''}
  <section><table class="tb"><thead><tr><th></th><th class="l">Semana</th><th>J</th><th>V</th><th>SG</th><th>P</th></tr></thead><tbody>${T.map((x,i)=>{const m=by.get(x.id);return `<tr class="${x.id===uid()?'mine':''}"><td class="${i?'':'up'}">${i+1}</td><td class="l"><button class="cl" data-a="frteam" data-id="${esc(x.id)}">${frCrest(m,24)}<span>${esc(m.n)}</span>${who({human:1})}</button></td><td>${x.p}</td><td>${x.w}</td><td>${x.gf-x.ga}</td><td><b>${x.pts}</b></td></tr>`}).join('')}</tbody></table><p class="mut">Campeão da semana: +${PRIZE_W} ${ic('gem',16)}</p></section>
  ${last>=0?`<section><h2>Última rodada</h2>${o.res[last].map(x=>`<div class="ti ${x.h===uid()||x.a===uid()?'mine':''}">${g(x.h)}<b>${+x.x} x ${+x.y}</b>${g(x.a)}</div>`).join('')}</section>`:''}
  ${det('frk','Ranking geral',[...o.ms].sort((a,b)=>a.d-b.d||b.s-a.s).map((m,i)=>`<div class="row"><b>${i+1}</b>${frCrest(m,30)}<span class="nm"><b>${esc(m.n)}</b><small>${+m.d+1}ª divisão · ${ic('cup',15)} ${+m.t}</small></span><span class="s">${Math.round(+m.s)}</span></div>`).join(''),'hist')}${chBtn('f','Chat dos Amigos')}${forms}<button class="wide" data-a="frout" data-id="${c}">${ic('out')} Sair da liga</button>`;
}
// ---------- chat ----------
let ch={r:'g',ms:null,err:'',d:'',n:0,mod:false},chT=0,chAt=0;
const rooms=()=>[['g','Global','world'],[me.cc,'Liga','ball'],['cup','Copa','cup'],['f','Amigos','users']],frRoom=()=>{const L=w.fl||[];return L.length?friend(L.includes(fr.c)?fr.c:L[0]):null},
  seen=m=>!(w.bl||[]).some(b=>b.u===m.u)&&!m.hid&&(ch.mod||(m.r||[]).length<HIDE),
  hm=m=>{const d=m.at?.toDate?.();return d?d.toLocaleString(LOC,{...(Date.now()-d<72e6?{}:{day:'2-digit',month:'2-digit'}),hour:'2-digit',minute:'2-digit'}):''},
  chList=()=>{const l=ch.ms.filter(seen);return l.length?l.map(m=>{const my=m.u===uid();return `<button class="cmsg ${my?'my':''}" data-a="chm" data-id="${esc(m.id)}">${my?'':frCrest(m,34)}<span>${my?'':`<b data-raw>${esc(clean(m.n))}</b>`}<q data-raw>${esc(clean(m.t))}</q><small>${hm(m)}${ch.mod&&m.r?.length?` ${ic('flag',14)} ${m.r.length}`:''}</small></span></button>`}).join(''):`<div class="fin mut">${ic('chat',70)}<p>Mande a primeira mensagem</p></div>`};
function chat(){
  const head=`<div class="seg vi">${rooms().map(([k,n,i])=>`<button data-a="chr" data-k="${k}" aria-pressed="${ch.r===k||k==='f'&&ch.r.startsWith('f_')}">${ic(i)}<span>${n}</span></button>`).join('')}</div>`;
  if(!uid())return `${head}<div class="fin mut">${ic('chat',80)}<p>Entre com Google para conversar</p></div><button class="big" data-a="login">${ic('user')} Entrar com Google</button>`;
  if(ch.r==='f')return `${head}<div class="fin mut">${ic('users',80)}<p>Crie uma liga e chame os amigos</p></div><button class="big" data-a="tab" data-k="friends">${ic('users')} Amigos</button>`;
  if(!ch.ms&&!ch.err)setTimeout(chOpen);
  return `${head}<button class="lk" data-a="chrul">${ic('shield',18)} Regras e bloqueados</button><div id="chl" aria-live="polite">${ch.err?`<p class="al">${ch.err}</p><button class="wide" data-a="chr" data-k="${ch.r}">Tentar de novo</button>`:ch.ms?chList():'<p class="mut">Abrindo…</p>'}</div><form class="cbar" id="cf"><input id="ci" maxlength="${MAXT}" autocomplete="off" enterkeyhint="send" placeholder="Mensagem" aria-label="Mensagem" value="${esc(ch.d)}"><button class="pri" aria-label="Enviar">${ic('send')}</button></form>`}
const chEnd=()=>scrollTo(0,document.body.scrollHeight),chDraw=()=>{const e=$('#chl');if(!e||tab!=='chat'||!ch.ms)return;const low=innerHeight+scrollY>document.body.scrollHeight-160;e.innerHTML=chList();if(low)chEnd()},
  chErr=e=>/permission/i.test(e.code+e.message)?'O chat ainda não foi liberado para esta conta.':'Sem conexão. Tente de novo.';
async function chOpen(){const r=ch.r;if(ch.busy===r||!uid())return;ch.busy=r;try{const m=await window.capCloud.chat.open(r);if(ch.r===r){ch.ms=m;ch.err='';ch.n=0}window.capCloud.chat.mod().then(x=>{if(x!==ch.mod){ch.mod=x;chDraw()}}).catch(()=>{})}catch(e){console.error(e);if(ch.r===r)ch.err=chErr(e)}ch.busy='';if(tab==='chat'&&!live){render();chEnd();chNext()}}
// Busca só o que é novo, cada vez mais devagar se ninguém fala, e para quando a tela sai da frente.
function chNext(){clearTimeout(chT);chT=setTimeout(chPoll,ch.n<12?5e3:ch.n<40?12e3:3e4)}
async function chPoll(){if(tab!=='chat'||live||document.hidden||!ch.ms||!uid())return;const r=ch.r;try{const n=await window.capCloud.chat.more(r,ch.ms.at(-1)?.at);if(ch.r!==r||!ch.ms)return;const add=n.filter(x=>!ch.ms.some(y=>y.id===x.id));if(add.length){ch.ms=ch.ms.concat(add).slice(-150);ch.n=0;chDraw()}else ch.n++}catch(e){console.error(e);ch.n+=10}chNext()}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&tab==='chat'){ch.n=0;chPoll()}});
async function chSend(){const t=clean(ch.d);if(!t)return;if(!w.chok)return A.chrul({first:1});if(Date.now()-chAt<GAP)return toast('Espere um pouquinho');chAt=Date.now();const d=ch.d;ch.d='';$('#ci').value='';try{await window.capCloud.chat.send(ch.r,{n:clean(me.name)||'Time',c:JSON.stringify(me.crest),t});ch.n=0;await chPoll();chEnd()}catch(e){console.error(e);ch.d=d;if($('#ci'))$('#ci').value=d;toast(/permission/i.test(e.code+e.message)?'Mensagem não enviada. Espere um pouco.':'Sem conexão. Tente de novo.')}}
document.addEventListener('submit',e=>{if(e.target.id==='cf'){e.preventDefault();chSend()}});
document.addEventListener('input',e=>{if(e.target.id==='ci')ch.d=e.target.value});
const chBtn=(k,n)=>`<button class="wide" data-a="chgo" data-k="${k}">${ic('chat')} ${n}</button>`;
export function signedIn(){if(nw&&$('.wel'))viewNew();const c=cleanCode(new URLSearchParams(location.search).get('liga'));if(tab==='friends'&&!live)render();if(w&&c.length===6&&!(w.fl||[]).includes(c)&&!dlg.open)A.frjoin({},c)}
// Notícias dos amigos: jogos das ligas e o que mudou em cada time desde a última visita.
const frAll={};let frAt=0,frBusy=0;
function watch(o){const S=w.fseen??={},F=w.fnews??=[];for(const m of o.ms){if(m.id===uid())continue;const q=S[m.id],v=[+m.d,+m.t,Math.round(+m.s)],add=t=>F.push({id:m.id,n:m.n,c:m.c,t,at:+m.at||Date.now()});
    if(!q)add('entrou na liga');else{if(v[0]<q[0])add(`subiu para a ${v[0]+1}ª divisão`);if(v[0]>q[0])add(`caiu para a ${v[0]+1}ª divisão`);if(v[1]>q[1])add('ganhou um título!');if(v[2]>=q[2]+2)add(`ficou mais forte: ${v[2]}`);else if(q)v[2]=q[2]>v[2]?v[2]:q[2]}S[m.id]=v}
  w.fnews=F.slice(-40)}
async function feedLoad(){if(frBusy||Date.now()-frAt<6e5)return;frBusy=1;frAt=Date.now();try{for(const c of w.fl||[]){const o=await window.capCloud.fr.open(c);if(o){frAll[c]=o;watch(o)}}persist()}catch(e){console.error(e)}frBusy=0;if(tab==='world'&&!live&&!dlg.open)render()}
function feed(){
  if(!uid()||!w.fl?.length)return `<div class="fin mut">${ic('users',80)}<p>${uid()?'Crie uma liga e chame os amigos':'Entre com Google para ver os amigos'}</p></div><button class="wide pri" data-a="tab" data-k="friends">${ic('users')} Amigos</button>`;
  setTimeout(feedLoad);const ev=(w.fnews||[]).map(x=>({at:x.at,h:`<span class="cl">${frCrest(x,26)}<span><b>${esc(x.n)}</b> ${x.t}</span></span>`}));
  for(const c in frAll){const o=frAll[c];if(!w.fl.includes(c))continue;const by=new Map(o.ms.map(m=>[m.id,m]));for(const[q,R]of[[o.wk-1,o.prev],[o.wk,o.res]])for(const r in R)for(const g of R[r]){const H=by.get(g.h),A=by.get(g.a);if(H&&A)ev.push({at:roundTime(q,+r),h:`<span class="cl">${frCrest(H,26)}<span>${esc(H.n)}</span></span> <b>${+g.x} x ${+g.y}</b> <span class="cl">${frCrest(A,26)}<span>${esc(A.n)}</span></span>`})}}
  const hoje=new Date().toDateString(),wh=t=>{const d=new Date(t);return d.toDateString()===hoje?`${d.getHours()}h`:`${d.getDate()}/${d.getMonth()+1}`};
  return ev.length?`<ul class="nw fd">${ev.sort((a,b)=>b.at-a.at).slice(0,40).map(x=>`<li><div>${x.h}</div><small class="mut">${wh(x.at)}</small></li>`).join('')}</ul>`:`<p class="mut">${frBusy||!frAt?'Abrindo…':'Ainda sem notícias dos amigos.'}</p>`;
}
const toCol=()=>{const b=$('.br');if(b)b.scrollLeft=+b.dataset.col-20};
// Chave da copa, desenhada com linhas. Duas vistas: o caminho do seu time até as quartas e a fase final.
function keys(c){
  const root=tree(c),my=find(root,3,me.id),v=ui.kv||(my&&c.r<3&&inCup(w,me.id)?'mine':'end'),N0=v==='mine'&&my?my:root,min=v==='mine'&&my?c.f||0:2,{nodes,rows,cols}=layout(N0,min),CW=150,BW=128,RH=78,BH=62,H=rows*RH,X=n=>(n.r-min)*CW,Y=n=>n.y*RH+RH/2;
  const team=(n,i)=>{const id=n.t[i],o=id&&club(id),win=n.g&&(n.g[i]>n.g[1-i]||n.g[i]===n.g[1-i]&&n.pen?.[i]>n.pen?.[1-i]);return o?`<span class="${id===me.id?'me':''}${n.g&&!win?' lost':''}">${crest(o,22)}<i>${esc(o.name)}</i>${n.g?`<b>${n.g[i]}${n.pen?`<sup>${n.pen[i]}</sup>`:''}</b>`:''}</span>`:'<span class="tbd"><u></u><i></i></span>'};
  const L=nodes.flatMap(n=>n.p.map(q=>`M${X(q)+BW} ${Y(q)}h${(CW-BW)/2}V${Y(n)}H${X(n)}`)).join(''),W=cols*CW+(v==='mine'&&my?0:96);
  return `${my?`<div class="seg two2">${[['mine','Meu caminho'],['end','Fase final']].map(([k,n])=>`<button data-a="kv" data-k="${k}" aria-pressed="${v===k}">${n}</button>`).join('')}</div>`:''}<div class="br" data-col="${Math.max(0,Math.min(cols-1,c.r-min))*CW}"><div style="width:${W}px"><div class="bh">${Array.from({length:cols},(_,i)=>`<b class="${i+min===c.r&&!c.champ?'now':''}" style="width:${BW}px;left:${i*CW}px">${ph(c,i+min)}</b>`).join('')}</div><div class="bb" style="height:${H}px"><svg width="${W}" height="${H}" aria-hidden="true"><path d="${L}${min?`M${X(root)+BW} ${Y(root)}h26`:''}"/></svg>${nodes.map(n=>`<div class="bx${n.t.includes(me.id)?' mine':''}" style="left:${X(n)}px;top:${Y(n)-BH/2}px;width:${BW}px;height:${BH}px">${team(n,0)}${team(n,1)}</div>`).join('')}${min?`<div class="bw" style="left:${X(root)+BW+22}px;top:${Y(root)-34}px">${c.champ?crest(club(c.champ),60):ic('cup',60)}</div>`:''}</div></div></div>`;
}
// ---------- mundo ----------
function world(){
  const L=w.leagues,D=L[ui.cc].length;ui.div=Math.min(ui.div,D-1);const key=ui.cc+ui.div,ps=L[ui.cc][ui.div].flatMap(i=>club(i).squad).filter(p=>p.go).sort((a,b)=>b.go-a.go).slice(0,10);
  const c=w.cup?.s===w.season?w.cup:null;
  const body={cup:()=>!c?'<p class="mut">A copa começa na próxima temporada.</p>':`<section>${c.champ?`<div class="fin">${ic('cup',54)}${crest(club(c.champ),90)}<h2>${esc(club(c.champ).name)}</h2></div>`:`<h2>${ph(c,c.r)}</h2><p class="mut">${ic('clock',18)} ${dur((cupWait(w)-1)*SLOT+Math.max(6e4,w.next-Date.now()))} · vitória vale ${money(PRIZE[c.r])}</p>`}${keys(c)}</section>${chBtn('cup','Chat da Copa')}`,
    table:()=>`${chBtn(me.cc,'Chat da Liga')}<div class="g2"><section>${table(key)}</section><section><h2>Artilharia</h2>${ps.map(p=>`<button class="row" data-a="pl" data-id="${p.id}">${fc(p)}<span class="nm"><b>${esc(p.n)}</b><small>${esc(club(p.club).name)}</small></span><span class="s">${p.go}</span></button>`).join('')||'<p class="mut">Ninguém marcou ainda.</p>'}</section></div>`,
    news:()=>`<div class="seg two2">${[['all','Todos','world'],['fr','Amigos','users']].map(([k,n,i])=>`<button data-a="nwv" data-k="${k}" aria-pressed="${(ui.nv||'all')===k}">${ic(i)} ${n}</button>`).join('')}</div><section>${ui.nv==='fr'?feed():newsList(60,true)}</section>`,
    hist:()=>{const a=w.awards.filter(x=>x.cc===ui.cc&&x.d===ui.div).slice(-20).reverse();const ch=s=>w.clubs.find(c=>c.titles.some(t=>t.s===s&&t.d===ui.div)&&c.cc===ui.cc);return `<section>${a.length?`<div class="scroll"><table class="tb hs"><thead><tr><th>T</th><th class="l">Campeão</th><th class="l">Artilheiro</th><th class="l">Melhor jogador</th></tr></thead><tbody>${a.map(x=>`<tr><td>${x.s}</td><td class="l">${ch(x.s)?clubBtn(ch(x.s),20):''}</td><td class="l">${esc(x.scorer[0])} (${x.scorer[1]})</td><td class="l">${esc(x.mvp[0])}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mut">O histórico começa no fim da primeira temporada.</p>'}</section>`}}[ui.wv]();
  return `<div class="seg vi">${[['table','Ligas','world'],['cup','Copa','cup'],['news','Notícias','news'],['hist','Campeões','hist']].map(([k,n,i])=>`<button data-a="wv" data-k="${k}" aria-pressed="${ui.wv===k}">${ic(i)}<span>${n}</span></button>`).join('')}</div>${ui.wv==='news'||ui.wv==='cup'?'':`<div class="tac"><label><select data-c="cc" aria-label="País">${Object.keys(L).map(c=>`<option value="${c}" ${c===ui.cc?'selected':''}>${COUNTRIES[c].name.pt}</option>`).join('')}</select></label><label><select data-c="div" aria-label="Divisão">${L[ui.cc].map((_,i)=>`<option value="${i}" ${i===ui.div?'selected':''}>${i+1}ª divisão</option>`).join('')}</select></label></div>`}${body}`;
}
// ---------- gráfico simples ----------
function spark(v,{inv=false,lo=Math.min(...v),hi=Math.max(...v),fmt=x=>f1(x),label=''}={}){
  if(v.length<2)return '';if(hi-lo<1){hi+=.5;lo-=.5}
  const W=320,H=110,X=i=>34+i*(W-44)/(v.length-1),Y=y=>inv?12+(y-lo)/(hi-lo)*(H-24):H-12-(y-lo)/(hi-lo)*(H-24);
  return `<svg class="sp" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}: de ${fmt(v[0])} para ${fmt(v.at(-1))}"><path class="gr" d="M34 12H${W}M34 ${H-12}H${W}"/><text x="0" y="16">${fmt(inv?lo:hi)}</text><text x="0" y="${H-8}">${fmt(inv?hi:lo)}</text><polyline points="${v.map((y,i)=>X(i)+','+Y(y)).join(' ')}"/><circle cx="${X(v.length-1)}" cy="${Y(v.at(-1))}" r="4"/></svg>`;
}
// ---------- fichas ----------
const quickPrice=p=>p.club?Math.ceil(askPrice(w,club(p.club),p)*1.08/1e4)*1e4:0;
function playerSheet(p){
  const mine=p.club===me.id&&!p.loan,c=p.club?club(p.club):null,val=marketValue(p),known=mine||p.sc,op=window_();
  let act='';
  if(p.pre)act=`<p class="al">${ic('check',20)} Negócio fechado. ${p.club===me.id?'Sai':'Muda de clube'} em ${opensIn()}</p>`;
  else if(mine)act=`${p.ct<=w.season+1?`<button class="pri" data-a="renew" data-id="${p.id}">Renovar 3 anos: ${money(Math.max(p.wage,wageDemand(me,p)))}</button>`:''}<button data-a="list" data-id="${p.id}">${p.listed?'Tirar da venda':'Pôr à venda'}</button>${op&&p.age<24?`<button data-a="loan" data-id="${p.id}">Emprestar</button>`:''}<button data-a="fire" data-id="${p.id}">Dispensar (${money(p.wage*.5)})</button>`;
  else if(!p.loan&&willing(me,p)&&!(op&&p.moved===w.season))act=c?`${quickPrice(p)<=me.cash?`<button class="pri" data-a="quick" data-id="${p.id}" data-k="${quickPrice(p)}">Contratar ${money(quickPrice(p))}</button>`:`<p class="mut">Custa ${money(quickPrice(p))}. Você tem ${money(me.cash)}.</p>`}<button data-a="bid" data-id="${p.id}">Negociar ou trocar</button>`:`<button class="pri" data-a="sign" data-id="${p.id}">Contratar grátis</button>`;
  else act=`<p class="mut">${p.loan?'Está emprestado.':p.moved===w.season?T.why.moved:T.why.player}</p>`;
  if(!known)act+=`<button data-a="scout" data-id="${p.id}" ${w.gems<2?'disabled':''}>${ic('eye',20)} Olheiro ${ic('gem',16)} 2</button>`;
  const evo=mine&&p.h?.length?spark(p.h.concat(p.s),{label:'Força'}):'';
  sheet(`<div class="ch">${fc(p,92)}<div><h2>${esc(p.n)}</h2><p class="mut">${T.posn[p.pos]} · ${p.age} anos</p>${c?clubBtn(c,24):'<p>Sem clube</p>'}</div></div><div class="big3"><div><b>${f1(p.s)}</b><small>Força</small></div><div><b>${known?Math.round(p.pot):stars(p)}</b><small>Potencial</small></div><div><b>${money(val)}</b><small>Valor</small></div></div>${statList(p,mine&&p===captain(me)?stats(p).map(v=>Math.round(v*CAP)-Math.round(v)):null)}
  <div class="em"><span>${ic('energy')} ${bar(p.en)}<small>Energia</small></span><span>${ic('heart')} ${bar(p.mo)}<small>Moral</small></span></div>${p.tr.length?`<p class="tg">${p.tr.map(t=>`<span>${T.trait[t]}</span>`).join('')}</p>`:''}<div class="acts">${act}</div>
  ${det('pmore','Mais',`${evo}<dl><dt>Jogos</dt><dd>${p.ap}</dd><dt>Gols</dt><dd>${p.go}</dd><dt>Assistências</dt><dd>${p.as}</dd><dt>Carreira</dt><dd>${p.tot[0]+p.ap} jogos, ${p.tot[1]+p.go} gols</dd><dt>País</dt><dd>${COUNTRIES[p.c].name.pt}</dd>${c?`<dt>Salário</dt><dd>${money(p.wage)}</dd><dt>Contrato</dt><dd>temporada ${p.ct}</dd>`:''}</dl>`,'doc')}`);
}
let bid;
function bidSheet(){
  const p=pl(bid.id),c=club(p.club),mine=me.squad.filter(q=>!q.loan&&!q.pre&&!(window_()&&q.moved===w.season)).sort((a,b)=>b.s-a.s),tot=bid.cash;
  sheet(`<h2>Proposta por ${esc(p.n)}</h2><p class="mut">${esc(c.name)} pede cerca de ${money(askPrice(w,c,p)*1.06)}. Salário: ${money(wageDemand(me,p))} por temporada.</p>
  <label>Dinheiro<output id="bc">${money(tot)}</output><input type="range" id="cash" min="0" max="${Math.max(0,Math.floor(me.cash/1e4)*1e4)}" step="10000" value="${tot}"></label>
  <h3>Incluir na troca (até 2)</h3><div class="gv">${mine.map(q=>`<button data-a="give" data-id="${q.id}" aria-pressed="${bid.give.includes(q.id)}"><b>${esc(q.n)}</b><small>${T.pos[q.pos]} ${Math.round(q.s)}, ${money(marketValue(q))}</small></button>`).join('')}</div>
  ${bid.msg?`<p class="al" role="status">${bid.msg}</p>`:''}<div class="acts">${bid.ctr?`<button class="pri" data-a="ctr">Aceitar contraproposta: ${money(bid.ctr)}</button>`:''}<button class="${bid.ctr?'':'pri'}" data-a="send">Enviar proposta</button></div>`);
}
function clubSheet(c){
  const h=c.hist,r=Object.entries(c.rivals).sort((a,b)=>b[1]-a[1]).slice(0,3),t=c.titles,op=[...c.squad].sort((a,b)=>b.s-a.s);
  sheet(`<div class="ch">${crest(c,64)}<div><h2>${esc(c.name)}</h2><p class="who">${who(c,18)} <span>${c.human?'Jogador':'Computador'}</span></p><p class="mut">${esc(c.city)}, ${COUNTRIES[c.cc].name.pt}, ${c.div+1}ª divisão</p></div></div><div class="big3"><div><b>${f1(c.str)}</b><small>Força</small></div><div><b>${money(c.cash)}</b><small>Caixa</small></div><div><b>${t.length}</b><small>Títulos</small></div></div>
  ${c.coach?`<p>Técnico: <b>${esc(c.coach.n)}</b>, ${T.pers[c.coach.pers].toLowerCase()}, desde a temporada ${c.coach.since}.</p>`:''}
  ${h.length?`<h3>Força</h3>${spark(h.map(x=>x.str).concat(c.str),{label:'Força'})}`:''}${h.length>1?`<h3>Posição no país</h3>${spark(h.map(x=>x.d*N+x.pos),{inv:true,lo:1,hi:w.leagues[c.cc].length*N,fmt:x=>Math.round(x)+'º',label:'Posição'})}`:''}
  ${t.length?`<h3>Troféus</h3><p>${t.slice(-12).map(x=>`${x.d<0?'Copa Cap!':x.d+1+'ª divisão'} (${x.s})`).join(', ')}</p>`:''}${r.length?`<h3>Maiores rivais</h3><p class="rv">${r.map(([i])=>clubBtn(club(i),22)).join('')}</p>`:''}
  ${c.deals.length?`<h3>Transferências</h3><ul class="nw">${c.deals.slice(-6).reverse().map(d=>`<li>${d.to===c.id?'Chegou':'Saiu'} ${esc(d.p)} (${Math.round(d.f)}) ${d.kind==='swap'?'em troca':''} ${d.fee?money(d.fee):d.kind==='free'?'de graça':''}</li>`).join('')}</ul>`:''}
  <h3>Elenco</h3>${op.map(p=>row(p)).join('')}<div class="acts"><button data-a="edit" data-id="${c.id}">Editar nome e cores</button></div>`);
}
let kt;const kitSheet=()=>{const cs=k=>`<div class="pick cs" role="group">${HEX.map(v=>`<button data-a="kc" data-k="${k}" data-v="${v}" aria-label="Cor ${v}" aria-pressed="${kt[k]===v}" style="--c:${v}"></button>`).join('')}</div>`;sheet(`<h2>Uniforme</h2><div class="prev">${shirt(kt,130)}</div><div class="pick" role="group">${KITS.map(t=>`<button data-a="kc" data-k="t" data-v="${t}" aria-label="${{plain:'Liso',stripes:'Listras',hoops:'Faixas',half:'Metade',sash:'Diagonal'}[t]}" aria-pressed="${kt.t===t}">${shirt({...kt,t},50)}</button>`).join('')}</div><h3>Cor 1</h3>${cs('c1')}<h3>Cor 2</h3>${cs('c2')}<div class="acts"><button class="pri" data-a="ksave">${ic('check')} Usar</button></div>`)};
// Confete por cima da janela aberta.
function confetti(cs){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=document.createElement('canvas');c.className='conf';dlg.append(c);const W=c.width=innerWidth,H=c.height=innerHeight,g=c.getContext('2d'),a=Array.from({length:160},()=>({x:Math.random()*W,y:-Math.random()*H,v:150+Math.random()*200,d:(Math.random()-.5)*80,p:Math.random()*6,c:rnd(cs)}));let t0=0,n=0;const f=t=>{const dt=Math.min(.05,(t-t0)/1e3);t0=t;n+=dt;if(n>6||!c.isConnected||!dlg.open)return c.remove();g.clearRect(0,0,W,H);for(const o of a){o.y+=o.v*dt;o.x+=o.d*dt;g.fillStyle=o.c;g.fillRect(o.x,o.y,8,12*Math.abs(Math.sin(o.p+n*6))+1)}requestAnimationFrame(f)};requestAnimationFrame(t=>{t0=t;f(t)})}
const party=()=>{const k=kitOf(me);confetti([k.c1,k.c2,'#2fc26f','#ffffff','#f4b400']);sfx.title();buzz([100,60,100,60,300])};
const WK={stad:['seat','Lugares','Mais torcida'],conf:['sofa','Conforto','Enche mais'],shop:['bag','Loja','Mais dinheiro'],turf:['grass','Gramado','Lesão sara antes'],train:['train','Treino','Cresce mais'],acad:['user','Base','Jovens melhores']};
const wkMax=k=>k==='train'||k==='acad'?10:WMAX,wkCost=k=>k==='stad'?stadCost(1000,me.stad):k==='train'||k==='acad'?upgradeCost(me[k]):Math.round(workCost(me,k)/1e4)*1e4;
function works(hot){const y=dlg.open&&hot?dlg.scrollTop:0;
  const t=([k,[i,n,d]])=>{const s=k==='stad',v=me[k]||0,mx=!s&&v>=wkMax(k),c=wkCost(k);return `<div class="wk"><div>${ic(i,28)}<b>${n}</b></div>${s?`<strong>${v.toLocaleString(LOC)}</strong>`:`<span class="lv" role="img" aria-label="Nível ${v} de ${wkMax(k)}">${Array.from({length:wkMax(k)},(_,j)=>`<i${j<v?' class="on"':''}></i>`).join('')}</span>`}<small>${s?'+1.000 lugares':d}</small><button data-a="upg" data-k="${k}" ${mx||me.cash<c?'disabled':'class="pri"'}>${mx?'Máximo':money(c)}</button></div>`};
  sheet(`<h2>Estádio</h2>${stadium(me,kitOf(me),{id:'w',hot})}<p class="wi">${ic('users')} <b>${Math.round(attendance(me)).toLocaleString(LOC)}</b> por jogo <span>${ic('coin')} <b>${money(me.cash)}</b></span></p><div class="wks">${Object.entries(WK).map(t).join('')}</div><p class="mut">Manutenção: ${money(fixed(me))} por temporada</p>`);if(y)dlg.scrollTop=y}
let ed;const editSheet=()=>sheet(`<h2>Editar clube</h2><p class="mut">Muda só neste aparelho.</p><div class="prev">${crestSvg(ed.crest,96)}</div><label>Nome<input id="en" maxlength="24" value="${esc(ed.name)}"></label>${crestEditor(ed.crest)}<div class="acts"><button class="pri" data-a="edsave">Salvar</button></div>`);
// ---------- formação ----------
const mini=(f,s=40)=>{const r=f.split('-').map(Number),y=i=>28-i*10;return `<svg class="mi" viewBox="0 0 40 40" width="${s}" height="${s}" aria-hidden="true"><rect width="40" height="40" rx="8" fill="#1f6b3f"/><circle cx="20" cy="36" r="2.4" fill="#fff"/>${r.map((n,i)=>Array.from({length:n},(_,k)=>`<circle cx="${20+(k-(n-1)/2)*(n>4?7:8.4)}" cy="${y(i)}" r="2.6" fill="#fff"/>`).join('')).join('')}</svg>`};
function formSheet(){
  const g=myGame(),o=g?.f&&rivalOf(w,me,g),of=o&&formOf(w,me,g,o),sc=o&&scouted(w),ch=sc?chances(w,me,g):[],best=ch[0]?.form;
  sheet(`<h2>Formação</h2>${o?`<div class="rv2">${crest(o,44)}<span><small>Próximo rival</small><b>${esc(o.name)}</b></span>${mini(of,48)}<b>${of}</b></div>${sc?'':`<button class="wide" data-a="fscout" ${w.gems<1?'disabled':''}>${ic('eye')} Ver a melhor ${ic('gem',18)} 1</button>`}`:''}
  <div class="fl5">${Object.keys(FORMATIONS).map(f=>{const k=o&&past(w,f,of),c=ch.find(x=>x.form===f);return `<button data-a="setform" data-k="${f}" aria-pressed="${f===me.tactic.form}">${mini(f,48)}<b>${f}</b>${c?`<span class="${f===best?'pos':'mut'}">${f===best?ic('star',18)+' ':''}${Math.round(c.win*100)}%</span>`:k?`<span class="hp"><b>${k.pct}%</b><small>${k.w} de ${k.n}</small></span>`:o?'<span class="mut">–</span>':''}</button>`}).join('')}</div>
  <p class="mut">${sc?'Chance de vencer este jogo.':`Suas vitórias contra ${of||'o rival'}.`}</p><div class="acts"><button class="pri" data-a="close">Pronto</button></div>`);
}
// ---------- partida ----------
function startMatch(){
  const g=myGame(),f=g.f,H=club(f[0]),A=club(f[1]),L=c=>g.fr?friendlyLineup(w,c,me.friRes!==false):lineupFor(w,c);close();live={m:createMatch(w.rng,L(H),L(A)),i:f[0]===me.id?0:1,H,A,cup:g.cup,name:gname(g),sp:1,log:[],hold:0,paused:false,t:null};
  const m=live.m;m.s[live.i].ment=me.tactic.ment;document.body.className='live';
  app.innerHTML=`<div class="mt"><p class="ctr mut">${ic(derby(g)?'flame':g.cup?'cup':'ball',18)} ${live.name}</p><div class="sb" id="sb"><div>${crest(H,56)}<b>${esc(H.name)}</b><span class="fo" id="f0">${who(H,16)} ${live.m.s[0].form}</span></div><div class="sc"><strong id="sc"></strong><small id="mn"></small></div><div>${crest(A,56)}<b>${esc(A.name)}</b><span class="fo" id="f1">${who(A,16)} ${live.m.s[1].form}</span></div></div><div class="gls"><ul id="g0"></ul><ul id="g1"></ul></div>
  <div class="pw"><canvas id="pt" role="img" aria-label="Campo com a partida em andamento"></canvas><div id="big" aria-hidden="true"></div></div><div class="pg"><i id="pb"></i></div><p class="cap" id="cap" aria-live="polite">Bola rolando!</p><div class="ctl" id="ctl"></div></div>`;
  const k=kits(kitOf(H),kitOf(A),live.i);live.pt=createPitch($('#pt'),m,k);live.pt.onGoal=e=>{const us=e.i===live.i;drawMatch(1);const b=$('#big');if(b){b.textContent='GOL!';b.className='';void b.offsetWidth;b.className=us?'on us':'on'}sfx.goal(us);if(us){buzz([80,60,160]);live.pt.party([kitOf(me).c1,kitOf(me).c2,'#2fc26f','#ffffff'])}};
  sfx.whistle();drawMatch();loop();
}
const line=e=>{const n=e.p?.n&&esc(e.p.n),pk=a=>a[Math.floor(Math.random()*a.length)];if(e.t==='goal')return fill(pk(T.goal),{p:n});if(e.t==='sub')return fill(T.sub,{o:esc(e.out.n),p:esc(e.in.n)});const t=T[e.t];return fill(Array.isArray(t)?pk(t):t,{p:n})};
function loop(){clearTimeout(live.t);if(live.paused||live.m.done)return;const h=live.hold;live.hold=0;live.t=setTimeout(()=>{tick();loop()},850/live.sp+h)}
const auto=()=>[live.i!==0,live.i!==1];
function finish(){const m=live.m;if(live.cup)shootout(m,w.rng);live.pt.center();clearTimeout(live.t);sfx.whistle(3)}
function tick(quiet){const m=live.m,ev=step(m,auto()),ms=850/live.sp;for(const e of ev)live.log.unshift({...e,x:line(e)});if(quiet)return;const g=ev.some(e=>e.t==='goal');live.pt.tick(ev,ms);if(g)live.hold=1700;else if(ev.some(e=>e.t==='save'||e.t==='miss'))setTimeout(()=>sfx.save(),ms*.6);else if(m.min%2)sfx.kick();if(m.done){setTimeout(()=>{if(live?.m===m){finish();drawMatch(1)}},g?1500:300)}if(!g)drawMatch()}
// show: inclui o gol que acabou de sair (o placar espera a bola entrar)
function drawMatch(){
  const{m,i}=live,el=$('#sc');if(!el)return;const[h,a]=m.s,end=m.done&&(!live.cup||h.goals!==a.goals||m.pen),p=m.pen;
  el.innerHTML=`${h.goals} <i>x</i> ${a.goals}`;$('#mn').textContent=p?`Pênaltis ${p[0]} x ${p[1]}`:end?'Fim':m.min+"'";$('#pb').style.width=m.min/.9+'%';
  for(const k of[0,1])$('#g'+k).innerHTML=m.ev.filter(e=>e.t==='goal'&&e.i===k).map(e=>`<li>${ic('ball',15)} ${esc(e.p.n.split(' ').at(-1))} ${e.min}'</li>`).join('');
  const e=live.log[0];if(e&&!live.mv&&m.min-e.min<6){const c=$('#cap');c.innerHTML=e.x;c.className='cap '+e.t+(e.i===i?' us':'')}
  if(end&&!live.mv){const b=live.mv=mvp(m);if(b){const c=$('#cap');c.className='cap mv';c.innerHTML=`${fc(b.p,72)}<span><small>${ic('star',16)} Craque do jogo</small><b>${esc(b.p.n)}</b>${b.g||b.a?`<small>${[b.g?`${b.g} ${b.g>1?'gols':'gol'}`:'',b.a?`${b.a} ${b.a>1?'passes':'passe'}`:''].filter(Boolean).join(' · ')}</small>`:''}</span>`}}
  if(end){const e=edge(m.s[i].form,m.s[1-i].form);if(e)$('#f'+i).className='fo '+(e>0?'pos':'neg')}
  const key=end?'end':live.sp+''+muted();if(live.ck!==key){live.ck=key;$('#ctl').innerHTML=end?`<button data-a="share" aria-label="Compartilhar">${ic('share')}</button><button class="big" data-a="mend">Continuar</button>`:`<button data-a="msp" aria-label="Velocidade">${ic('ff')}<span>${live.sp}x</span></button><button data-a="mtac">${ic('swap')}<span>Trocar</span></button><button data-a="mskip">${ic('skip')}<span>Pular</span></button><button data-a="msnd" aria-label="Som">${ic(muted()?'mute':'sound')}<span>Som</span></button>`}
}
function tacSheet(){live.paused=true;clearTimeout(live.t);const s=live.m.s[live.i];
  sheet(`<h2>Seu time</h2><div class="seg">${T.ment.map((n,k)=>`<button data-a="mm" data-i="${k-1}" aria-pressed="${s.ment===k-1}">${n}</button>`).join('')}</div><h3>${live.out?'Quem entra?':'Quem sai?'} (${s.subs})</h3>
  ${live.out?s.bench.map(p=>`<button class="row" data-a="min" data-id="${p.id}">${fc(p)}<span class="nm"><b>${esc(p.n)}</b><small>${T.pos[p.pos]}</small></span>${bar(p.en)}<span class="s">${Math.round(p.s)}</span></button>`).join(''):s.xi.map(x=>`<button class="row" data-a="mout" data-id="${x.p.id}" ${s.subs?'':'disabled'}>${fc(x.p)}<span class="nm"><b>${esc(x.p.n)}</b><small>${T.pos[x.slot]}</small></span>${bar(x.p.en)}<span class="s">${Math.round(eff(x.p,x.slot))}</span></button>`).join('')}<div class="acts"><button class="pri" data-a="close">Voltar ao jogo</button></div>`)}
dlg.addEventListener('close',()=>{if(live&&!live.m.done){live.out=null;live.paused=false;drawMatch();loop()}});
function endMatch(){if(!live)return;const m=live.m;clearTimeout(live.t);live.pt.stop();hit(w,'watch');live=null;w.next=nextSlot(w.next);closeSeason.play(w,me,()=>m);if(w.last.res>0&&!w.last.fr){toast(`Vitória! +${w.last.derby?1+DERBY:1} esmeralda${w.last.derby?'s':''}`);sfx.coin()}persist();render();scrollTo(0,0);summaries()}
function summaries(){
  if(w.won){w.won=0;persist();sheet(`<div class="fin">${ic('cup',110)}<h2>Campeão da Copa Cap!</h2>${crest(me,90)}<p>+15 ${ic('gem',20)}</p></div><div class="acts"><button class="pri" data-a="sums">Continuar</button></div>`);party();return}
  const r=w.sum;if(!r)return close();w.sum=null;persist();ui.div=me.div;
  sheet(`<div class="fin">${r.pos===1?ic('cup',90):''}${crest(me,96)}<h2>${r.pos===1?'Campeão!':r.to<r.d?'Acesso conquistado!':r.to>r.d?'Rebaixado':`${r.pos}º lugar`}</h2><p>Próxima temporada: ${r.to+1}ª divisão</p></div><dl><dt>Campeão do país</dt><dd>${esc(club(r.champ).name)}</dd>${r.best?`<dt>Quem mais evoluiu</dt><dd>${esc(r.best[0])} (+${f1(r.best[1])})</dd>`:''}${r.gems?`<dt>Esmeraldas</dt><dd>+${r.gems}</dd>`:''}</dl>${w.came?.length?`<h3>Mercado</h3>${w.came.map(d=>`<p>${ic(d.ok?(d.in?'down':'up'):'x',20)} ${esc(d.n)} ${d.ok?(d.in?'chegou':'saiu'):(d.in?'não veio. Dinheiro devolvido':'não saiu')}</p>`).join('')}`:''}<h3>Novos da base</h3>${r.youth.map(pl).filter(Boolean).map(p=>row(p)).join('')}<div class="acts"><button class="pri" data-a="close">Continuar</button></div>`);if(r.pos===1||r.to<r.d)party();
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
  const sum=w.sum;if(r.n>1)sheet(`<h2>Bem-vindo de volta!</h2><p>${ic('ball',20)} ${r.n} jogos</p><div class="big3"><div><b>${r.w}</b><small>Vitórias</small></div><div><b>${r.d}</b><small>Empates</small></div><div><b>${r.l}</b><small>Derrotas</small></div></div><dl><dt>Caixa</dt><dd class="${r.cash<0?'neg':'pos'}">${r.cash<0?'':'+'}${money(r.cash)}</dd><dt>Liga</dt><dd>${w.week<=pre(w)+1?'Pré-temporada':sorted(w.tables[me.cc+me.div]).findIndex(x=>x.id===me.id)+1+'º na '+(me.div+1)+'ª divisão'}</dd>${r.seasons.map(x=>`<dt>Temporada ${x.s}</dt><dd>${x.pos}º na ${x.d+1}ª divisão</dd>`).join('')}</dl><div class="acts"><button class="pri" data-a="${sum||w.won?'sums':'close'}">Continuar</button></div>`);else summaries();
}
setInterval(()=>pulse().catch(console.error),1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)pulse().catch(console.error)});
// ---------- ações ----------
const A={
  tab:d=>{close();tab=d.k;render();scrollTo(0,0)},close,club:d=>clubSheet(club(d.id)),pl:d=>{const p=pl(+d.id);p?playerSheet(p):toast('Ele não está mais no jogo.')},
  ck:d=>{const k=ed?ed:nw;if(ed)ed.name=$('#en').value;k.crest={...k.crest,[d.k]:d.v};if(ed){const y=dlg.scrollTop;editSheet();dlg.scrollTop=y}else{const y=dlg.scrollTop;viewNew();A.ced();dlg.scrollTop=y}},
  ced:()=>sheet(`<h2>Montar escudo</h2><div class="prev cp">${crestSvg(nw.crest,96)}</div>${crestEditor(nw.crest)}<div class="acts"><button class="pri" data-a="close">Pronto</button></div>`),
  nogoogle:()=>{nw.g=1;viewNew()},bellon:async()=>{try{await setAlerts(true)}catch(e){console.error(e);await setAlerts(false).catch(()=>{})}nw.bell=0;return A.create()},belloff:async()=>{await setAlerts(false).catch(()=>{});nw.bell=0;return A.create()},
  nlang:()=>{nw.lang=1;viewNew()},setcc:d=>{nw.cc=d.k;viewNew();scrollTo(0,0)},setlang:async d=>{const same=d.k===lang;setLang(d.k);if(nw)nw.lang=0;if(same){if(w)close();else viewNew();return}if(w)await persist();location.reload()},
  lang:()=>sheet(`<h2>Idioma</h2><div class="fl">${LANGS.map(([k,n,cc])=>`<button data-a="setlang" data-k="${k}" aria-pressed="${k===lang}">${flag(cc)}<b>${n}</b></button>`).join('')}</div>`),
  create:async()=>{const n=nw.name.trim(),c=nw.city.trim();if(!n||!c){toast('Preencha o nome e a cidade.');$(n?'#ct':'#nm').focus();return}
    if(isNative()&&!alertsAsked()){nw.bell=1;viewNew();scrollTo(0,0);return}
    app.innerHTML='<p class="wait">Criando 196 clubes…</p>';await new Promise(r=>setTimeout(r,50));w=createWorld((Math.random()*2**32)>>>0,{human:{name:n,city:c,crest:nw.crest,size:2,cc:nw.cc}});me=w.clubs.find(c=>c.human);ui.cc=me.cc;ui.div=me.div;me.tactic={form:'4-4-2',ment:0,xi:null};me.focus=1;w.gems=10;w.next=Date.now()+9e4;startSeason(w);nw=null;persist();render();scrollTo(0,0);sheet(`<h2>Bem-vindo!</h2><ul class="how"><li>${ic('ball',34)}<span>Joga <b>sozinho</b> a cada 30 min</span></li><li>${ic('check',34)}<span>Toque no <b>botão verde</b></span></li><li>${ic('cup',34)}<span>Suba até a <b>1ª divisão</b></span></li></ul><div class="acts"><button class="pri" data-a="close">Vamos lá</button></div>`)},
  rnd:()=>{nw.crest=rndCrest();viewNew()},
  skip:d=>{w.skips=(w.skips||[]).concat(isNaN(d.id)?d.id:+d.id).slice(-60);persist();render()},
  day:()=>{const n=takeDaily(w);if(!n)return;persist();render();sfx.coin();toast(`+${n} ${n>1?'esmeraldas':'esmeralda'}`)},
  room:()=>{const r=w.rec,t=me.titles,top=r&&Object.entries(r.sc).sort((a,b)=>b[1]-a[1])[0],g=new Map;for(const x of t){const k=x.d<0?'Copa Cap!':x.d+1+'ª divisão';g.set(k,(g.get(k)||[]).concat(x.s))}
    sheet(`<h2>Troféus</h2>${g.size?`<div class="tro">${[...g].map(([k,v])=>`<div>${ic('cup',54)}<b>${k}</b><small>${v.length>1?v.length+'x · ':''}temp. ${v.join(', ')}</small></div>`).join('')}</div>`:`<div class="fin mut">${ic('cup',70)}<p>Sua primeira taça vem aí</p></div>`}${r?.n?`<h3>Recordes</h3><div class="big3"><div><b>${r.w}</b><small>Vitórias</small></div><div><b>${r.gf}</b><small>Gols</small></div><div><b>${r.max}</b><small>Jogos sem perder</small></div></div><dl>${r.best?`<dt>Maior vitória</dt><dd>${r.best[0]} x ${r.best[1]} ${esc(club(r.best[2]).name)}</dd>`:''}${top?`<dt>Artilheiro</dt><dd>${esc(top[0])} (${top[1]})</dd>`:''}</dl>`:''}<h3>Rival</h3>${clubBtn(club(rival(w,me)),30)}`)},
  caps:()=>{const on=captain(me);sheet(`<h2>Capitão</h2><div class="bn"><span>${ic('muscle')} +3% nele</span><span>${ic('heart')} moral do time</span></div>${[...me.squad].filter(p=>!p.loan||p.club===me.id).sort((a,b)=>b.s-a.s).map(p=>`<button class="row ${p===on?'on':''}" data-a="cap" data-id="${p.id}">${fc(p)}<span class="nm"><b>${esc(p.n)}${p===on?' <u class="cp">C</u>':''}</b><small>${T.pos[p.pos]} · ${p.age}${p.tr.includes('leader')?` · <b class="pos">Líder 2x ♥</b>`:''}</small></span><span class="s">${Math.round(p.s)}</span></button>`).join('')}`)},
  cap:d=>{me.cap=+d.id;persist();close();render();toast(pl(me.cap).n+' é o capitão!')},
  kit:()=>{kt={...kitOf(me)};kitSheet()},kc:d=>{kt[d.k]=d.v;const y=dlg.scrollTop;kitSheet();dlg.scrollTop=y},ksave:()=>{me.kit=kt;persist();close();render()},
  share:async()=>{const L=live?{h:live.H,a:live.A,g:live.m.s.map(x=>x.goals),pen:live.m.pen,sc:live.m.ev.filter(e=>e.t==='goal').map(e=>[e.min,e.p.n,e.i]),name:live.name}:{...w.last,h:club(w.last.h),a:club(w.last.a),name:w.last.cup?'Copa Cap!':w.last.fr?'Amistoso':`${me.div+1}ª divisão`};
    try{const r=await shareImage(await resultImage({...L,goals:[0,1].map(i=>L.sc.filter(x=>x[2]===i).map(x=>`${x[1].split(' ').at(-1)} ${x[0]}'`))}),`${L.h.name} ${L.g[0]} x ${L.g[1]} ${L.a.name}`);if(r==='down')toast('Imagem salva')}catch(e){console.error(e);toast('Não consegui criar a imagem.')}},
  inst:async()=>{if(window.capInst){window.capInst.prompt();window.capInst=null;return close()}sheet(`<h2>Cap! na tela inicial</h2><ul class="how"><li>${ic('share',34)}<span>Toque em <b>Compartilhar</b> no navegador</span></li><li>${ic('plus',34)}<span><b>Adicionar à Tela de Início</b></span></li><li>${ic('user',34)}<span>Abra e entre com <b>Google</b></span></li></ul><div class="acts"><button class="pri" data-a="close">Entendi</button></div>`)},
  bal:()=>{const xi=pickLineup(me.squad,me.tactic.form,me.tactic.xi).xi.map(x=>x.p),b=balance(xi.map(p=>p.s)),lo=[...xi].sort((p,q)=>p.s-q.s).slice(0,3);sheet(`<h2>Equilíbrio</h2><div class="big3"><div><b>${f1(b.mean)}</b><small>Média</small></div><div><b class="${b.loss>=1?'neg':''}">-${f1(b.loss)}</b><small>Desigual</small></div><div><b class="pos">${f1(b.eff)}</b><small>Joga como</small></div></div><p>Time parelho joga melhor.</p><h3>Treine estes</h3>${lo.map(p=>row(p)).join('')}<div class="acts"><button class="pri" data-a="tab" data-k="train">${ic('train')} Ir ao treino</button></div>`)},
  works:()=>works(),
  frnew:()=>{if((w.fl||[]).length>=MAXL)return toast(`No máximo ${MAXL} ligas`);sheet(`<h2>Criar liga</h2><label>Nome da liga<input id="fn" maxlength="24" value="${esc(tr('Liga do '+me.name.slice(0,16)))}"></label><div class="acts"><button class="pri" data-a="frnew2">Criar</button></div>`)},
  frnew2:async()=>{const n=$('#fn').value.trim();if(!n)return;close();toast('Criando…');try{const c=await window.capCloud.fr.create(n,snap());w.fl=(w.fl||[]).concat(c);persist();await openLeague(c);toast('Liga criada! Chame os amigos.')}catch(e){console.error(e);toast('Não consegui criar a liga.')}},
  frjoin:(d,c='')=>{if((w.fl||[]).length>=MAXL)return toast(`No máximo ${MAXL} ligas`);sheet(`<h2>Entrar na liga</h2><label>Código<input id="fj" maxlength="8" autocapitalize="characters" autocomplete="off" value="${esc(c)}"></label><div class="acts"><button class="pri" data-a="frjoin2">Entrar</button></div>`)},
  frjoin2:async()=>{const c=cleanCode($('#fj').value);if(c.length!==6)return toast('O código tem 6 letras ou números');if((w.fl||[]).includes(c)){close();return A.fropen({id:c})}toast('Entrando…');try{const r=await window.capCloud.fr.join(c,snap());if(r!=='ok')return toast(r==='nao'?'Código não encontrado':'Esta liga está cheia');w.fl=(w.fl||[]).concat(c);persist();close();tab='friends';render();openLeague(c)}catch(e){console.error(e);toast('Não consegui entrar na liga.')}},
  chgo:d=>{tab='chat';A.chr(d);scrollTo(0,0)},
  chr:d=>{const k=d.k==='f'?frRoom()||'f':d.k;ch={...ch,r:k,ms:null,err:'',n:0};render()},
  chrul:d=>{const B=w.bl||[];sheet(`<h2>Regras do chat</h2><ul class="al"><li>${ic('check',20)} Respeite todo mundo</li><li>${ic('x',20)} Sem ofensa, ódio ou conteúdo sexual</li><li>${ic('x',20)} Sem telefone, endereço ou links</li><li>${ic('flag',20)} Toque na mensagem para bloquear ou denunciar</li></ul>${B.length&&!d.first?`<h3>Bloqueados</h3>${B.map(b=>`<div class="row"><span class="nm"><b data-raw>${esc(clean(b.n))}</b></span><button data-a="chun" data-id="${esc(b.u)}">Desbloquear</button></div>`).join('')}`:''}<div class="acts"><button class="pri" data-a="${w.chok?'close':'chok'}">${w.chok?'Entendi':'Aceito as regras'}</button></div>`)},
  chok:()=>{w.chok=1;persist();close();if(clean(ch.d))chSend()},
  chm:d=>{const m=ch.ms?.find(x=>x.id===d.id);if(!m)return;const my=m.u===uid(),b=(a,i,n)=>`<button data-a="${a}" data-id="${esc(m.id)}">${ic(i)} ${n}</button>`;sheet(`<h2 data-raw>${esc(clean(m.n))}</h2><p data-raw>${esc(clean(m.t))}</p><div class="acts">${my?b('chdel','trash','Apagar mensagem'):b('chrep','flag','Denunciar')+b('chblk','x','Bloquear')+(ch.mod?b('chdel','trash','Apagar mensagem')+b('chban','x','Banir do chat'):'')}</div>`)},
  chblk:d=>{const m=ch.ms.find(x=>x.id===d.id);w.bl=(w.bl||[]).filter(b=>b.u!==m.u).concat({u:m.u,n:m.n}).slice(-200);persist();close();chDraw();toast('Bloqueado. Você não vê mais as mensagens dele.')},
  chun:d=>{w.bl=(w.bl||[]).filter(b=>b.u!==d.id);persist();close();chDraw();toast('Desbloqueado')},
  chrep:async d=>{const m=ch.ms.find(x=>x.id===d.id);close();try{if(!(m.r||[]).includes(uid())){await window.capCloud.chat.report(ch.r,m.id);m.r=(m.r||[]).concat(uid())}m.hid=1;chDraw();toast('Denúncia enviada. A mensagem sumiu para você.')}catch(e){console.error(e);toast('Não consegui enviar agora.')}},
  chdel:async d=>{close();try{await window.capCloud.chat.del(ch.r,d.id);ch.ms=ch.ms.filter(x=>x.id!==d.id);chDraw();toast('Mensagem apagada')}catch(e){console.error(e);toast('Não consegui apagar agora.')}},
  chban:async d=>{const m=ch.ms.find(x=>x.id===d.id);close();try{await window.capCloud.chat.ban(m.u);await window.capCloud.chat.del(ch.r,m.id);ch.ms=ch.ms.filter(x=>x.id!==m.id);chDraw();toast('Banido do chat')}catch(e){console.error(e);toast('Não consegui enviar agora.')}},
  fropen:d=>{fr={c:d.id,o:null,err:'',busy:1};render();openLeague(d.id)},
  frinv:d=>shareText(`Jogue comigo no Cap! Código da liga: ${d.id}`,site()+'?liga='+d.id),
  frout:d=>sheet(`<h2>Sair da liga?</h2><div class="acts"><button data-a="frout2" data-id="${d.id}">Sair</button><button class="pri" data-a="close">Ficar</button></div>`),
  frout2:async d=>{close();try{await window.capCloud.chat.wipe(friend(d.id)).catch(()=>{});await window.capCloud.fr.leave(d.id);w.fl=w.fl.filter(x=>x!==d.id);fr={};persist();watchFriends(w,true);render()}catch(e){console.error(e);toast('Não consegui sair agora.')}},
  frteam:d=>{const m=fr.o.ms.find(x=>x.id===d.id);let L;try{L=frLineup(m,0)}catch{return}const k={t:'plain',c1:'#5b6066',c2:'#ffffff'};sheet(`<div class="ch">${frCrest(m,64)}<div><h2>${esc(m.n)}</h2><p class="mut">${+m.d+1}ª divisão · força ${f1(+m.s)}</p></div></div>${L.xi.map(x=>`<div class="row">${face(x.p,40,k)}<span class="nm"><b>${esc(x.p.n)}</b><small>${T.pos[x.slot]||''}</small></span><span class="s">${Math.round(x.p.s)}</span></div>`).join('')}`)},
  alerts:async()=>{const on=await setAlerts(!alertsOn());if(on)persist();toast(on?'Avisos ligados':'Avisos desligados');close();render()},noalerts:async()=>{await setAlerts(false);render()},
  say:()=>uid()?sheet(`<h2>Sua opinião</h2><label>O que confundiu? O que faltou?<textarea id="op" rows="5" maxlength="1000"></textarea></label><div class="acts"><button class="pri" data-a="say2">${ic('check')} Enviar</button></div>`):A.login(),
  say2:async()=>{const t=$('#op').value.trim();if(!t)return;try{await window.capCloud.say(t);close();toast('Obrigado! Recebido.')}catch(e){console.error(e);toast('Não consegui enviar agora.')}},
  invite:()=>shareText('Testa meu jogo de futebol, o Cap!? Leva 1 minuto para criar seu time:',site()),
  mi:()=>toast('Continue jogando para completar'),claim:d=>{const n=claim(w,+d.i);if(!n)return;persist();render();sfx.coin();toast(`+${n} esmeraldas`)},cup:()=>{tab='world';ui.wv='cup';render();scrollTo(0,0)},
  spon:()=>{const o=sponsorOffers(me),c=(k,i,t,v,x)=>`<button class="sp3" data-a="spon2" data-k="${k}">${ic(i,34)}<span><b>${t}</b><small>${x}</small></span><strong>${money(v)}</strong></button>`;sheet(`<h2>Patrocinador</h2><div class="acts">${c('safe','check','Garantido',o.safe,'Recebe agora')}${c('win','ball','Por vitória',o.win,'Cada vitória na liga')}${c('goal','up','Entre os 3 primeiros',o.goal,'Recebe no fim')}</div>`)},
  spon2:d=>{if(signSponsor(w,me,d.k)){persist();sfx.coin()}close();render();toast('Patrocinador fechado!')},
  trainall:()=>{const a=fillSpots(w,me);persist();render();if(!a.length)return toast('Ninguém disponível para treinar agora.');sheet(`<h2>Treino começou!</h2>${a.map(p=>row(p)).join('')}<div class="acts"><button class="pri" data-a="close">Muito bem</button></div>`)},
  swap:d=>sheet(`<h2>Quem vai treinar?</h2>${candidates(me).map(p=>`<button class="row" data-a="tr" data-id="${p.id}" data-o="${d.id}">${fc(p)}<span class="nm"><b>${esc(p.n)}</b><small>${T.pos[p.pos]} · ${p.age} · ${grow(p)}</small></span><span class="s">${Math.round(p.s)}</span></button>`).join('')||'<p>Ninguém disponível agora.</p>'}`),
  tr:d=>{const p=pl(+d.id),ok=pickTrain(w,me,p,+d.o);persist();close();render();toast(ok?p.n+' começou a treinar!':'Esta vaga ainda não pode ser trocada.')},
  boost:d=>{const p=pl(+d.id),b=boost(w,me,p.id);if(!b)return;hit(w,'boost');sfx.coin();persist();render();const n=p.pos==='GK'?T.statGK:T.stat,u=b.up.map((v,i)=>v>0?`${n[i]} +${v}`:'').filter(Boolean);toast(`${p.n}: ${u.join(', ')||'força +'+g2(b.g)}`)},
  quick:d=>{const p=pl(+d.id),k=+d.k;sheet(`<h2>Contratar ${esc(p.n)}?</h2><dl><dt>Preço</dt><dd>${k?money(k):'De graça'}</dd><dt>Salário por temporada</dt><dd>${money(wageDemand(me,p))}</dd>${window_()?'':`<dt>Chega em</dt><dd>${opensIn()}</dd>`}<dt>Seu dinheiro depois</dt><dd>${money(me.cash-k)}</dd></dl><div class="acts"><button class="pri" data-a="quick2" data-id="${p.id}" data-k="${k}">Sim, contratar</button><button data-a="close">Não</button></div>`)},
  alset:()=>{const on=alertsOn();sheet(`<h2>Avisos</h2><div class="acts">${[['r','ball','Resumo a cada 3 horas'],['o','swap','Propostas'],['f','users','Liga dos amigos'],['g','gift','Copa, treino e prêmios']].map(([k,i,n])=>`<button class="sw" data-a="altog" data-k="${k}" role="switch" aria-checked="${on&&wants(k)}">${ic(i)}<span>${n}</span><i></i></button>`).join('')}</div>`)},
  altog:async d=>{const was=alertsOn();if(!was){if(!await setAlerts(true)){toast('Libere os avisos nos ajustes do celular.');return}for(const k of 'rofg')want(k,k===d.k)}else{want(d.k,!wants(d.k));if(![...'rofg'].some(wants))await setAlerts(false)}persist();watchFriends(w,true);A.alset()},
  forms:()=>formSheet(),setform:d=>{const t=me.tactic;if(t.form!==d.k){t.form=d.k;t.xi=null;persist();render()}formSheet()},fscout:()=>{if(!scout(w))return toast('Faltam esmeraldas.');sfx.coin();persist();render();formSheet()},
  quick2:d=>{const p=pl(+d.id);done(userBid(w,me,p,[],+d.k),p.id)},
  sums:()=>summaries(),autoren:()=>{me.autoRenew=me.autoRenew===false;persist();A.menu()},
  menu:()=>sheet(`<h2>${GAME.name}</h2><div class="acts"><button data-a="invite">${ic('share')} Chamar amigos</button><button data-a="say">${ic('chat')} Dar opinião</button>${isNative()?`<button data-a="alset">${ic('bell')} Avisos</button>`:''}${isNative()||matchMedia('(display-mode:standalone)').matches?'':`<button data-a="inst">${ic('phone')} Instalar no celular</button>`}<button data-a="autoren">${ic("doc")} Renovar contratos sozinho: ${me.autoRenew===false?"não":"sim"}</button><button data-a="lang">${ic('world')} Idioma</button><button data-a="theme">${ic("moon")} Claro ou escuro</button><button data-a="login">${ic("user")} ${window.capCloud?.user?'Conta Google: conectada':'Entrar com Google'}</button><button data-a="wipe">${ic("trash")} Começar de novo</button></div>`),
  login:()=>window.capCloud?(window.capCloud.user?sheet(`<h2>Conta Google</h2><p>${esc(window.capCloud.user.email||'')}</p><p class="mut">Seu time é salvo na nuvem a cada poucos minutos.</p><div class="acts"><button class="pri" data-a="syncnow">Salvar agora</button><button data-a="logout">Sair da conta</button><button data-a="erase">${ic("trash")} Excluir conta</button></div>`):window.capCloud.login()):toast('O login com Google funciona só no site do jogo.'),
  erase:()=>sheet(`<h2>Excluir conta?</h2><p>Apaga da nuvem seu time salvo, suas ligas de amigos e seu login. Não dá para desfazer.</p><p class="mut">O Google vai pedir para você entrar de novo.</p><div class="acts"><button data-a="erase2">Excluir conta</button><button class="pri" data-a="close">Manter conta</button></div>`),
  erase2:async()=>{toast('Excluindo…');try{await window.capCloud.erase(w.fl||[]);w.fl=[];fr={};persist();watchFriends(w,true);close();render();toast('Conta excluída. O time continua só neste aparelho.')}catch(e){console.error(e);toast('Não consegui excluir agora. Tente de novo.')}},
  logout:async()=>{await window.capCloud.logout();watchFriends(null,true);close();toast('Você saiu. O time continua neste aparelho.')},syncnow:async()=>{const ok=await window.capCloud.flush(save(w));toast(ok?'Salvo na nuvem':'Não consegui salvar na nuvem.')},
  usecloud:()=>pend('cloud'),uselocal:()=>pend('local'),
  theme:()=>{const r=document.documentElement,dark=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.dataset.theme=dark?'light':'dark';try{localStorage.capTheme=r.dataset.theme}catch{}},
  wipe:()=>sheet(`<h2>Apagar tudo?</h2><p>Seu time e todas as temporadas serão perdidos. Não dá para desfazer.</p><div class="acts"><button data-a="wipe2">Apagar</button><button class="pri" data-a="close">Manter meu time</button></div>`),
  wipe2:async()=>{await sv;await store.del('save');w=me=null;close();render()},
  gems:()=>sheet(`<h2>${w.gems} esmeraldas</h2><p>Ganhe com vitórias, missões, acesso e títulos.</p><h3>Pacotes</h3>${GEMS.packs.map(p=>`<div class="up"><div><b>${p.n} esmeraldas</b><small>${p.brl.toLocaleString(LOC,{style:'currency',currency:'BRL'})}</small></div><button disabled>Em breve</button></div>`).join('')}`),
  focus:d=>{me.focus=+d.i;persist();render()},
  upg:d=>{const k=d.k;if(!WK[k])return;const c=wkCost(k),v=me[k]||0;if(me.cash<c||k!=='stad'&&v>=wkMax(k))return;me.cash-=c;me[k]=v+(k==='stad'?1000:1);persist();render();if(dlg.open)works(k);toast(k==='stad'?'+1.000 lugares!':`${WK[k][1]} melhorou!`);sfx.coin()},
  fri:d=>{me.friRes=d.i==='1';persist();render()},auto:()=>{me.tactic.xi=null;persist();render();toast('Pronto! Os melhores vão jogar.')},
  slot:d=>{const i=+d.i,s=slots(me.tactic.form)[i],cur=pickLineup(me.squad,me.tactic.form,me.tactic.xi).xi,on=new Set(cur.map(x=>x.p.id));sheet(`<h2>${T.posn[s]}</h2>${me.squad.filter(available).sort((a,b)=>eff(b,s)-eff(a,s)).map(p=>`<button class="row ${on.has(p.id)?'on':''}" data-a="put" data-i="${i}" data-id="${p.id}">${fc(p)}<span class="nm"><b>${esc(p.n)}</b><small>${T.pos[p.pos]} · ${on.has(p.id)?'Titular':'Reserva'}</small></span>${bar(p.en)}<span class="s">${Math.round(eff(p,s))}</span></button>`).join('')}`)},
  put:d=>{const t=me.tactic,ids=pickLineup(me.squad,t.form,t.xi).xi.map(x=>x.p.id),i=+d.i,id=+d.id,j=ids.indexOf(id);if(j>=0)ids[j]=ids[i];ids[i]=id;t.xi=ids;persist();close();render()},
  renew:d=>{const p=pl(+d.id);p.wage=Math.max(p.wage,wageDemand(me,p));p.ct=w.season+3;p.mo=Math.min(100,p.mo+8);persist();render();playerSheet(p);toast('Contrato renovado')},
  list:d=>{const p=pl(+d.id);p.listed=p.listed?0:1;persist();render();playerSheet(p);if(p.listed)toast('As propostas chegam nas próximas horas')},
  loan:d=>{const o=loanOut(w,me,pl(+d.id));if(o){persist();render();close();toast('Emprestado ao '+o.name)}else toast('Nenhum clube interessado agora, ou elenco curto demais.')},
  fire:d=>{const p=pl(+d.id);sheet(`<h2>Dispensar ${esc(p.n)}?</h2><p>Você paga ${money(p.wage*.5)} e ele sai de graça.</p><div class="acts"><button data-a="fire2" data-id="${p.id}">Dispensar</button><button class="pri" data-a="close">Manter</button></div>`)},
  fire2:d=>{const p=pl(+d.id);if(p.pre)return;if(me.squad.length<=16)return toast('Elenco curto demais.');me.squad.splice(me.squad.indexOf(p),1);me.cash-=p.wage*.5;p.club=0;p.ct=0;p.listed=0;w.free.push(p);w.inbox=(w.inbox||[]).filter(o=>o.p!==p.id);persist();close();render()},
  scout:d=>{if(w.gems<2)return;w.gems-=2;const p=pl(+d.id);p.sc=1;persist();render();playerSheet(p)},
  sign:d=>done(userBid(w,me,pl(+d.id),[],0),+d.id),
  bid:d=>{const p=pl(+d.id);bid={id:p.id,give:[],cash:Math.min(Math.max(0,Math.floor(me.cash/1e4)*1e4),Math.round(marketValue(p)/1e4)*1e4)};bidSheet()},
  give:d=>{const i=+d.id;bid.give=bid.give.includes(i)?bid.give.filter(x=>x!==i):bid.give.concat(i).slice(-2);bid.msg=bid.ctr=null;const y=dlg.scrollTop;bidSheet();dlg.scrollTop=y},
  send:()=>{const r=userBid(w,me,pl(bid.id),bid.give.map(pl),bid.cash);if(r.ok)return done(r,bid.id);bid.ctr=r.counter&&r.counter.cash<=me.cash?r.counter.cash:null;bid.msg=r.counter?`Eles querem ${money(r.counter.cash)}${bid.give.length?' além da troca':''}.${bid.ctr?'':' Você não tem esse valor.'}`:T.why[r.why];bidSheet();dlg.scrollTop=dlg.scrollHeight},
  ctr:()=>{bid.cash=bid.ctr;A.send()},
  acc:d=>{const o=w.inbox.find(x=>x.id==d.id),n=pl(o.p).n;if(acceptOffer(w,me,o)){persist();toast(window_()?'Vendido: '+n:`Fechado! ${n} sai em ${opensIn()}`)}else toast('O negócio não é mais possível.');render()},
  hag:d=>{const o=w.inbox.find(x=>x.id==d.id),c=Math.ceil((o.cash*1.15+(o.cash?0:marketValue(pl(o.p))*.1))/1e4)*1e4;if(haggle(w,o,c)){o.cash=c;toast('Eles aceitaram subir para '+money(c))}else{w.inbox=w.inbox.filter(x=>x!==o);toast('Eles desistiram do negócio.')}persist();render()},
  rej:d=>{w.inbox=w.inbox.filter(x=>x.id!=d.id);persist();render()},
  scope:d=>{ui.mk.scope=d.k;render()},wv:d=>{ui.wv=d.k;render();toCol()},nwv:d=>{ui.nv=d.k;render()},kv:d=>{ui.kv=d.k;render();toCol()},
  edit:d=>{const c=club(d.id);ed={id:c.id,name:c.name,crest:{...c.crest}};editSheet()},edsave:()=>{const c=club(ed.id);c.name=$('#en').value.trim()||c.name;c.crest=ed.crest;ed=null;persist();render();clubSheet(c)},
  msp:()=>{live.sp={1:2,2:4,4:1}[live.sp];drawMatch();loop()},mtac:tacSheet,mskip:()=>{while(!live.m.done)tick(true);finish();drawMatch()},msnd:()=>{toggleMute();drawMatch()},mend:endMatch,
  mm:d=>{setMentality(live.m,live.i,+d.i);tacSheet()},mout:d=>{live.out=+d.id;tacSheet()},min:d=>{const n=live.m.ev.length;substitute(live.m,live.i,live.out,+d.id);for(const e of live.m.ev.slice(n))live.log.unshift({...e,x:line(e)});live.out=null;tacSheet()}
};
const done=(r,id)=>{if(r.ok){persist();close();render();toast(window_()?'Bem-vindo, '+pl(id).n+'!':`Fechado! ${pl(id).n} chega em ${opensIn()}`)}else toast(T.why[r.why])};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)A[b.dataset.a](b.dataset)});
dlg.addEventListener('close',()=>{ed=null});addEventListener('beforeinstallprompt',e=>{e.preventDefault();window.capInst=e});
document.addEventListener('change',e=>{const k=e.target.dataset.c,v=e.target.value;if(!k)return;if(k==='ment'){me.tactic.ment=+v;persist()}if(k==='mpos')ui.mk.pos=v;if(k==='mmax')ui.mk.max=v;if(k==='mage')ui.mk.age=v;if(k==='cc')ui.cc=v;if(k==='div')ui.div=+v;render()});
document.addEventListener('toggle',e=>{const d=e.target.dataset?.d;if(d)ui.open[d]=e.target.open},true);
document.addEventListener('input',e=>{if(e.target.id==='nm'){nw.name=e.target.value;$('#pn').textContent=nw.name||tr('Seu time')}if(e.target.id==='ct')nw.city=e.target.value;if(e.target.id==='cash'){bid.cash=+e.target.value;$('#bc').textContent=money(bid.cash)}});
export async function boot(json){
  try{const t=localStorage.capTheme;if(t)document.documentElement.dataset.theme=t}catch{}
  try{json??=await store.get('save')}catch(e){console.error(e)}
  if(json){w=load(json);me=w.clubs.find(c=>c.human);ui.cc=me.cc;ui.div=me.div;ensureCup(w);w.next??=Date.now()+SLOT;align(w);if(Date.now()>=w.next+9e4){busy=true;try{await catchUp()}finally{busy=false}}else{render();summaries()}schedule(w,me,save(w))}
  else render();
}
// ---------- nuvem ----------
let pend=()=>{};
// Escolha entre o time do aparelho e o da nuvem, quando são times diferentes.
export const choose=(l,c)=>new Promise(ok=>{pend=v=>{ok(v);close()};sheet(`<h2>Qual time você quer usar?</h2><p>Já existe um time salvo na sua conta Google. O outro será substituído.</p><div class="acts"><button class="pri" data-a="usecloud">Da conta: ${esc(c)}</button><button data-a="uselocal">Deste aparelho: ${esc(l)}</button></div>`);dlg.addEventListener('close',()=>ok(null),{once:true})});
export const info=()=>w&&{id:w.seed,at:w.at||0,name:me.name,json:()=>save(w)};
export async function replace(json){if(live){clearTimeout(live.t);live=null}w=null;busy=true;await sv;await store.set('save',json);busy=false;nw=null;await boot(json)}
export {toast,close,render as redraw};
startLang();
export const ready=boot().catch(e=>{console.error(e);app.innerHTML='<p class="wait">Não consegui abrir o jogo salvo.</p>'});
// ---------- atualização ----------
// O celular guarda os arquivos por um tempo. Se o site tem versão nova, baixa tudo de novo e recarrega.
// Com partida ou janela aberta, espera terminar e então recarrega.
let upAt=0,fresh='';const free=()=>!(live||busy||nw?.name||nw?.city||dlg.open||document.activeElement?.value);
async function update(){
  if(fresh||Date.now()-upAt<6e4)return;upAt=Date.now();
  try{const r=await fetch('v.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const n=await r.json();if(n.v===V||sessionStorage.capUp===n.v)return;
    const ok=await Promise.all(n.f.map(f=>fetch(f,{cache:'reload'}).then(r=>r.ok)));if(ok.every(Boolean)){fresh=n.v;await swap()}}catch(e){console.warn('atualização',e)}
}
async function swap(){if(!fresh||document.hidden||!free())return;await sv;if(!free())return;sessionStorage.capUp=fresh;location.reload()}
setInterval(swap,3000);
ready.then(update);document.addEventListener('visibilitychange',()=>{if(!document.hidden)update()});
