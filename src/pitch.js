// Campinho animado da partida. Só desenha o que o motor decidiu; não muda o resultado.
const X={GK:.04,CB:.2,FB:.24,DM:.36,AM:.5,FW:.62},TAU=Math.PI*2;
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),far=(a,b)=>{const x=rgb(a),y=rgb(b);return Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2])};
// Cores bem diferentes entre si e do gramado. O visitante troca de camisa se as duas forem parecidas; o time do jogador (own) nunca troca por isso.
export function kits(h,a,own=0){const G='#1b6b3f',ok=(c,o)=>far(c,G)>70&&(!o||far(c,o)>130),pick=(k,o)=>{if(ok(k.c1,o))return k;if(ok(k.c2,o))return{...k,c1:k.c2,c2:k.c1};return{t:'plain',c1:['#ffffff','#101113','#f4b400'].find(c=>ok(c,o)),c2:'#888888'}};if(own){const A=pick(a);return[pick(h,A.c1),A]}const H=pick(h);return[H,pick(a,H.c1)]}
export function createPitch(cv,m,[ch,ca]){
  const g=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,pos=new Map(),ball={x:.5,y:.5,tx:.5,ty:.5,own:null},conf=[];let raf=0,last=0,t0=0,timers=[],flash=0,dead=false;
  const later=(f,ms)=>timers.push(setTimeout(f,ms));
  const home=(i,x,k)=>{const same=m.s[i].xi.filter(q=>q.slot===x.slot),n=same.length,j=same.indexOf(x);let y=x.slot==='FB'?(j?.86:.14):(j+1)/(n+1);if(x.slot==='CB'||x.slot==='DM')y=.5+(y-.5)*.8;const push=(ball.x-.5)*(i?-1:1),bx=x.slot==='GK'?X.GK:X[x.slot]+push*.34+.03*Math.sin(k/900+j*2+i);return[i?1-bx:bx,y+(ball.y-y)*(x.slot==='GK'?.15:.12)+.015*Math.cos(k/800+j*3)]};
  const P=x=>pos.get(x.p.id);
  function frame(t){
    if(dead)return;raf=requestAnimationFrame(frame);const dt=Math.min(.05,(t-last)/1e3||0);last=t;
    const r=devicePixelRatio||1,W=cv.clientWidth,H=cv.clientHeight;if(!W)return;if(cv.width!==Math.round(W*r)){cv.width=Math.round(W*r);cv.height=Math.round(H*r)}g.setTransform(r,0,0,r,0,0);
    for(let i=0;i<8;i++){g.fillStyle=i%2?'#1d7344':'#1b6b3f';g.fillRect(W*i/8,0,W/8+1,H)}
    const pad=12,w=W-2*pad,h=H-2*pad,x=v=>pad+v*w,y=v=>pad+v*h;
    g.strokeStyle='#ffffff66';g.lineWidth=1.5;g.strokeRect(pad,pad,w,h);g.beginPath();g.moveTo(W/2,pad);g.lineTo(W/2,H-pad);g.stroke();g.beginPath();g.arc(W/2,H/2,h*.16,0,TAU);g.stroke();
    for(const s of[0,1]){g.strokeRect(s?x(.86):pad,y(.22),w*.14,h*.56);g.strokeRect(s?x(.95):pad,y(.37),w*.05,h*.26);g.fillStyle='#ffffffcc';g.fillRect(s?W-pad:pad-5,y(.42),5,h*.16)}
    const on=new Set;m.s.forEach((s,i)=>{for(const q of s.xi){on.add(q.p.id);const[tx,ty]=ball.own===q.p.id?[ball.px,ball.py]:home(i,q,t);let p=P(q);if(!p)pos.set(q.p.id,p={x:tx,y:ty});const k=1-Math.exp(-dt*(ball.own===q.p.id?7:3));p.x+=(tx-p.x)*k;p.y+=(ty-p.y)*k;
      g.beginPath();const R=8,X0=x(p.x),Y0=y(p.y),K=i?ca:ch;g.arc(X0,Y0,R,0,TAU);g.fillStyle=K.c1;g.fill();if(K.t!=='plain'){g.save();g.clip();g.fillStyle=g.strokeStyle=K.c2;g.lineWidth=4;if(K.t==='half')g.fillRect(X0,Y0-R,R,2*R);else{g.beginPath();if(K.t==='stripes'){g.moveTo(X0,Y0-R);g.lineTo(X0,Y0+R)}else if(K.t==='hoops'){g.moveTo(X0-R,Y0);g.lineTo(X0+R,Y0)}else{g.moveTo(X0-R,Y0-R);g.lineTo(X0+R,Y0+R)}g.stroke()}g.restore();g.beginPath();g.arc(X0,Y0,R,0,TAU)}g.lineWidth=q.slot==='GK'?3:1.5;g.strokeStyle=q.slot==='GK'?'#f4b400':'#00000066';g.stroke()}});
    for(const id of pos.keys())if(!on.has(id))pos.delete(id);
    const o=ball.own&&pos.get(ball.own);if(o){ball.tx=o.x+.012;ball.ty=o.y+.02}
    const k=1-Math.exp(-dt*(ball.own?9:13));ball.x+=(ball.tx-ball.x)*k;ball.y+=(ball.ty-ball.y)*k;
    g.beginPath();g.arc(x(ball.x),y(ball.y),5,0,TAU);g.fillStyle='#fff';g.fill();g.lineWidth=1.5;g.strokeStyle='#101113';g.stroke();
    if(flash>0){flash-=dt;g.fillStyle=`rgba(255,255,255,${Math.max(0,flash)*.5})`;g.fillRect(0,0,W,H)}
    for(const c of conf){c.x+=c.vx*dt;c.y+=c.vy*dt;c.vy+=380*dt;c.l-=dt;g.fillStyle=c.c;g.fillRect(c.x,c.y,6,9*Math.abs(Math.sin(c.l*9))+1)}for(let i=conf.length;i--;)if(conf[i].l<0)conf.splice(i,1);
  }
  const give=(i,q,px,py)=>{ball.own=q.p.id;ball.px=px;ball.py=py};
  raf=requestAnimationFrame(frame);
  return{
    // ev: eventos do minuto; ms: duração do minuto na tela
    tick(ev,ms){
      timers.forEach(clearTimeout);timers=[];const e=ev.find(e=>e.t==='goal')||ev.find(e=>e.t==='save'||e.t==='miss');
      if(e){const s=m.s[e.i],q=s.xi.find(x=>x.p===e.p)||s.xi.at(-1),dir=e.i?-1:1,gx=e.i?0:1;if(!q)return;const sy=.3+Math.random()*.4;give(e.i,q,gx-dir*.14,sy);
        later(()=>{ball.own=null;ball.tx=e.t==='save'?gx-dir*.05:gx+dir*.02;ball.ty=e.t==='miss'?(sy<.5?.3:.7):.45+Math.random()*.1;if(e.t==='goal')this.onGoal?.(e)},ms*.5);return}
      const a=m.s[0],b=m.s[1],pA=.5+(a.m-b.m)*.015,i=Math.random()<pA?0:1,c=m.s[i].xi.filter(x=>x.slot!=='GK');if(!c.length)return;const q=c[Math.floor(Math.random()*c.length)],[hx,hy]=home(i,q,t0);give(i,q,Math.max(.08,Math.min(.92,hx+(i?-1:1)*Math.random()*.14)),Math.max(.08,Math.min(.92,hy+(Math.random()-.5)*.2)));
    },
    party(cs){if(calm)return;flash=.6;const W=cv.clientWidth;for(let i=0;i<70;i++)conf.push({x:W*Math.random(),y:-10-Math.random()*60,vx:(Math.random()-.5)*120,vy:60+Math.random()*120,l:1.4+Math.random(),c:cs[i%cs.length]})},
    center(){ball.own=null;ball.tx=ball.ty=.5},stop(){dead=true;cancelAnimationFrame(raf);timers.forEach(clearTimeout)}
  };
}
