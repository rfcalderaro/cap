// Textos do jogo. Para outro idioma, criar o objeto `en` com as mesmas chaves.
const pt={
pos:{GK:'GOL',CB:'ZAG',FB:'LAT',DM:'VOL',AM:'MEI',FW:'ATA'},posn:{GK:'Goleiro',CB:'Zagueiro',FB:'Lateral',DM:'Volante',AM:'Meia',FW:'Atacante'},
trait:{finisher:'Finalizador',speedster:'Velocista',header:'Cabeceador',playmaker:'Garçom',wall:'Muralha',freekick:'Batedor de falta',engine:'Motorzinho',leader:'Líder',clutch:'Decisivo',glass:'Frágil',professional:'Profissional'},
pers:{offensive:'Ofensivo',defensive:'Retranqueiro',youth:'Formador de jovens',spender:'Gastador',thrifty:'Econômico'},
ment:['Defensiva','Equilibrada','Ofensiva'],focus:['Leve','Normal','Forte'],
stat:['Velocidade','Passe','Chute','Defesa','Físico'],statGK:['Reflexo','Passe','Saída do gol','Posição','Físico'],
tab:{home:'Clube',squad:'Elenco',train:'Treino',market:'Mercado',world:'Mundo'},
why:{player:'O jogador não quer: seu time ainda é fraco para ele, ou há estrangeiros demais (máximo 7).',squad:'O clube não libera: ficaria sem jogadores na posição.',low:'Proposta muito baixa.',full:'Elenco cheio (máximo 28).',cash:'Falta dinheiro em caixa.',moved:'Ele já mudou de clube nesta janela.'},
goal:['GOL! {p} não perdoa!','GOL! {p} manda para a rede!','GOL! Que finalização de {p}!','GOL! {p} aparece na hora certa!','É GOL! {p} balança a rede!'],as:' Passe de {a}.',
save:['{p} chuta e o goleiro espalma.','Defesaça! {p} quase marcou.','{p} arrisca e o goleiro segura.'],miss:['{p} chuta para fora.','Na trave! {p} lamenta.','{p} sobe bem e cabeceia por cima.'],
yellow:'Amarelo para {p}.',red:'Vermelho! {p} está expulso.',injury:'{p} se machuca.',sub:'Sai {o}, entra {p}.',
news:{cup:n=>`${n.c} vence a Copa Cap!`,champion:n=>`${n.c} é campeão da ${n.d+1}ª divisão (${n.cc}).`,transfer:n=>`${n.to} compra ${n.p} do ${n.from} por ${n.fee}.`,swap:n=>`${n.to} e ${n.from} trocam ${n.a} por ${n.b}.`,upset:n=>`Zebra! ${n.win} surpreende ${n.lose}: ${n.sc}.`,sacked:n=>`${n.c} troca de técnico: sai ${n.o}, entra ${n.n}.`,up:n=>`${n.c} sobe para a ${n.d+1}ª divisão.`,down:n=>`${n.c} cai para a ${n.d+1}ª divisão.`,broke:n=>`Crise: ${n.c} quebra e começa com -6 pontos.`,gem:n=>`Joia revelada: ${n.p}, ${n.age} anos, na base do ${n.c}.`,retire:n=>`${n.p} se aposenta com ${n.ap} jogos e ${n.go} gols.`}
};
export const T=pt;
export const fill=(s,o)=>s.replace(/\{(\w)\}/g,(_,k)=>o[k]);
export const money=v=>{const a=Math.abs(v),s=v<0?'-':'';return s+'$ '+(a>=1e6?(a/1e6).toLocaleString('pt-BR',{maximumFractionDigits:a<1e7?2:1})+' mi':a>=1e3?Math.round(a/1e3).toLocaleString('pt-BR')+' mil':Math.round(a))};
