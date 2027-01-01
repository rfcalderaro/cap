// Clube visto de cima. Cada obra aparece no desenho: lugares viram fileiras, conforto vira cadeira e cobertura,
// loja vira barracas, gramado vira faixas, treino e base viram campos e prédios.
import {LOC} from './lang.js';import {attendance} from './finance.js';
const CX=180,CY=118;
export const rowsOf=n=>Math.max(1.3,Math.min(8,1+n/5500)); // parte quebrada = fileira ainda em obra
export function stadium(c,k,o={}){
  const a=k.c1,b=k.c2,R=rowsOf(c.stad),full=Math.floor(R),part=R-full,conf=c.conf||0,turf=c.turf||0,shop=c.shop||0,pack=Math.min(1,attendance(c)/c.stad),id='s'+(o.id||'h');
  const closed=c.stad>=15e3,four=c.stad>=9e3,nw=x=>o.hot===x?' class="hot"':'';
  const ring=i=>{const x=72+i*7,y=51+i*7,r=12+i*6;return `M${CX} ${CY-y}H${CX+x-r}a${r} ${r} 0 0 1 ${r} ${r}V${CY+y-r}a${r} ${r} 0 0 1 ${-r} ${r}H${CX-x+r}a${r} ${r} 0 0 1 ${-r} ${-r}V${CY-y+r}a${r} ${r} 0 0 1 ${r} ${-r}z`};
  // Arquibancadas: duas, quatro ou fechada.
  const far=132,box=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`,top=box(CX-62,0,124,CY-46),bot=box(CX-62,CY+46,124,90),left=box(CX-far,CY-41,far-66,82),right=box(CX+66,CY-41,far-66,82);
  let st='',cr='';
  for(let i=0;i<full;i++){const seat=conf?(i%2?a:b):i%2?'#6c747b':'#7f878d',who=conf?(i%2?b:a):i%2?a:b;st+=`<path d="${ring(i)}" stroke="${seat}" stroke-width="6.2"/>`;
    cr+=`<path d="${ring(i)}" stroke="${who==='#FFFFFF'||who==='#ffffff'?'#f2f4f5':who}" stroke-width="3.6" stroke-dasharray="0 ${(5/Math.max(.35,pack)).toFixed(1)}" stroke-dashoffset="${i*2}"/><path d="${ring(i)}" stroke="#e9b995" stroke-width="2.4" stroke-dasharray="0 ${(17/Math.max(.35,pack)).toFixed(1)}" stroke-dashoffset="${i*5}"/>`}
  if(part>.08)st+=`<path d="${ring(full)}" stroke="#c9a04a" stroke-width="5" pathLength="100" stroke-dasharray="${(part*100).toFixed(0)} 100" opacity=".75"/>`;
  const out=full-1+.5,cov=i=>ring(out-i*.5);
  const roofClip=conf>=5?'':conf>=2?[top,bot,left,right].slice(0,four?conf-1:Math.min(2,conf-1)).join(''):null;
  const rf=`<path d="${ring(Math.max(0,out-.9))}" stroke="#eef1f2" stroke-width="${Math.min(15,6+full*1.4)}" opacity=".94"/><path d="${ring(Math.max(0,out-.9))}" stroke="#aeb6bb" stroke-width="${Math.min(15,6+full*1.4)}" stroke-dasharray="1 13"/>`;
  const roof=roofClip===null?'':roofClip?`<g clip-path="url(#${id}r)">${rf}</g>`:rf;
  const lx=78+full*7,ly=57+full*7,lamp=(x,y)=>`<circle cx="${x}" cy="${y}" r="11" fill="#ffe9a8" opacity=".22"/><circle cx="${x}" cy="${y}" r="4.5" fill="#ffe9a8"/>`,lights=four?[[-1,-1],[1,-1],[-1,1],[1,1]].map(([x,y])=>lamp(CX+x*lx*.93,CY+y*ly*.93)).join(''):'';
  // Gramado: começa gasto e vai ganhando faixas.
  const pitch=`<g${nw('turf')}><rect x="${CX-64}" y="${CY-43}" width="128" height="86" rx="3" fill="#2d8f50"/>${Array.from({length:8},(_,i)=>i%2?'':`<rect x="${CX-58+i*14.5}" y="${CY-38}" width="14.5" height="76" fill="#3fb068" opacity="${(.25+turf*.15).toFixed(2)}"/>`).join('')}${turf<2?`<g fill="#a58a4f" opacity="${turf?.35:.6}"><ellipse cx="${CX-50}" cy="${CY}" rx="6" ry="9"/><ellipse cx="${CX+50}" cy="${CY}" rx="6" ry="9"/><ellipse cx="${CX}" cy="${CY+3}" rx="8" ry="5"/></g>`:''}<g fill="none" stroke="#fff" stroke-width="1.4"><rect x="${CX-58}" y="${CY-38}" width="116" height="76"/><path d="M${CX} ${CY-38}v76M${CX-58} ${CY-18}h17v36h-17M${CX+58} ${CY-18}h-17v36h17"/><circle cx="${CX}" cy="${CY}" r="11"/></g></g>`;
  const field=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#37a05c"/><path d="M${x+2} ${y+2}h${w-4}v${h-4}h${4-w}zM${x+w/2} ${y+2}v${h-4}" fill="none" stroke="#fff" stroke-width=".9"/>`;
  const house=(x,y,w,h,f)=>`<rect x="${x+2}" y="${y+3}" width="${w}" height="${h}" rx="2" fill="#000" opacity=".25"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${f}"/><path d="M${x+3} ${y+h/2}h${w-6}" stroke="#fff" stroke-width="1" opacity=".5"/>`;
  const tn=Math.min(4,1+(c.train>>1>3?3:c.train>>1)),tr=`<g${nw('train')}>${Array.from({length:tn},(_,i)=>field(12+(i%2)*40,246+(i>>1)*22,36,19)).join('')}${house(94,246,10+c.train*1.6,14+c.train*1.6,'#4b88c7')}</g>`;
  const ac=`<g${nw('acad')}>${field(308,246,40,c.acad>5?41:24)}${house(298-c.acad*2.4,246,7+c.acad*2.2,14+c.acad*1.7,'#d9763a')}</g>`;
  const sh=shop?Array.from({length:shop},(_,i)=>{const x=146+i*15,y=262;return `<rect x="${x}" y="${y+2}" width="12" height="13" rx="2" fill="#000" opacity=".25"/><rect x="${x}" y="${y}" width="12" height="12" rx="2" fill="${i%2?'#fff':'#e5484d'}"/><path d="M${x+3} ${y}v12M${x+9} ${y}v12" stroke="${i%2?'#e5484d':'#fff'}" stroke-width="2.4"/>`}).join(''):`<path d="M150 268h62" stroke="#ffffff" stroke-width="2" stroke-dasharray="3 6" opacity=".25"/>`;
  const tree=(x,y,r=6)=>`<circle cx="${x+1.5}" cy="${y+2}" r="${r}" fill="#000" opacity=".2"/><circle cx="${x}" cy="${y}" r="${r}" fill="#3f8f4e"/><circle cx="${x-1.5}" cy="${y-1.5}" r="${r*.5}" fill="#5bb06a"/>`;
  const car=(x,f)=>`<rect x="${x}" y="235.5" width="10" height="5" rx="2" fill="${f}"/>`;
  const bowl=`<g${nw('stad')}${closed?'':` clip-path="url(#${id}b)"`} fill="none" stroke-linecap="butt">${st}<g stroke-linecap="round">${cr}</g></g>`;
  return `<svg class="std" viewBox="${o.crop?'0 8 360 220':'0 0 360 296'}" role="img" aria-label="Estádio visto de cima, com ${c.stad.toLocaleString(LOC)} lugares"><defs><clipPath id="${id}b">${top+bot+(four?left+right:'')}</clipPath>${roofClip?`<clipPath id="${id}r">${roofClip}</clipPath>`:''}</defs><rect width="360" height="296" fill="#1f6b40"/><path d="M0 238h360" stroke="#3b4249" stroke-width="13"/><path d="M0 238h360" stroke="#cfd4d8" stroke-width="1" stroke-dasharray="8 8" opacity=".6"/><path d="M${CX} ${CY}V262" stroke="#8a9299" stroke-width="16"/>${car(40,'#e5484d')+car(96,'#f2f4f5')+car(262,'#f4b400')+car(310,'#4b88c7')}
  ${closed?`<path d="${ring(full+.3)}" fill="#515a61"/>`:`<g clip-path="url(#${id}b)"><path d="${ring(full+.2)}" fill="#515a61"/></g>`}${bowl}<path d="M${CX-68} ${CY-47}h136v94h-136z" fill="#2a7d48"/>${pitch}<g${nw('conf')} fill="none">${roof}</g>${lights}
  ${[[16,24],[34,16,5],[14,52,5],[344,22],[326,14,5],[348,50,5],[14,196],[32,212,5],[346,194],[330,212,5]].map(t=>tree(...t)).join('')}${tr}<g${nw('shop')}>${sh}</g>${ac}</svg>`;
}
