// Imagem do resultado para compartilhar.
import {tr} from './lang.js';import {crestSvg} from './crest.js';import {isNative,shareFile} from './native.js';
const img=svg=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src='data:image/svg+xml,'+encodeURIComponent(svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" color="#fff" '))});
const fit=(g,t,x,y,w,s,b=800)=>{do g.font=`${b} ${s}px Inter,system-ui,sans-serif`;while(g.measureText(t).width>w&&(s-=2)>18);g.fillText(t,x,y)};
export async function resultImage({h,a,g:sc,pen,name,goals}){
  const c=document.createElement('canvas');c.width=c.height=1080;const g=c.getContext('2d');g.fillStyle='#101113';g.fillRect(0,0,1080,1080);g.fillStyle='#1b6b3f';g.fillRect(0,0,1080,16);g.textAlign='center';
  g.fillStyle='#b9bec3';fit(g,tr(name),540,130,900,46,600);const[x,y]=await Promise.all([h,a].map(k=>img(crestSvg(k.crest,300))));g.drawImage(x,90,210,300,336);g.drawImage(y,690,210,300,336);
  g.fillStyle='#fff';fit(g,`${sc[0]} x ${sc[1]}`,540,425,260,130,900);if(pen){g.fillStyle='#b9bec3';fit(g,tr(`(${pen[0]} x ${pen[1]} nos pênaltis)`),540,490,280,34,600)}
  g.fillStyle='#fff';fit(g,h.name,240,625,420,54);fit(g,a.name,840,625,420,54);g.fillStyle='#b9bec3';for(const i of[0,1])goals[i].slice(0,5).forEach((t,k)=>fit(g,t,i?840:240,690+k*46,440,34,500));
  g.fillStyle='#fff';fit(g,'Cap!',540,1010,400,84,900);return new Promise(ok=>c.toBlob(ok,'image/png'));
}
// Abre o compartilhar do aparelho; sem ele, baixa a imagem.
export async function shareImage(blob,text){
  if(isNative()){await shareFile(blob,'cap-resultado.png',text);return 'ok'}
  const f=new File([blob],'cap-resultado.png',{type:'image/png'});
  if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f],text});return 'ok'}catch(e){if(e.name==='AbortError')return ''}}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3);return 'down';
}
