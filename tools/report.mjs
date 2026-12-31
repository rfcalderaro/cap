import fs from 'fs';import {crestSvg} from '../src/crest.js';import {COUNTRIES} from '../data/countries.js';
const D=[1,2,3].map(s=>JSON.parse(fs.readFileSync(`/tmp/w${s}.json`))),d=D[0],C=new Map(d.clubs.map(c=>[c.id,c])),L=d.log;
const st=(d,cc)=>{const q=d.log.map(l=>l.champs[cc]),n={};q.forEach(x=>n[x]=(n[x]||0)+1);let s=1,m=1;for(let i=1;i<q.length;i++){s=q[i]===q[i-1]?s+1:1;m=Math.max(m,s)}const e=Object.entries(n).sort((a,b)=>b[1]-a[1]);return{q,e,m,cl:new Map(d.clubs.map(c=>[c.id,c]))}};
const br=st(d,'BR'),fee=L.map(l=>+(l.fee/1e6).toFixed(2));
const ccs=Object.keys(L[0].champs);
const rows=ccs.map(cc=>{const x=st(d,cc),all=D.map(k=>st(k,cc));return`<tr><td class="name">${COUNTRIES[cc].name.pt}<td>${x.e.length}<td>${x.cl.get(+x.e[0][0]).name} (${x.e[0][1]})<td>${x.m}<td>${Math.min(...all.map(a=>a.e.length))} a ${Math.max(...all.map(a=>a.e.length))}</tr>`}).join('');
const up=D.map(k=>k.clubs.filter(c=>c.cc==='BR'&&c.o===3&&c.hist.some(h=>h.d===0)).length);
const cl=d.clubs.filter(c=>c.cc==='BR'&&c.o===3).sort((a,b)=>Math.min(...a.hist.map(h=>h.d*14+h.pos))-Math.min(...b.hist.map(h=>h.d*14+h.pos)))[0];
const path=cl.hist.map(h=>h.d*14+h.pos),best=Math.min(...path);
const avg=(a,b)=>fee.slice(a,b).reduce((x,y)=>x+y)/(b-a),dec=[0,10,20,30,40].map(i=>avg(i,i+10));
const worst=Math.max(...D.flatMap(k=>ccs.map(cc=>st(k,cc).m))),maxT=Math.max(...D.flatMap(k=>ccs.map(cc=>st(k,cc).e[0][1])));
const pct=x=>(x>0?'+':'')+x.toFixed(0)+'%';
console.log({br:br.e.length,streak:br.m,dec,up,climb:cl.name,best,worst,maxT,broke:D.map(k=>k.log.reduce((t,l)=>t+l.broke,0)),swaps:D[0].log.reduce((t,l)=>t+l.swaps,0),deals:L.reduce((t,l)=>t+l.n,0),sack:L.reduce((t,l)=>t+l.sacked,0)});
const T=x=>x.toLocaleString('pt-BR'),n1=x=>x.toFixed(1).replace('.',',');
fs.writeFileSync('report/index.html',`<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Equilíbrio do Cap!</title>
<meta name="claude:search" content="Relatório da simulação de 50 temporadas do jogo Cap! só com times de IA: campeões do Brasil ano a ano em escudos, títulos por clube, preço médio das transferências, subida de um clube da 4ª divisão e comparação entre 6 ligas.">
<style>:root{color-scheme:light dark;--bg:light-dark(#fff,#101113);--ink:light-dark(#101113,#f4f5f5);--mut:light-dark(#5b6066,#a2a7ad);--line:light-dark(#dfe2e4,#2b2e32);--g:light-dark(#1b8f4e,#2fc26f)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 Inter,system-ui,sans-serif;overflow-x:clip}
main{max-width:1100px;margin:auto;padding:40px 16px 64px}h1{font-size:clamp(32px,6vw,50px);line-height:1.05;letter-spacing:-.02em;margin:0 0 12px;max-width:18ch}h2{font-size:24px;line-height:1.2;margin:56px 0 6px}p{margin:0 0 16px;max-width:66ch;color:var(--mut)}
.k{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;margin:28px 0;border-block:1px solid var(--line);padding:20px 0}.k b{display:block;font-size:34px;line-height:1.1}.k span{color:var(--mut);font-size:14px}
.t{display:grid;grid-template-columns:repeat(auto-fill,minmax(56px,1fr));gap:12px 4px;margin-top:16px}.t div{text-align:center;font-size:13px;color:var(--mut)}.t svg{display:block;margin:0 auto 2px}
.b{display:grid;grid-template-columns:26px 9.5em minmax(0,1fr);gap:4px 10px;align-items:center;font-size:15px}.b i{display:block;height:14px;background:var(--g);border-radius:0 4px 4px 0;min-width:4px}.b u{text-decoration:none;display:grid;grid-template-columns:minmax(0,1fr) 2em;gap:8px;align-items:center}
svg.c{width:100%;height:240px;display:block;overflow:visible}.scroll{overflow-x:auto}table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}th,td{text-align:start;padding:10px 14px 10px 0;border-bottom:1px solid var(--line);white-space:nowrap}th{font-size:14px;color:var(--mut);font-weight:500}
.scroll .name{position:sticky;inset-inline-start:0;background:var(--bg)}#tip{position:fixed;pointer-events:none;background:var(--ink);color:var(--bg);padding:6px 10px;border-radius:6px;font-size:14px;display:none;z-index:5}
@media(max-width:700px){.k{grid-template-columns:1fr 1fr}}</style></head><body><main>
<h1>${br.e.length} campeões diferentes em 50 temporadas</h1><p>Simulação só com IAs, 196 clubes e 6 países ao mesmo tempo, com temporada de 7 dias e 156 rodadas de liga. Estes são os campeões do Brasil, ano a ano.</p>
<div class="t">${br.q.map((x,i)=>`<div title="Temporada ${i+1}: ${C.get(x).name}">${crestSvg(C.get(x).crest,36)}${i+1}</div>`).join('')}</div>
<div class="k"><div><b>${br.m}</b><span>títulos seguidos, no máximo, no Brasil</span></div><div><b>${br.e[0][1]} de 50</b><span>títulos do maior campeão brasileiro</span></div><div><b>${pct((dec[4]/dec[2]-1)*100)}</b><span>preço médio entre as temporadas 21–30 e 41–50</span></div><div><b>${up[0]} de 14</b><span>clubes da 4ª divisão chegaram à 1ª</span></div></div>
<h2>Há clubes grandes, mas ninguém manda para sempre</h2><p>Títulos da 1ª divisão do Brasil por clube.</p>
<div class="b">${br.e.map(([id,n])=>`${crestSvg(C.get(+id).crest,22)}<span>${C.get(+id).name}</span><u><i style="width:${n/br.e[0][1]*100}%"></i>${n}</u>`).join('')}</div>
<h2>Os preços sobem no começo e depois se estabilizam</h2><p>Preço médio de uma transferência paga, em milhões. A média por década foi ${dec.map(n1).join(', ')}.</p><svg class="c" id="fee" role="img" aria-label="Preço médio por temporada"></svg>
<h2>Dá para sair de baixo</h2><p>${cl.name}, de ${cl.city}, começou na 4ª divisão e chegou ao ${best}º lugar geral. A linha mostra a posição entre os 56 clubes do Brasil.</p><svg class="c" id="up" role="img" aria-label="Posição geral por temporada"></svg>
<h2>As outras ligas também giram</h2><p>Repeti tudo em 3 mundos diferentes. O pior caso foi ${worst} títulos seguidos, e o maior campeão somou ${maxT} em 50.</p>
<div class="scroll"><table><thead><tr><th class="name">Liga<th>Campeões<th>Maior campeão<th>Maior sequência<th>Campeões nos 3 mundos</tr></thead><tbody>${rows}</tbody></table></div>
<h2>O mundo está vivo</h2><p>Neste mundo houve ${T(L.reduce((t,l)=>t+l.n,0))} transferências pagas, ${T(L.reduce((t,l)=>t+l.swaps,0))} trocas de jogadores, ${T(L.reduce((t,l)=>t+l.loans,0))} empréstimos e ${T(L.reduce((t,l)=>t+l.sacked,0))} trocas de técnico. ${L.reduce((t,l)=>t+l.broke,0)} clubes quebraram.</p>
<p>O que ainda não foi testado: um clube comandado por pessoa. A simulação só tem IAs.</p>
</main><div id="tip"></div><script>{
const fee=${JSON.stringify(fee)},up=${JSON.stringify(path)},NS='http://www.w3.org/2000/svg',tip=document.getElementById('tip');
const chart=(id,v,lo,hi,ticks,fmt,lab)=>{const s=document.getElementById(id);const draw=()=>{const W=s.clientWidth,H=240,l=44,b=24,X=i=>l+i*(W-l-10)/(v.length-1),Y=y=>10+(y-hi)/(lo-hi)*(H-b-10);
s.innerHTML=ticks.map(t=>'<line x1="'+l+'" x2="'+W+'" y1="'+Y(t)+'" y2="'+Y(t)+'" stroke="var(--line)"/><text x="0" y="'+(Y(t)+5)+'" font-size="13" fill="var(--mut)">'+lab(t)+'</text>').join('')+[1,10,20,30,40,50].map(t=>'<text x="'+X(t-1)+'" y="'+(H-2)+'" text-anchor="middle" font-size="13" fill="var(--mut)">'+t+'</text>').join('')+'<polyline fill="none" stroke="var(--g)" stroke-width="2" stroke-linejoin="round" points="'+v.map((y,i)=>X(i)+','+Y(y)).join(' ')+'"/><line id="'+id+'x" y1="10" y2="'+(H-b)+'" stroke="var(--mut)" visibility="hidden"/>';
s.onpointermove=e=>{const r=s.getBoundingClientRect(),i=Math.max(0,Math.min(v.length-1,Math.round((e.clientX-r.left-l)/(W-l-10)*(v.length-1)))),x=document.getElementById(id+'x');x.setAttribute('x1',X(i));x.setAttribute('x2',X(i));x.setAttribute('visibility','visible');tip.textContent='Temporada '+(i+1)+': '+fmt(v[i]);tip.style.display='block';tip.style.left=Math.min(innerWidth-210,e.clientX+12)+'px';tip.style.top=(e.clientY-40)+'px'};
s.onpointerleave=()=>{tip.style.display='none';document.getElementById(id+'x').setAttribute('visibility','hidden')}};const ro=new ResizeObserver(draw);ro.observe(s)};
chart('fee',fee,0,16,[0,4,8,12,16],x=>'$ '+x.toFixed(1).replace('.',',')+' mi',t=>t);
chart('up',up,56,1,[1,14,28,42,56],x=>x+'º',t=>t+'º');
}</script></body></html>`);
