// Sons gerados na hora, sem arquivos. Só tocam depois do primeiro toque na tela.
let ctx=null,mute=false;try{mute=localStorage.capMute==='1'}catch{}
addEventListener('pointerdown',()=>{try{ctx??=new(window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume()}catch{}});
export const muted=()=>mute;export const toggleMute=()=>{mute=!mute;try{localStorage.capMute=mute?'1':'0'}catch{}return mute};
const on=()=>ctx&&!mute&&ctx.state==='running'&&!document.hidden;
const env=(v,d,a=.01)=>{const g=ctx.createGain(),t=ctx.currentTime;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);g.connect(ctx.destination);return g};
const tone=(f,d,v,type='sine',to)=>{const o=ctx.createOscillator();o.type=type;o.frequency.value=f;if(to)o.frequency.exponentialRampToValueAtTime(to,ctx.currentTime+d);o.connect(env(v,d));o.start();o.stop(ctx.currentTime+d);return o};
const noise=(d,f,v,a)=>{const b=ctx.createBuffer(1,ctx.sampleRate*d,ctx.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;const s=ctx.createBufferSource(),q=ctx.createBiquadFilter();s.buffer=b;q.type='bandpass';q.frequency.value=f;q.Q.value=.7;s.connect(q);q.connect(env(v,d,a));s.start()};
export const sfx={
  kick(){if(on())tone(160,.09,.12,'sine',70)},
  whistle(n=1){if(!on())return;for(let i=0;i<n;i++)setTimeout(()=>{if(on()){tone(2350,.28,.05,'square');tone(2420,.28,.05,'square')}},i*380)},
  goal(us){if(!on())return;noise(us?2.2:1,us?900:420,us?.5:.25,.15);if(us)[523,659,784,1047].forEach((f,i)=>setTimeout(()=>on()&&tone(f,.3,.1,'triangle'),i*120))},
  save(){if(on())noise(.5,600,.14,.05)},coin(){if(on()){tone(988,.1,.1,'triangle');setTimeout(()=>on()&&tone(1319,.25,.1,'triangle'),90)}}
};
export const buzz=p=>{try{if(!mute)navigator.vibrate?.(p)}catch{}};
sfx.title=()=>{if(!on())return;noise(3,800,.3,.3);[523,523,523,698,880,784,698,880,1047].forEach((f,i)=>setTimeout(()=>on()&&tone(f,.34,.12,'triangle'),i*190))};
