// Rosto desenhado a partir do número do jogador: sempre o mesmo para ele, sem guardar nada no jogo salvo.
const SKIN=['#f6d3b8','#ecbd97','#d9a077','#b97c52','#8f5a38','#6b4029'],HAIR=['#1d1715','#2e211b','#4a3021','#7a4b28','#c08a3e','#a5502c'];
const mix=(a,n)=>{let h=Math.imul(a^(n*2654435761),1597334677)>>>0;h^=h>>>15;h=Math.imul(h,2246822519)>>>0;return((h^h>>>13)>>>0)/2**32};
const TOP=[ // cabelos
 '<path d="M12 22c-1-10 5-14 12-14s13 4 12 14c-1-5-3-7-5-8-5 2-10 2-14 0-3 1-4 4-5 8z"/>',
 '<path d="M12 21c-1-9 4-13 12-13 9 0 13 5 12 13-2-4-3-6-4-7-4 0-9-1-12-3-2 3-6 5-8 10z"/>',
 '<path d="M12.500 19c0-8 5-11 11.500-11s11.500 3 11.500 11l-2-4c-5-2-14-2-19 0z"/>',
 '<circle cx="15" cy="14" r="5"/><circle cx="21" cy="10" r="5.500"/><circle cx="28" cy="10" r="5.500"/><circle cx="33" cy="14" r="5"/>',
 '<path d="M20 16c-1-6 0-10 4-11 4 1 5 5 4 11-3-1-5-1-8 0z"/>',
 '<path d="M11 32c-3-16 3-24 13-24s16 8 13 24l-3-1c2-8 1-13-2-16-5 1-11 1-16 0-3 3-4 8-2 16z"/>',
 '',
 '<path d="M12 20l1-8 4 2 2-6 4 4 4-5 2 6 5-2 2 9c-7-6-17-6-24 0z"/>'];
const BEARD=['','','','<path d="M13 27c0 9 5 13 11 13s11-4 11-13c-1 4-3 5-5 5-3-2-9-2-12 0-2 0-4-1-5-5z"/>','<path d="M20 35c0 4 2 5 4 5s4-1 4-5c-2 1-6 1-8 0z"/>','<path d="M19 30.500c2-2 8-2 10 0l-1 1c-2-1-6-1-8 0z"/>'];
// Camisa: desenho simples por cima da cor principal.
export const KITS=['plain','stripes','hoops','half','sash'];
export const kitOf=c=>c.kit||{t:{stripes:'stripes',hoops:'hoops',band:'hoops',half:'half',quarters:'half',sash:'sash',chevron:'sash'}[c.crest.pattern]||'plain',c1:c.crest.c1,c2:c.crest.c2};
const DES={plain:()=>'',stripes:c=>`<path d="M11 40v9M18 38.5v10M30 38.5v10M37 40v9" stroke="${c}" stroke-width="3.200"/>`,hoops:c=>`<path d="M7.500 42.500h33M5 47h38" stroke="${c}" stroke-width="2.400"/>`,half:c=>`<path d="M24 38c12 0 19 3 20 12H24z" fill="${c}"/>`,sash:c=>`<path d="M12 40l17 9" stroke="${c}" stroke-width="4"/>`};
export const shirt=(k,s=90)=>`<svg viewBox="0 0 48 44" width="${s}" height="${s*.92}" aria-hidden="true"><defs><clipPath id="sh${k.t+(k.c1+k.c2).replace(/#/g,'')}"><path d="M16 4c3 4 13 4 16 0l12 7-5 9-4-2v23H13V18l-4 2-5-9z"/></clipPath></defs><g clip-path="url(#sh${k.t+(k.c1+k.c2).replace(/#/g,'')})"><path d="M0 0h48v44H0z" fill="${k.c1}"/>${{plain:'',stripes:`<path d="M18 0v44M24 0v44M30 0v44" stroke="${k.c2}" stroke-width="3"/>`,hoops:`<path d="M0 16h48M0 25h48M0 34h48" stroke="${k.c2}" stroke-width="4"/>`,half:`<path d="M24 0h24v44H24z" fill="${k.c2}"/>`,sash:`<path d="M8 4l32 36" stroke="${k.c2}" stroke-width="7"/>`}[k.t]}</g><path d="M16 4c3 4 13 4 16 0l12 7-5 9-4-2v23H13V18l-4 2-5-9z" fill="none" stroke="#8889" stroke-width="1.5"/></svg>`;
export function face(p,s=40,kit={t:'plain',c1:'#7a7f85',c2:'#fff'}){
  const r=n=>mix(p.id,n),sk=Math.floor(r(1)*6),skin=SKIN[sk],hc=p.age>=34&&r(5)>.45?'#9a9a9a':HAIR[Math.floor(r(2)*(sk>3?2:6))],top=TOP[Math.floor(r(3)*TOP.length)],bd=p.age<20?'':BEARD[Math.floor(r(4)*BEARD.length)],w=10.5+r(6)*1.5,sm=r(7)>.5;
  return `<svg class="fc" viewBox="0 0 48 48" width="${s}" height="${s}" aria-hidden="true"><path d="M4 50c1-9 8-12 20-12s19 3 20 12z" fill="${kit.c1}" stroke="#8886"/>${DES[kit.t](kit.c2)}<path d="M19 32h10v7c-2 3-8 3-10 0z" fill="${skin}"/><path d="M19 35c3 3 7 3 10 0v2c-3 3-7 3-10 0z" opacity=".18"/><circle cx="${24-w}" cy="25" r="2.600" fill="${skin}"/><circle cx="${24+w}" cy="25" r="2.600" fill="${skin}"/><ellipse cx="24" cy="24" rx="${w}" ry="13.500" fill="${skin}"/><g fill="${hc}">${bd}${top}<path d="M17 21h5v1.300h-5zM26 21h5v1.300h-5z"/></g><circle cx="19.600" cy="24.800" r="1.400" fill="#1d1715"/><circle cx="28.400" cy="24.800" r="1.400" fill="#1d1715"/><path d="${sm?'M20 32c2 2 6 2 8 0':'M21 32.500h6'}" fill="none" stroke="#7c3b30" stroke-width="1.400" stroke-linecap="round"/></svg>`.replace(/(\.\d)00/g,'$1');
}
