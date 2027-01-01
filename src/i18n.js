// Textos do jogo por idioma; os textos soltos das telas ficam em lang.js.
import {lang,LOC} from './lang.js';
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
const en={
pos:{GK:'GK',CB:'CB',FB:'FB',DM:'DM',AM:'AM',FW:'FW'},posn:{GK:'Goalkeeper',CB:'Center back',FB:'Full back',DM:'Defensive mid',AM:'Midfielder',FW:'Forward'},
trait:{finisher:'Finisher',speedster:'Speedster',header:'Header',playmaker:'Playmaker',wall:'Wall',freekick:'Free-kick taker',engine:'Engine',leader:'Leader',clutch:'Clutch',glass:'Fragile',professional:'Professional'},
pers:{offensive:'Attacking',defensive:'Defensive',youth:'Youth builder',spender:'Big spender',thrifty:'Thrifty'},
ment:['Defensive','Balanced','Attacking'],focus:['Light','Normal','Hard'],
stat:['Pace','Passing','Shooting','Defense','Physical'],statGK:['Reflexes','Passing','Rushing out','Positioning','Physical'],
tab:{home:'Club',squad:'Squad',train:'Training',market:'Market',world:'World'},
why:{player:'He refuses: your team is still too weak for him, or has too many foreigners (max 7).',squad:"The club won't release him: no cover in his position.",low:'Offer too low.',full:'Squad full (max 28).',cash:'Not enough money.',moved:'He already moved in this window.'},
goal:['GOAL! {p} makes no mistake!','GOAL! {p} finds the net!','GOAL! What a finish by {p}!','GOAL! {p} at the right time!',"It's a GOAL for {p}!"],as:' Assist by {a}.',
save:['{p} shoots and the keeper saves.','Great save! {p} almost scored.','{p} tries and the keeper holds.'],miss:['{p} shoots wide.','Off the post! Unlucky, {p}.','{p} heads it over.'],
yellow:'Yellow card for {p}.',red:'Red card! {p} is sent off.',injury:'{p} is injured.',sub:'{o} off, {p} on.',
news:{cup:n=>`${n.c} win the Cap! Cup!`,champion:n=>`${n.c} are Division ${n.d+1} champions (${n.cc}).`,transfer:n=>`${n.to} sign ${n.p} from ${n.from} for ${n.fee}.`,swap:n=>`${n.to} and ${n.from} swap ${n.a} for ${n.b}.`,upset:n=>`Upset! ${n.win} stun ${n.lose}: ${n.sc.replace(' a ','-')}.`,sacked:n=>`${n.c} change coach: ${n.o} out, ${n.n} in.`,up:n=>`${n.c} go up to Division ${n.d+1}.`,down:n=>`${n.c} go down to Division ${n.d+1}.`,broke:n=>`Crisis: ${n.c} go bust and start on -6 points.`,gem:n=>`New gem: ${n.p}, ${n.age}, from the ${n.c} academy.`,retire:n=>`${n.p} retires with ${n.ap} games and ${n.go} goals.`}
};
const es={
pos:{GK:'POR',CB:'DFC',FB:'LAT',DM:'MCD',AM:'MC',FW:'DEL'},posn:{GK:'Portero',CB:'Central',FB:'Lateral',DM:'Pivote',AM:'Centrocampista',FW:'Delantero'},
trait:{finisher:'Goleador',speedster:'Velocista',header:'Cabeceador',playmaker:'Asistente',wall:'Muralla',freekick:'Lanzador de faltas',engine:'Incansable',leader:'Líder',clutch:'Decisivo',glass:'Frágil',professional:'Profesional'},
pers:{offensive:'Ofensivo',defensive:'Defensivo',youth:'Formador de jóvenes',spender:'Gastador',thrifty:'Ahorrador'},
ment:['Defensiva','Equilibrada','Ofensiva'],focus:['Suave','Normal','Fuerte'],
stat:['Velocidad','Pase','Tiro','Defensa','Físico'],statGK:['Reflejos','Pase','Salida','Posición','Físico'],
tab:{home:'Club',squad:'Plantilla',train:'Entreno',market:'Mercado',world:'Mundo'},
why:{player:'El jugador no quiere: tu equipo aún es débil para él, o hay demasiados extranjeros (máximo 7).',squad:'El club no lo suelta: se quedaría sin jugadores en el puesto.',low:'Oferta muy baja.',full:'Plantilla llena (máximo 28).',cash:'Falta dinero en caja.',moved:'Ya cambió de club en esta ventana.'},
goal:['¡GOL! ¡{p} no perdona!','¡GOL! ¡{p} la manda a la red!','¡GOL! ¡Qué definición de {p}!','¡GOL! ¡{p} aparece en el momento justo!','¡Es GOL de {p}!'],as:' Pase de {a}.',
save:['{p} tira y el portero despeja.','¡Paradón! {p} casi marca.','{p} prueba y el portero atrapa.'],miss:['{p} tira fuera.','¡Al palo! {p} se lamenta.','{p} cabecea por encima.'],
yellow:'Amarilla para {p}.',red:'¡Roja! {p} está expulsado.',injury:'{p} se lesiona.',sub:'Sale {o}, entra {p}.',
news:{cup:n=>`¡${n.c} gana la Copa Cap!`,champion:n=>`${n.c} es campeón de la ${n.d+1}.ª división (${n.cc}).`,transfer:n=>`${n.to} ficha a ${n.p} del ${n.from} por ${n.fee}.`,swap:n=>`${n.to} y ${n.from} cambian a ${n.a} por ${n.b}.`,upset:n=>`¡Sorpresa! ${n.win} gana a ${n.lose}: ${n.sc.replace(' a ','-')}.`,sacked:n=>`${n.c} cambia de técnico: sale ${n.o}, entra ${n.n}.`,up:n=>`${n.c} sube a la ${n.d+1}.ª división.`,down:n=>`${n.c} baja a la ${n.d+1}.ª división.`,broke:n=>`Crisis: ${n.c} quiebra y empieza con -6 puntos.`,gem:n=>`Nueva joya: ${n.p}, ${n.age} años, de la cantera del ${n.c}.`,retire:n=>`${n.p} se retira con ${n.ap} partidos y ${n.go} goles.`}
};
export const T={pt,en,es}[lang];
const U={pt:[' mi',' mil'],en:['M','k'],es:[' M',' mil']}[lang];
export const fill=(s,o)=>s.replace(/\{(\w)\}/g,(_,k)=>o[k]);
export const money=v=>{const a=Math.abs(v),s=v<0?'-':'';return s+'$ '+(a>=1e6?(a/1e6).toLocaleString(LOC,{maximumFractionDigits:a<1e7?2:1})+U[0]:a>=1e3?Math.round(a/1e3).toLocaleString(LOC)+U[1]:Math.round(a))};
