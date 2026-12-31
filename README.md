# Cap!
Jogo web de gestão de futebol. Um jogo a cada 30 minutos, temporadas de 7 dias, 196 clubes inventados em 6 países.

- Jogar: https://rfcalderaro.github.io/cap/
- `src/` motor e telas, sem etapa de compilação; `data/` clubes e nomes; `src/config.js` nome, calendário e preços
- `node tools/test.mjs` testes; `node tools/sim.mjs 50 1` simula 50 temporadas; `node tools/build.mjs` recria o `index.html`
- `vendor/firebase.js` é o pacote `firebase` 13.5.1 empacotado com esbuild (app, auth, firestore/lite)
