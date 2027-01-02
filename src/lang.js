// Idiomas. O jogo é escrito em português; em outro idioma, cada texto da tela é trocado antes de aparecer.
// Linha: português|inglês|espanhol. # = qualquer trecho; #o = número ordinal em inglês.
export const LANGS=[['pt','Português','BR'],['en','English','EN'],['es','Español','ES']];
const KEY='capLang',get=()=>{try{return localStorage[KEY]}catch{}};
const guess=()=>{const l=(globalThis.navigator?.language||'pt').slice(0,2);return l==='pt'||l==='es'?l:'en'};
export const chosen=()=>LANGS.some(l=>l[0]===get());
export const lang=chosen()?get():globalThis.document?guess():'pt';
export const LOC={pt:'pt-BR',en:'en-US',es:'es-ES'}[lang];
export const setLang=l=>{try{localStorage[KEY]=l}catch{}};
const D=`
Clube|Club|Club
Elenco|Squad|Plantilla
Treino|Training|Entreno
Mercado|Market|Mercado
Mundo|World|Mundo
Brasil|Brazil|Brasil
Inglaterra|England|Inglaterra
Espanha|Spain|España
Itália|Italy|Italia
Alemanha|Germany|Alemania
França|France|Francia
Argentina|Argentina|Argentina
Portugal|Portugal|Portugal
#ª divisão|Division #|#.ª división
#º lugar|#o place|#.º puesto
#º na #ª divisão|#o in Division #|#.º en #.ª división
Time|Team|Equipo
J|P|J
V|W|V
SG|GD|DG
P|Pts|P
Semana|Week|Semana
# dias|# days|# días
1 dia|1 day|1 día
# mil|#k|# mil
por jogo|per game|por partido
Liga|League|Liga
Ligas|Leagues|Ligas
Copa|Cup|Copa
Copa Cap!|Cap! Cup|Copa Cap!
Notícias|News|Noticias
Campeões|Champions|Campeones
Todos|All|Todos
Todas|All|Todas
Amigos|Friends|Amigos
Meu caminho|My path|Mi camino
Fase final|Finals|Fase final
1ª fase|Round 1|1.ª fase
16 avos|Last 32|Dieciseisavos
Oitavas|Last 16|Octavos
Quartas|Quarters|Cuartos
Semifinal|Semi-final|Semifinal
Final|Final|Final
Copa: #|Cup: #|Copa: #
# em #|# in #|# en #
Amistoso|Friendly|Amistoso
Amistosos|Friendlies|Amistosos
Clássico|Derby|Clásico
Rodada # de #|Round # of #|Jornada # de #
Fim de temporada em|Season ends in|Fin de temporada en
Fechar|Close|Cerrar
Menu|Menu|Menú
Compartilhar|Share|Compartir
Esmeraldas|Emeralds|Esmeraldas
# esmeraldas|# emeralds|# esmeraldas
+# esmeraldas|+# emeralds|+# esmeraldas
Vitória! +# esmeralda|Win! +# emerald|¡Victoria! +# esmeralda
Vitória! +# esmeraldas|Win! +# emeralds|¡Victoria! +# esmeraldas
Estádio|Stadium|Estadio
Estádio e obras|Stadium and works|Estadio y obras
Estádio visto de cima, com # lugares|Stadium from above, # seats|Estadio desde arriba, # asientos
Lugares|Seats|Asientos
Conforto|Comfort|Comodidad
Loja|Shop|Tienda
Gramado|Pitch|Césped
Base|Academy|Cantera
+1.000 lugares|+1,000 seats|+1.000 asientos
+1.000 lugares!|+1,000 seats!|¡+1.000 asientos!
Mais torcida|More fans|Más afición
Enche mais|Fuller stands|Se llena más
Mais dinheiro|More money|Más dinero
Lesão sara antes|Faster recovery|Lesión sana antes
Cresce mais|Faster growth|Crece más
Jovens melhores|Better youth|Mejores jóvenes
# melhorou!|# improved!|¡# mejoró!
Nível # de #|Level # of #|Nivel # de #
Nível #|Level #|Nivel #
Máximo|Max|Máximo
Manutenção: # por temporada|Upkeep: # per season|Mantenimiento: # por temporada
Dinheiro|Money|Dinero
Entra|Income|Entra
Salários|Wages|Salarios
Estrutura|Upkeep|Estructura
Patrocinador|Sponsor|Patrocinador
Sobra na temporada|Season balance|Saldo de la temporada
Patrocinador fechado!|Sponsor signed!|¡Patrocinador cerrado!
Garantido|Guaranteed|Garantizado
Recebe agora|Paid now|Cobras ahora
Por vitória|Per win|Por victoria
Cada vitória na liga|Every league win|Cada victoria en liga
Entre os 3 primeiros|Top 3 finish|Entre los 3 primeros
Recebe no fim|Paid at the end|Cobras al final
Escolha 1 de 3|Pick 1 of 3|Elige 1 de 3
Escolher|Choose|Elegir
Prêmio do dia|Daily prize|Premio del día
Pegar +#|Get +#|Recoger +#
Vencer|Win|Ganar
Gols|Goals|Goles
Sem levar gol|Clean sheet|Portería a cero
Ver 1 jogo|Watch 1 game|Ver 1 partido
Adiantar treino|Speed up training|Acelerar entreno
Feito|Done|Hecho
Continue jogando para completar|Keep playing to finish|Sigue jugando para completar
Campeão!|Champions!|¡Campeón!
Campeão:|Champion:|Campeón:
Campeão: #|Champion: #|Campeón: #
Campeão|Champion|Campeón
Você saiu. Siga a disputa|You are out. Follow the cup|Quedaste fuera. Sigue la copa
A copa começa na próxima temporada.|The cup starts next season.|La copa empieza la próxima temporada.
vitória vale #|win pays #|ganar da #
sobe|going up|sube
Crie sua liga|Create your league|Crea tu liga
Abra e entre com|Open and sign in with|Abre y entra con
Há gente melhor no banco|Better players on the bench|Hay gente mejor en el banquillo
Escalar os melhores|Pick the best|Alinear a los mejores
Há contratos acabando.|Contracts are ending.|Hay contratos que terminan.
Caixa negativo. Venda um jogador.|You are in debt. Sell a player.|Caja negativa. Vende un jugador.
Jogadores demais. Venda ou dispense alguém.|Too many players. Sell or release one.|Demasiados jugadores. Vende o libera a alguien.
Quem vai treinar?|Who will train?|¿Quién va a entrenar?
Ir ao treino|Go to training|Ir al entreno
Treine estes|Train these|Entrena a estos
Treinar|Train|Entrenar
Reserva. Pagam|Backup. They pay|Suplente. Pagan
Vender #?|Sell #?|¿Vender a #?
Vender|Sell|Vender
Trocar|Swap|Cambiar
Pedir mais|Ask for more|Pedir más
Recusar|Reject|Rechazar
Contratar #|Sign for #|Fichar por #
Contratar grátis|Sign for free|Fichar gratis
Contratar #?|Sign #?|¿Fichar a #?
Contratar|Sign|Fichar
Melhorar #|Upgrade #|Mejorar #
#, força|#, rating|#, fuerza
no lugar de #|instead of #|en lugar de #
# no lugar de #|# instead of #|# en lugar de #
força|rating|fuerza
força #|rating #|fuerza #
Técnico:|Coach:|Técnico:
Time cansado|Tired team|Equipo cansado
Titulares|Starters|Titulares
Titular|Starter|Titular
Reservas|Bench|Suplentes
Reserva|Bench|Suplente
Elenco (#)|Squad (#)|Plantilla (#)
Tática|Tactics|Táctica
Formação|Formation|Formación
Jeito de jogar|Style|Estilo
Quem joga os amistosos|Who plays friendlies|Quién juega los amistosos
Posição|Position|Posición
Força|Rating|Fuerza
Energia|Energy|Energía
Moral|Morale|Moral
Preço|Price|Precio
Equilíbrio|Balance|Equilibrio
Time parelho joga melhor.|Even teams play better.|Un equipo parejo juega mejor.
Ótimo|Great|Óptimo
Desigual|Uneven|Desigual
-# força|-# rating|-# fuerza
Média|Average|Media
Capitão|Captain|Capitán
+3% nele|+3% for him|+3% para él
moral do time|team morale|moral del equipo
Líder 2x ♥|Leader 2x ♥|Líder 2x ♥
# é o capitão!|# is the captain!|¡# es el capitán!
é o capitão!|is the captain!|¡es el capitán!
Pronto! Os melhores vão jogar.|Done! The best will play.|¡Listo! Jugarán los mejores.
Elenco curto demais.|Squad too small.|Plantilla demasiado corta.
Treino #|Training #|Entreno #
Escolher por mim|Choose for me|Elegir por mí
Jogador|Player|Jugador
+1 dia|+1 day|+1 día
No máximo! Troque.|Maxed out! Swap him.|¡Al máximo! Cámbialo.
Machucado|Injured|Lesionado
Ritmo do treino|Training pace|Ritmo del entreno
muito|a lot|mucho
médio|medium|medio
pouco|a little|poco
Cresce muito|Grows a lot|Crece mucho
Cresce médio|Grows some|Crece medio
Cresce pouco|Grows little|Crece poco
Ninguém disponível para treinar agora.|Nobody can train right now.|Nadie puede entrenar ahora.
Ninguém disponível agora.|Nobody available now.|Nadie disponible ahora.
Treino começou!|Training started!|¡Empezó el entreno!
# começou a treinar!|# started training!|¡# empezó a entrenar!
Esta vaga ainda não pode ser trocada.|This spot can't be swapped yet.|Este puesto aún no se puede cambiar.
#: força +#|#: rating +#|#: fuerza +#
Negocie hoje. Trocas valem em|Deal today. Moves happen in|Negocia hoy. Los cambios valen en
Fechados|Done deals|Cerrados
Propostas|Offers|Ofertas
Reforços|Signings|Fichajes
Procurar|Search|Buscar
Mais #|# more|# más
Seu|Yours|Tuyo
Deles|Theirs|De ellos
Pagam|They pay|Pagan
Bom negócio|Good deal|Buen negocio
Justo|Fair|Justo
Pagam pouco|Low offer|Pagan poco
Chega|In|Llega
Sai|Out|Sale
Chega · #|In · #|Llega · #
+# no time|+# for the team|+# en el equipo
Salários altos demais. Venda alguém.|Wages too high. Sell someone.|Salarios demasiado altos. Vende a alguien.
Junte mais dinheiro ou venda alguém.|Save more money or sell someone.|Junta más dinero o vende a alguien.
Clubes|Clubs|Clubes
Sem clube|No club|Sin club
Meus|Mine|Míos
Preço até|Max price|Precio hasta
Idade até|Max age|Edad hasta
Meu caixa|My money|Mi caja
Qualquer|Any|Cualquiera
Grátis|Free|Gratis
grátis|free|gratis
De graça|Free|Gratis
de graça|for free|gratis
Ninguém encontrado|Nobody found|No se encontró a nadie
Sim, contratar|Yes, sign|Sí, fichar
Seu dinheiro depois|Money after|Tu dinero después
Salário por temporada|Wage per season|Salario por temporada
Salário|Wage|Salario
Contrato|Contract|Contrato
Contrato no fim|Contract ending|Contrato por terminar
temporada #|season #|temporada #
Valor|Value|Valor
Potencial|Potential|Potencial
Potencial # de 5|Potential # of 5|Potencial # de 5
Quartos|Quarters|Cuartos
Assistências|Assists|Asistencias
Jogos|Games|Partidos
# jogos|# games|# partidos
# jogos, # gols|# games, # goals|# partidos, # goles
# anos|age #|# años
Carreira|Career|Carrera
Joga como|Plays as|Juega de
À venda|For sale|En venta
Pôr à venda|Put up for sale|Poner en venta
Tirar da venda|Remove from sale|Quitar de la venta
Renovar 3 anos: #|Renew 3 years: #|Renovar 3 años: #
Contrato renovado|Contract renewed|Contrato renovado
Emprestar|Loan out|Ceder
Emprestado ao|On loan to|Cedido al
Emprestado ao #|On loan to #|Cedido al #
Está emprestado.|He is on loan.|Está cedido.
Dispensar (#)|Release (#)|Liberar (#)
Dispensar #?|Release #?|¿Liberar a #?
Dispensar|Release|Liberar
Você paga # e ele sai de graça.|You pay # and he leaves for free.|Pagas # y se va gratis.
Custa #. Você tem #.|Costs #. You have #.|Cuesta #. Tienes #.
Negociar ou trocar|Negotiate or swap|Negociar o cambiar
Negócio fechado. Sai em #|Deal done. Leaves in #|Negocio cerrado. Sale en #
Negócio fechado. Muda de clube em #|Deal done. Moves in #|Negocio cerrado. Cambia de club en #
Acertado|Agreed|Acordado
Olheiro|Scout|Ojeador
Suspenso|Suspended|Suspendido
Lesão # sem|Injured # wk|Lesión # sem
Proposta por #|Offer for #|Oferta por #
# pede cerca de #. Salário: # por temporada.|# wants about #. Wage: # per season.|# pide unos #. Salario: # por temporada.
Incluir na troca (até 2)|Add to the swap (up to 2)|Incluir en el cambio (hasta 2)
Enviar proposta|Send offer|Enviar oferta
Aceitar contraproposta: #|Accept counter-offer: #|Aceptar contraoferta: #
Eles querem #.|They want #.|Quieren #.
Eles querem # além da troca.|They want # plus the swap.|Quieren # además del cambio.
Eles querem #. Você não tem esse valor.|They want #. You can't afford it.|Quieren #. No tienes ese dinero.
Eles querem # além da troca. Você não tem esse valor.|They want # plus the swap. You can't afford it.|Quieren # además del cambio. No tienes ese dinero.
Você não tem esse valor.|You can't afford it.|No tienes ese dinero.
Eles aceitaram subir para #|They raised it to #|Aceptaron subir a #
Eles desistiram do negócio.|They walked away.|Se retiraron del negocio.
O negócio não é mais possível.|This deal is no longer possible.|El negocio ya no es posible.
Nenhum clube interessado agora, ou elenco curto demais.|No club interested now, or your squad is too small.|Ningún club interesado ahora, o plantilla demasiado corta.
As propostas chegam nas próximas horas|Offers will arrive in the next hours|Las ofertas llegan en las próximas horas
Fechado! # chega em #|Done! # arrives in #|¡Cerrado! # llega en #
Fechado! # sai em #|Done! # leaves in #|¡Cerrado! # sale en #
Chegou|Arrived|Llegó
Chega em|Arrives in|Llega en
Saiu|Left|Salió
# chegou|# arrived|# llegó
# saiu|# left|# salió
# não veio. Dinheiro devolvido|# didn't come. Money returned|# no vino. Dinero devuelto
# não saiu|# stayed|# no salió
Vendido:|Sold:|Vendido:
Vendido: #|Sold: #|Vendido: #
Ele não está mais no jogo.|He is no longer in the game.|Ya no está en el juego.
Artilharia|Top scorers|Goleadores
Artilheiro|Top scorer|Goleador
Ninguém marcou ainda.|No goals yet.|Nadie marcó aún.
Ainda sem notícias.|No news yet.|Aún sin noticias.
Ainda sem notícias dos amigos.|No news from friends yet.|Aún sin noticias de amigos.
T|S|T
Melhor jogador|Best player|Mejor jugador
O histórico começa no fim da primeira temporada.|History starts after the first season.|El historial empieza al final de la primera temporada.
País|Country|País
Divisão|Division|División
Posição no país|Country rank|Puesto en el país
Maiores rivais|Biggest rivals|Mayores rivales
Rival|Rival|Rival
Transferências|Transfers|Traspasos
em troca|in a swap|en un cambio
Troféus|Trophies|Trofeos
Sua primeira taça vem aí|Your first cup is coming|Tu primera copa está por llegar
Recordes|Records|Récords
Maior vitória|Biggest win|Mayor victoria
Jogos sem perder|Unbeaten games|Partidos sin perder
Vitórias|Wins|Victorias
Empates|Draws|Empates
Derrotas|Losses|Derrotas
Vitória|Win|Victoria
Empate|Draw|Empate
Derrota|Loss|Derrota
Títulos|Titles|Títulos
Temporada #|Season #|Temporada #
Forma|Shape|Forma
Caixa|Money|Caja
Craque do jogo|Man of the match|Mejor del partido
Bem-vindo de volta!|Welcome back!|¡Bienvenido de nuevo!
Jogando o que você perdeu…|Playing what you missed…|Jugando lo que te perdiste…
Continuar|Continue|Continuar
Muito bem|Well done|Muy bien
Entendi|Got it|Entendido
Acesso conquistado!|Promoted!|¡Ascenso conseguido!
Rebaixado|Relegated|Descendido
Próxima temporada: #ª divisão|Next season: Division #|Próxima temporada: #.ª división
Campeão do país|National champion|Campeón del país
Quem mais evoluiu|Most improved|Quien más creció
Novos da base|New from academy|Nuevos de la cantera
Nova temporada|New season|Nueva temporada
Pré-temporada|Pre-season|Pretemporada
Campeão da Copa Cap!|Cap! Cup champions|Campeón de la Copa Cap!
Campeão da semana!|Champion of the week!|¡Campeón de la semana!
Campeão da semana: +#|Weekly champion: +#|Campeón de la semana: +#
Liga com amigos|League with friends|Liga con amigos
3 rodadas por dia|3 rounds a day|3 jornadas al día
Entrar com Google|Sign in with Google|Entrar con Google
Criar liga|Create league|Crear liga
Criar|Create|Crear
Tenho código|I have a code|Tengo código
Crie uma liga e chame os amigos|Create a league and invite friends|Crea una liga e invita a tus amigos
Entre com Google para ver os amigos|Sign in with Google to see friends|Entra con Google para ver a tus amigos
Chamar amigos|Invite friends|Invitar amigos
Código|Code|Código
Próxima rodada em|Next round in|Próxima jornada en
Próxima rodada às #h|Next round at #:00|Próxima jornada a las #h
Falta 1 amigo para começar|1 more friend to start|Falta 1 amigo para empezar
Última rodada|Last round|Última jornada
Ranking geral|Overall ranking|Ranking general
Sair da liga|Leave league|Salir de la liga
Sair da liga?|Leave the league?|¿Salir de la liga?
Sair|Leave|Salir
Ficar|Stay|Quedarme
Nome da liga|League name|Nombre de la liga
Liga do #|#'s league|Liga de #
Entrar na liga|Join league|Entrar en la liga
Entrar|Join|Entrar
Liga criada! Chame os amigos.|League created! Invite your friends.|¡Liga creada! Invita a tus amigos.
Você entrou na liga!|You joined the league!|¡Entraste en la liga!
Código não encontrado|Code not found|Código no encontrado
Esta liga está cheia|This league is full|Esta liga está llena
O código tem 6 letras ou números|The code has 6 letters or numbers|El código tiene 6 letras o números
No máximo # ligas|# leagues at most|Máximo # ligas
A liga ainda não foi liberada, ou você não participa dela.|League not available, or you are not in it.|La liga no está disponible, o no participas en ella.
Sem conexão. Tente de novo.|No connection. Try again.|Sin conexión. Inténtalo de nuevo.
Tentar de novo|Try again|Intentar de nuevo
Abrindo…|Opening…|Abriendo…
entrou na liga|joined the league|entró en la liga
subiu para a #ª divisão|went up to Division #|subió a #.ª división
caiu para a #ª divisão|went down to Division #|bajó a #.ª división
ganhou um título!|won a title!|¡ganó un título!
ficou mais forte: #|got stronger: #|se hizo más fuerte: #
Não consegui criar a liga.|Could not create the league.|No pude crear la liga.
Não consegui entrar na liga.|Could not join the league.|No pude entrar en la liga.
Não consegui sair agora.|Could not leave now.|No pude salir ahora.
Não consegui enviar agora.|Could not send now.|No pude enviar ahora.
Dar opinião|Give feedback|Dar opinión
Sua opinião|Your feedback|Tu opinión
O que confundiu? O que faltou?|What was confusing? What is missing?|¿Qué confundió? ¿Qué faltó?
Enviar|Send|Enviar
Obrigado! Recebido.|Thank you! Received.|¡Gracias! Recibido.
Instalar no celular|Install on phone|Instalar en el móvil
Cap! na tela inicial|Cap! on your home screen|Cap! en tu pantalla de inicio
Toque em|Tap|Toca
Toque no|Tap the|Toca el
no navegador|in the browser|en el navegador
Adicionar à Tela de Início|Add to Home Screen|Añadir a pantalla de inicio
Renovar contratos sozinho: sim|Auto-renew contracts: on|Renovar contratos solo: sí
Renovar contratos sozinho: não|Auto-renew contracts: off|Renovar contratos solo: no
Claro ou escuro|Light or dark|Claro u oscuro
Conta Google: conectada|Google account: connected|Cuenta Google: conectada
Conta Google|Google account|Cuenta Google
Idioma|Language|Idioma
Começar de novo|Start over|Empezar de nuevo
Apagar tudo?|Erase everything?|¿Borrar todo?
Seu time e todas as temporadas serão perdidos. Não dá para desfazer.|Your team and all seasons will be lost. This can't be undone.|Perderás tu equipo y todas las temporadas. No se puede deshacer.
Apagar|Erase|Borrar
Não|No|No
Avisos|Alerts|Avisos
Avisos: ligados|Alerts: on|Avisos: activados
Avisos: desligados|Alerts: off|Avisos: desactivados
Avisos ligados|Alerts on|Avisos activados
Avisos desligados|Alerts off|Avisos desactivados
Copa, treino e prêmios|Cup, training and prizes|Copa, entreno y premios
Ativar|Turn on|Activar
Seu jogo começa em 5 minutos.|Your game starts in 5 minutes.|Tu partido empieza en 5 minutos.
Sua esmeralda está esperando.|Your emerald is waiting.|Tu esmeralda te espera.
Você já pode trocar quem está treinando.|You can now swap who is training.|Ya puedes cambiar quién entrena.
Mercado: hoje as trocas valem na hora.|Market: today moves happen right away.|Mercado: hoy los cambios valen al momento.
Liga dos amigos|Friends league|Liga de amigos
Saiu a rodada de hoje. Veja a tabela!|Today's round is in. See the table!|Salió la jornada de hoy. ¡Mira la tabla!
Ganhe com vitórias, missões, acesso e títulos.|Earn them with wins, missions, promotion and titles.|Gánalas con victorias, misiones, ascensos y títulos.
Pacotes|Packs|Paquetes
Em breve|Coming soon|Próximamente
Editar clube|Edit club|Editar club
Editar nome e cores|Edit name and colors|Editar nombre y colores
Muda só neste aparelho.|Changes only on this device.|Cambia solo en este aparato.
Nome|Name|Nombre
Cidade|City|Ciudad
Escudo|Crest|Escudo
Uniforme|Kit|Uniforme
Usar|Use|Usar
Salvar|Save|Guardar
Cor 1|Color 1|Color 1
Cor 2|Color 2|Color 2
Cor #|Color #|Color #
Cor principal|Main color|Color principal
Segunda cor|Second color|Segundo color
Formato|Shape|Forma
Desenho|Pattern|Diseño
Símbolo|Symbol|Símbolo
Liso|Plain|Liso
Listras|Stripes|Rayas
Faixas|Hoops|Franjas
Faixa|Band|Banda
Metade|Half|Mitad
Diagonal|Sash|Diagonal
Aros|Rings|Aros
Círculo|Circle|Círculo
Quadrado|Square|Cuadrado
Losango|Diamond|Rombo
Hexágono|Hexagon|Hexágono
Pontudo|Pointed|Puntiagudo
Divisa|Chevron|Cheurón
@Bola|Ball|Balón
@Coroa|Crown|Corona
@Cruz|Cross|Cruz
@Estrela|Star|Estrella
@Montanha|Mountain|Montaña
@Onda|Wave|Ola
@Raio|Lightning|Rayo
@Sol|Sun|Sol
@Folha|Leaf|Hoja
@Torre|Tower|Torre
Crie seu time|Create your team|Crea tu equipo
Seu time|Your team|Tu equipo
Sortear|Random|Al azar
Montar escudo|Build crest|Crear escudo
Começar a jogar|Start playing|Empezar a jugar
Já tenho um time (Google)|I already have a team (Google)|Ya tengo un equipo (Google)
Preencha o nome e a cidade.|Enter the name and city.|Completa el nombre y la ciudad.
Criando 196 clubes…|Creating 196 clubs…|Creando 196 clubes…
Bem-vindo, #!|Welcome, #!|¡Bienvenido, #!
# vaga livre|# free spot|# puesto libre
# vagas livres|# free spots|# puestos libres
Escalar|Pick|Alinear
Detalhes|Details|Detalles
Pular abertura|Skip intro|Saltar intro
GOL!|GOAL!|¡GOL!
, #, desde a temporada #.|, #, since season #.|, #, desde la temporada #.
Jogador|Player|Jugador
Computador|Computer|Computadora
Resumo a cada 3 horas|Summary every 3 hours|Resumen cada 3 horas
Resumo dos jogos|Match summary|Resumen de partidos
Último jogo|Last match|Último partido
Liga dos amigos|Friends league|Liga de amigos
Copa, treino e prêmios|Cup, training and prizes|Copa, entreno y premios
Libere os avisos nos ajustes do celular.|Allow alerts in your phone settings.|Permite los avisos en los ajustes del móvil.
Proposta nova|New offer|Oferta nueva
# propostas novas|# new offers|# ofertas nuevas
# oferece # por #|# offer # for #|# ofrece # por #
# quer trocar por #|# want to swap for #|# quiere cambiar por #
{n} entrou na liga|{n} joined the league|{n} entró en la liga
{n} saiu da liga|{n} left the league|{n} salió de la liga
{n} assumiu a liderança|{n} took the lead|{n} tomó el liderato
Você assumiu a liderança!|You took the lead!|¡Tomaste el liderato!
Montar|Build|Crear
Pronto|Done|Listo
Escolher formação|Choose formation|Elegir formación
Próximo rival|Next rival|Próximo rival
Ver a melhor|Show the best|Ver la mejor
Chance de vencer este jogo.|Chance to win this game.|Probabilidad de ganar este partido.
Suas vitórias contra #.|Your wins against #.|Tus victorias contra #.
# de #|# of #|# de #
Faltam esmeraldas.|Not enough emeralds.|Faltan esmeraldas.
Próximo: #|Next: #|Próximo: #
Entre com Google|Sign in with Google|Entra con Google
Seu time fica salvo e abre em outro celular.|Your team is saved and opens on any phone.|Tu equipo queda guardado y se abre en otro móvil.
Ligue os avisos|Turn on alerts|Activa los avisos
Ligar avisos|Turn on|Activar
Agora não|Not now|Ahora no
#, #, #ª divisão|#, #, Division #|#, #, #.ª división
Chegou # em troca #|In: # in a swap #|Llegó # en un cambio #
Saiu # em troca #|Out: # in a swap #|Salió # en un cambio #
Chegou # em troca|In: # in a swap|Llegó # en un cambio
Saiu # em troca|Out: # in a swap|Salió # en un cambio
Chegou #|In: #|Llegó #
Saiu #|Out: #|Salió #
$ # mi|$ #M|$ # M
Imagem salva|Image saved|Imagen guardada
Não consegui criar a imagem.|Could not create the image.|No pude crear la imagen.
Bem-vindo!|Welcome!|¡Bienvenido!
Joga|Plays|Juega
sozinho|by itself|solo
a cada 30 min|every 30 min|cada 30 min
botão verde|green button|botón verde
Suba até a|Climb to|Sube hasta
1ª divisão|Division 1|1.ª división
Vamos lá|Let's go|Vamos
Escolha sua liga|Choose your league|Elige tu liga
# divisões|# divisions|# divisiones
Voltar|Back|Volver
Salvo na nuvem|Saved to the cloud|Guardado en la nube
Conectado|Connected|Conectado
Conectado: seu time está salvo na nuvem|Connected: your team is saved to the cloud|Conectado: tu equipo está guardado en la nube
Conectado, mas não consegui salvar na nuvem.|Connected, but could not save to the cloud.|Conectado, pero no pude guardar en la nube.
Salvar agora|Save now|Guardar ahora
Sair da conta|Sign out|Cerrar sesión
Global|Global|Global
Mensagem|Message|Mensaje
Entre com Google para conversar|Sign in with Google to chat|Entra con Google para chatear
Mande a primeira mensagem|Send the first message|Envía el primer mensaje
Regras e bloqueados|Rules and blocked|Reglas y bloqueados
Regras do chat|Chat rules|Reglas del chat
Respeite todo mundo|Respect everyone|Respeta a todos
Sem ofensa, ódio ou conteúdo sexual|No insults, hate or sexual content|Sin insultos, odio ni contenido sexual
Sem telefone, endereço ou links|No phone numbers, addresses or links|Sin teléfonos, direcciones ni enlaces
Toque na mensagem para bloquear ou denunciar|Tap a message to block or report|Toca un mensaje para bloquear o denunciar
Bloqueados|Blocked|Bloqueados
Desbloquear|Unblock|Desbloquear
Desbloqueado|Unblocked|Desbloqueado
Aceito as regras|I accept the rules|Acepto las reglas
Denunciar|Report|Denunciar
Bloquear|Block|Bloquear
Apagar mensagem|Delete message|Borrar mensaje
Mensagem apagada|Message deleted|Mensaje borrado
Banir do chat|Ban from chat|Expulsar del chat
Banido do chat|Banned from chat|Expulsado del chat
Bloqueado. Você não vê mais as mensagens dele.|Blocked. You won't see their messages anymore.|Bloqueado. Ya no verás sus mensajes.
Denúncia enviada. A mensagem sumiu para você.|Report sent. The message is hidden for you.|Denuncia enviada. El mensaje ya no se te muestra.
Não consegui apagar agora.|Couldn't delete right now.|No se pudo borrar ahora.
Espere um pouquinho|Wait a moment|Espera un momento
Mensagem não enviada. Espere um pouco.|Message not sent. Wait a moment.|Mensaje no enviado. Espera un poco.
O chat ainda não foi liberado para esta conta.|Chat isn't available for this account yet.|El chat aún no está disponible para esta cuenta.
Converse com outros técnicos|Talk to other managers|Habla con otros entrenadores
Chat|Chat|Chat
Chat da Copa|Cup chat|Chat de la Copa
Chat da Liga|League chat|Chat de la Liga
Chat dos Amigos|Friends chat|Chat de Amigos
Excluir conta|Delete account|Eliminar cuenta
Excluir conta?|Delete account?|¿Eliminar la cuenta?
Apaga da nuvem seu time salvo, suas ligas de amigos e seu login. Não dá para desfazer.|Deletes your cloud save, your friends leagues and your sign-in. This can't be undone.|Borra de la nube tu equipo guardado, tus ligas de amigos y tu acceso. No se puede deshacer.
O Google vai pedir para você entrar de novo.|Google will ask you to sign in again.|Google te pedirá que inicies sesión otra vez.
Manter conta|Keep account|Mantener cuenta
Excluindo…|Deleting…|Eliminando…
Conta excluída. O time continua só neste aparelho.|Account deleted. Your team stays on this device only.|Cuenta eliminada. El equipo sigue solo en este dispositivo.
Não consegui excluir agora. Tente de novo.|Couldn't delete right now. Try again.|No se pudo eliminar ahora. Inténtalo de nuevo.
Seu time é salvo na nuvem a cada poucos minutos.|Your team is saved to the cloud every few minutes.|Tu equipo se guarda en la nube cada pocos minutos.
Você saiu. O time continua neste aparelho.|Signed out. The team stays on this device.|Saliste. El equipo sigue en este aparato.
Qual time você quer usar?|Which team do you want to use?|¿Qué equipo quieres usar?
Já existe um time salvo na sua conta Google. O outro será substituído.|There is already a team in your Google account. The other one will be replaced.|Ya hay un equipo en tu cuenta Google. El otro será reemplazado.
Da conta: #|From account: #|De la cuenta: #
Deste aparelho: #|From this device: #|De este aparato: #
Manter meu time|Keep my team|Mantener mi equipo
Nada foi trocado. Entre de novo para escolher.|Nothing changed. Sign in again to choose.|Nada cambió. Entra de nuevo para elegir.
Time carregado da sua conta|Team loaded from your account|Equipo cargado de tu cuenta
Não consegui abrir o jogo salvo.|Could not open the saved game.|No pude abrir la partida guardada.
Não consegui acessar a nuvem. O jogo segue salvo no aparelho.|Could not reach the cloud. The game is still saved on the device.|No pude acceder a la nube. El juego sigue guardado en el aparato.
Não consegui entrar com o Google (#|Could not sign in with Google (#|No pude entrar con Google (#
Não consegui salvar na nuvem.|Could not save to the cloud.|No pude guardar en la nube.
Não consegui salvar neste aparelho.|Could not save on this device.|No pude guardar en este aparato.
O login com Google funciona só no site do jogo.|Google sign-in works only on the game's site.|El acceso con Google funciona solo en el sitio del juego.
Bola rolando!|Kick-off!|¡Rueda el balón!
Fim|Full time|Final
Pular|Skip|Saltar
Som|Sound|Sonido
Voltar ao jogo|Back to game|Volver al partido
Quem sai? (#)|Who goes off? (#)|¿Quién sale? (#)
Quem entra? (#)|Who comes on? (#)|¿Quién entra? (#)
Campo com a partida em andamento|Pitch with the match in progress|Campo con el partido en juego
(# x # nos pênaltis)|(# x # on penalties)|(# x # en penaltis)
Velocidade|Speed|Velocidad
Mais|More|Más
#: de # para #|#: from # to #|#: de # a #
Mais opções|More options|Más opciones
Jogue comigo no Cap! Código da liga: #|Play Cap! with me. League code: #|Juega conmigo a Cap! Código de la liga: #
Testa meu jogo de futebol, o Cap!? Leva 1 minuto para criar seu time:|Try my soccer game, Cap!? It takes 1 minute to create your team:|¿Pruebas mi juego de fútbol, Cap!? Crear tu equipo lleva 1 minuto:
`;
const ix={en:1,es:2}[lang],E=new Map,P=[];
if(ix)for(const l of D.split('\n')){const a=l.split('|');if(!a[ix])continue;if(a[0].includes('#'))P.push([RegExp('^'+a[0].split('#').map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('(.+?)')+'$'),a[ix]]);else if(!E.has(a[0]))E.set(a[0],a[ix])}
P.sort((a,b)=>b[0].source.length-a[0].source.length);
const ord=n=>{const v=n%100;return n+(v>10&&v<14?'th':['th','st','nd','rd'][n%10]||'th')};
export const missed=new Set;
// Traduz um texto inteiro. Sem tradução, devolve o original.
export function tr(s,at){
  if(!ix||!s||!/[A-Za-zÀ-ú]/.test(s))return s;const m=s.match(/^(\s*)([^]*?)(\s*)$/),t=m[2].replace(/\s+/g,' ');const one=x=>{if(at&&E.has('@'+x))return E.get('@'+x);
    if(E.has(x))return E.get(x);for(const[r,o]of P){const g=(!x.includes(' · ')||r.source.includes(' · '))&&x.match(r);if(g){let i=1;return o.replace(/#o?/g,k=>{const v=g[i++];return k==='#o'?ord(+v):E.get(v)??(v===x?v:one(v)??v)})}}return null};
  let o=one(t);if(o===null&&t.includes(' · '))o=t.split(' · ').map(x=>one(x)??x).join(' · ');if(o===null){if(missed.size<500)missed.add(t);return s}return m[1]+o+m[3]}
const AT=['aria-label','placeholder','title'];
function walk(n){if(n.nodeType===3){const v=tr(n.data);if(v!==n.data)n.data=v;return}if(n.nodeType!==1||/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName)||n.dataset.raw!==undefined)return;for(const a of AT)if(n.hasAttribute(a)){const q=n.getAttribute(a),v=tr(q,1);if(v!==q)n.setAttribute(a,v)}for(const c of n.childNodes)walk(c)}
// Observa a página e traduz o que entra, antes de ser desenhado.
export function start(){document.documentElement.lang=LOC;if(!ix)return;const o=new MutationObserver(L=>{o.disconnect();for(const m of L)m.type==='characterData'?walk(m.target):m.addedNodes.forEach(walk);on()}),on=()=>o.observe(document.body,{childList:true,subtree:true,characterData:true});walk(document.body);on()}
