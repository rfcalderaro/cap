import fs from 'fs'; import {createRequire} from 'module';
const require=createRequire('/opt/node-tools/node_modules/'); let pw; 
import {execSync} from 'child_process';
pw=require(execSync('npm root -g').toString().trim()+'/playwright');
import {BRAND as B,GAME} from '../src/config.js';
const word=(ink,dot,cls=false)=>{const k=(n)=>cls?` class="${n}" pathLength="1"`:'';
return `<g fill="none" stroke="${ink}" stroke-width="26" stroke-linecap="round"><path${k('c')} d="M129.1 48.5A62 62 0 1 0 129.1 131.5"/><path${k('a')} d="M254 110A42 42 0 1 0 170 110A42 42 0 1 0 254 110"/><path${k('as')} d="M254 68V152"/><path${k('p')} d="M300 110A42 42 0 1 0 384 110A42 42 0 1 0 300 110"/><path${k('ps')} d="M300 68V197"/><path${k('x')} d="M430 28V100"/></g><circle${cls?' class="ball"':''} cx="430" cy="148" r="17" fill="${dot}"/>`};
const svg=(vb,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="${GAME.name}">${body}</svg>`;
const VB='1 6 449 210';
const icon=(bg,ink,dot,r=112)=>svg('0 0 512 512',`<rect width="512" height="512" rx="${r}" fill="${bg}"/><path d="M345.6 153.7A136 136 0 1 0 345.6 358.3" fill="none" stroke="${ink}" stroke-width="58" stroke-linecap="round"/><path d="M256 196V262" stroke="${ink}" stroke-width="46" stroke-linecap="round"/><circle cx="256" cy="326" r="27" fill="${dot}"/>`);
const W=(n,s)=>fs.writeFileSync('brand/'+n,s);
W('logo-branco.svg',svg(VB,word(B.white,B.green)));W('logo-preto.svg',svg(VB,word(B.black,B.green)));
W('icone.svg',icon(B.black,B.white,B.green));W('icone-quadrado.svg',icon(B.black,B.white,B.green,0));
const css=`
.splash{position:fixed;inset:0;display:grid;place-items:center;background:${B.black};z-index:9;cursor:pointer;border:0;padding:0;width:100%}
.splash svg{width:min(56vw,380px);overflow:visible}
.splash path{stroke-dasharray:1 2;stroke-dashoffset:1.2;animation:draw .5s cubic-bezier(.6,0,.2,1) forwards}
.c{animation-delay:.5s!important}.a{animation-delay:.6s!important}.as{animation-delay:.72s!important}.p{animation-delay:.7s!important}.ps{animation-delay:.82s!important}.x{animation-delay:.95s!important;animation-duration:.25s!important}
.ball{transform-box:fill-box;transform-origin:50% 100%;animation:drop .95s both}
.splash.out{animation:out .35s ease-in forwards}
@keyframes draw{to{stroke-dashoffset:0}}
@keyframes drop{0%{transform:translateY(-420px);animation-timing-function:cubic-bezier(.5,0,1,.6)}38%{transform:none;animation-timing-function:ease-out}42%{transform:scale(1.3,.7)}62%{transform:translateY(-70px);animation-timing-function:ease-in}82%{transform:none}87%{transform:scale(1.18,.82)}100%{transform:none}}
@keyframes out{to{transform:translateY(-100%)}}
@media(prefers-reduced-motion:reduce){.splash path,.ball,.splash.out{animation:none;stroke-dashoffset:0}}`;
fs.writeFileSync('brand/splash.css',css);
const splash=`<button class="splash" id="splash" aria-label="Pular abertura">${svg(VB,word(B.white,B.green,true))}</button>`;
W('splash.html',splash);
W('index.html',`<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Marca do Cap!</title>
<meta name="claude:search" content="Logo, ícone e splash animado do jogo Cap!, gestão de futebol. Mostra a abertura de 2 segundos com a bola caindo e formando o ponto da exclamação, com botão para repetir, e as versões do logo em preto, branco e verde.">
<style>*{box-sizing:border-box;min-width:0}body{margin:0;background:${B.black};color:#fff;color-scheme:light;font:16px/1.5 Inter,system-ui,sans-serif;overflow-x:clip}
${css}
.hero{min-height:62vh;display:grid;place-items:center;align-content:center;gap:44px;padding:48px 16px}.hero svg{width:min(64vw,440px)}
#again{font:600 16px Inter,system-ui,sans-serif;min-height:44px;padding:0 22px;border:0;border-radius:22px;background:${B.green};color:${B.black};cursor:pointer}#again:focus-visible{outline:3px solid #fff;outline-offset:3px}
.row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}.row>div{display:grid;place-items:center;padding:56px 24px;min-height:240px}.row svg{width:min(100%,200px)}.w{background:#fff}.l{background:${B.green}}.n{background:#1c1e21}.n svg{width:120px}
@media(max-width:600px){.row{grid-template-columns:1fr}}</style></head><body>
<main><div class="hero">${svg(VB,word(B.white,B.green))}<button id="again">Ver abertura</button></div>
<div class="row"><div class="w">${svg(VB,word(B.black,B.green))}</div><div class="n i">${icon(B.black,B.white,B.green)}</div><div class="l">${svg(VB,word(B.black,B.white))}</div></div></main>
<template id="t">${splash}</template>
<script>{const play=()=>{document.getElementById('splash')?.remove();document.body.append(document.getElementById('t').content.cloneNode(true));const s=document.getElementById('splash');const end=()=>{s.classList.add('out');setTimeout(()=>s.remove(),360)};s.onclick=end;setTimeout(end,1900)};document.getElementById('again').onclick=play;play()}</script></body></html>`);
const b=await pw.chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await b.newPage({viewport:{width:1000,height:760}});
for(const s of [1024,512,192]){await pg.setViewportSize({width:s,height:s});await pg.setContent(`<style>body{margin:0}svg{display:block}</style>`+icon(B.black,B.white,B.green,0));await pg.screenshot({path:`brand/icone-${s}.png`})}
await pg.setViewportSize({width:1000,height:760});
await pg.goto('file://'+process.cwd()+'/brand/index.html');
for(const t of [300,500,500]){await pg.waitForTimeout(t);await pg.screenshot({path:`/tmp/s${t}${Date.now()%1000}.png`})}
await pg.waitForTimeout(1800);await pg.screenshot({path:'/tmp/page.png'});await b.close();
