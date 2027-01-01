import fs from 'fs';const s=fs.readFileSync('brand/splash.html','utf8'),c=fs.readFileSync('brand/splash.css','utf8');
fs.writeFileSync('index.html',`<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Cap!</title>
<meta name="claude:search" content="Cap! é um jogo web de gestão de futebol no estilo dos clássicos de técnico: crie seu clube, comece na 4ª divisão, treine e desenvolva jogadores, negocie com 195 clubes de IA em 6 países e jogue partidas narradas em texto.">
<meta name="description" content="Crie seu clube, desenvolva jogadores e suba da 4ª divisão."><meta name="theme-color" content="#101113"><link rel="icon" href="brand/icone.svg"><link rel="apple-touch-icon" href="brand/icone-192.png"><link rel="manifest" href="manifest.json"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Cap!"><meta name="apple-mobile-web-app-status-bar-style" content="black">
<link rel="stylesheet" href="style.css"><style>${c}</style></head><body><div id="app"></div><dialog id="dlg" aria-label="Detalhes"></dialog><div id="toast" role="status"></div>
${s}
<script>{const s=document.getElementById('splash'),e=()=>{if(!s.isConnected||s.classList.contains('out'))return;s.classList.add('out');setTimeout(()=>s.remove(),360)};s.onclick=e;setTimeout(e,1900)}</script>
<script type="module" src="src/app.js"></script><script type="module" src="src/cloud.js"></script></body></html>`);
