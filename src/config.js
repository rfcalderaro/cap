// Único lugar onde o nome do jogo é definido.
export const GAME = { name:'Cap!', slug:'cap', saveVersion:1 };
export const BRAND = { black:'#101113', white:'#FFFFFF', green:'#2FC26F' };
// Pacotes de esmeraldas (R$). Sem cobrança real por enquanto: `live` fica desligado até a etapa 4.
export const GEMS = { live:false, packs:[{n:10,brl:9.98},{n:50,brl:44.99},{n:100,brl:89.99},{n:500,brl:399.99}] };
// Calendário: 1 partida a cada 30 min, 336 por temporada (7 dias). Começa com PRE amistosos; depois alterna amistoso e liga.
// N times por divisão, TURNS vezes ida e volta, MOVE sobem/caem, WINDOW partidas com a janela de transferências aberta.
export const N=14,TURNS=6,ROUNDS=26*TURNS,MOVE=3,PRE=24,FIRST=2,WINDOW=48,SLOT_MIN=30;
export const pre=w=>w.season===1?FIRST:PRE;
// Identificação pública do projeto Firebase; quem protege os dados são as regras do Firestore.
export const FIREBASE={apiKey:'AIzaSyDbNwS6LlRV3g4aMynDLqHkYXajGOxGm-k',authDomain:'cap-9dc06.firebaseapp.com',projectId:'cap-9dc06',storageBucket:'cap-9dc06.firebasestorage.app',messagingSenderId:'574702319775',appId:'1:574702319775:web:4687994de1c88e6202caaa'};
