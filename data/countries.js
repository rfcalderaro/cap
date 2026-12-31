// Clubes no formato "Nome|Cidade|porte da cidade (1-3)". Tudo inventado; só as cidades são reais.
const C = s => s.trim().split('\n').map(l => { const [name, city, size] = l.trim().split('|'); return { name, city, size: +size }; });
const W = s => s.trim().split(/\s*,\s*/);
export const COUNTRIES = {
BR: { name:{pt:'Brasil',en:'Brazil'}, divs:4, level:0, money:1, nick:.22, clubs:C(`
Garoa|São Paulo|3
Viaduto|São Paulo|3
Maré Alta|Rio de Janeiro|3
Bondinho|Rio de Janeiro|3
Serra Azul|Belo Horizonte|3
Minério|Belo Horizonte|3
Minuano|Porto Alegre|3
Chimarrão|Porto Alegre|3
Pinhão|Curitiba|3
Geada|Curitiba|2
Dendê|Salvador|3
Farol Baiano|Salvador|3
Jangada|Fortaleza|3
Ventania|Fortaleza|2
Manguezal|Recife|3
Passo do Frevo|Recife|2
Igarapé|Manaus|2
Pororoca|Belém|2
Candango|Brasília|3
Ipê Amarelo|Goiânia|2
Pantaneiro|Cuiabá|2
Tuiuiú|Campo Grande|2
Cais Velho|Santos|2
Trilhos|Campinas|2
Canavial|Ribeirão Preto|2
Ilhéu|Florianópolis|2
Babaçu|São Luís|2
Cajuína|Teresina|2
Falésia|Natal|2
Sanfona|Campina Grande|1
Sol Nascente|João Pessoa|2
Lagoa Clara|Maceió|2
Caranguejo|Aracaju|1
Moqueca|Vitória|2
Girassol|Palmas|1
Seringal|Rio Branco|1
Barranco|Porto Velho|1
Lavrado|Boa Vista|1
Marco Zero|Macapá|1
Tear|Blumenau|1
Engrenagem|Joinville|2
Parreiral|Caxias do Sul|2
Cafezal|Londrina|2
Vitral|Maringá|1
Cataratas|Foz do Iguaçu|1
Zebu|Uberaba|1
Pequizeiro|Uberlândia|2
Tropeiro|Sorocaba|2
Aviador|São José dos Campos|2
Boiadeiro|Barretos|1
Estaleiro|Niterói|2
Neblina|Petrópolis|1
Casarão|Ouro Preto|1
Carranca|Juazeiro|1
Barro Vivo|Caruaru|1
Umbuzeiro|Petrolina|1`),
first:W(`Caio, Davi, Igor, Renan, Murilo, Breno, Otávio, Luan, Vitor, Danilo, Wesley, Jonas, Heitor, Ítalo, Samuel, Ruan, Alan, Kauê, Matheus, Iago, Tales, Nathan, Yuri, Enzo, Cauã, Rafael, Diego, Éverton, Marcos, André, Fabrício, Gustavo, Leandro, Maicon, Natanael, Pedro, Raí, Sandro, Thiago, Ubiratan, Valdir, William, Zeca, Anderson, Bruno, Cícero, Douglas, Elias, Francisco, Gilson, Hélio, Ivan, João, Kelvin, Lucas, Moisés, Nilton, Osmar, Paulo, Robson`),
last:W(`Araújo, Barreto, Cardoso, Dantas, Esteves, Fontes, Guedes, Holanda, Ibiapina, Jardim, Lacerda, Macedo, Nogueira, Paixão, Queiroz, Rezende, Sampaio, Teles, Uchoa, Vilela, Xavier, Zanini, Amaral, Bastos, Coelho, Duarte, Evangelista, Falcão, Goulart, Junqueira, Lemos, Moura, Neves, Peixoto, Quadros, Rangel, Saldanha, Tavares, Valença, Alencar, Brandão, Camargo, Diniz, Farias, Gusmão, Leal, Meireles, Novaes, Pacheco, Ramalho, Salgado, Teixeira, Viana, Aragão, Bezerra, Caldas, Delgado, Fagundes, Galvão, Lisboa, Matos, Noronha, Padilha, Rosário, Sena, Toledo, Vargas, Abreu, Borges, Chaves, Damasceno, Freitas, Godoy, Lira, Marinho, Nunes, Pires, Rocha, Siqueira, Trindade`),
nicks:W(`Tico, Biro, Foguinho, Pipoca, Canhoto, Cabeça, Gringo, Bolacha, Mosquito, Fubá, Pardal, Sorriso, Graveto, Trovão, Miúdo, Farofa, Paçoca, Relâmpago, Cuíca, Batata, Tatu, Bugalu, Mineirinho, Capixaba, Potiguar, Paraíba, Sergipano, Goiano, Acreano, Gaúcho`) },

EN: { name:{pt:'Inglaterra',en:'England'}, divs:2, level:7, money:1.9, clubs:C(`
London Lanterns|London|3
Thames Foundry|London|3
Camden Larks|London|3
Greenwich Meridian|London|3
Manchester Looms|Manchester|3
Irwell Ravens|Manchester|3
Liverpool Tides|Liverpool|3
Mersey Beacon|Liverpool|3
Birmingham Anvils|Birmingham|3
Leeds Heather|Leeds|3
Tyne Bridges|Newcastle|3
Sheffield Steelyard|Sheffield|2
Bristol Kites|Bristol|2
Nottingham Lace|Nottingham|2
Leicester Weavers|Leicester|2
Solent Mariners|Southampton|2
Portsmouth Gulls|Portsmouth|2
Brighton Pebbles|Brighton|2
Norwich Windmills|Norwich|2
Hull Trawlers|Hull|2
Stoke Kilns|Stoke-on-Trent|2
Derby Millstone|Derby|2
Plymouth Sails|Plymouth|1
York Minstrels|York|1
Oxford Quills|Oxford|1
Cambridge Punters|Cambridge|1
Exeter Moorland|Exeter|1
Lincoln Spires|Lincoln|1`),
first:W(`Oliver, Harry, Jack, George, Alfie, Charlie, Archie, Freddie, Toby, Callum, Lewis, Nathan, Elliot, Rhys, Connor, Dylan, Ethan, Finley, Harvey, Isaac, Jamie, Kieran, Liam, Mason, Noah, Owen, Reece, Sam, Theo, Tyler, Will, Zach, Aaron, Ben, Curtis, Dominic, Edward, Gareth, Hugo, Joel, Kyle, Louis, Max, Nigel, Patrick, Ross, Scott, Stuart, Tom, Wesley`),
last:W(`Ashworth, Barlow, Cartwright, Dunmore, Eastwood, Fairclough, Garside, Hathaway, Ingram, Jessop, Kershaw, Langley, Marsden, Norwood, Oakley, Pemberton, Quimby, Radcliffe, Stanhope, Thackeray, Underhill, Vickers, Whitlock, Yardley, Aldridge, Blackwood, Colton, Draycott, Elmsworth, Farnham, Greaves, Holloway, Ackroyd, Birchall, Clegg, Dawlish, Entwistle, Fenwick, Goddard, Haigh, Ibbotson, Kirkby, Loxley, Merrick, Nuttall, Ormerod, Prescott, Rigby, Shuttleworth, Tattersall, Wainwright, Wetherby, Bancroft, Copeland, Denholm, Hargreave, Lockwood, Middleton, Pickering, Thornbury`) },

ES: { name:{pt:'Espanha',en:'Spain'}, divs:2, level:6, money:1.6, clubs:C(`
Farolas de Madrid|Madrid|3
Manzanares Azul|Madrid|3
Castizos|Madrid|3
Mosaico de Barcelona|Barcelona|3
Rambla Marina|Barcelona|3
Naranjos de Valencia|Valencia|3
Turia Viva|Valencia|2
Giralda Roja|Sevilla|3
Azahar de Sevilla|Sevilla|3
Ría de Bilbao|Bilbao|3
Cierzo de Zaragoza|Zaragoza|2
Espeto de Málaga|Málaga|2
Molinos de Toledo|Toledo|1
Concha Blanca|San Sebastián|2
Sidreros de Gijón|Gijón|2
Niebla de Oviedo|Oviedo|2
Faro del Norte|Vigo|2
Orballo|La Coruña|2
Pucela Dorada|Valladolid|2
Huerta de Murcia|Murcia|2
Palmeral de Elche|Elche|1
Salinas de Alicante|Alicante|2
Granados de la Alhambra|Granada|2
Mezquita Verde|Córdoba|2
Levante de Tarifa|Cádiz|1
Volcán de Tenerife|Tenerife|1
Ensaimada|Palma|1
Encierro de Navarra|Pamplona|1`),
first:W(`Álvaro, Adrián, Borja, Carlos, Daniel, Emilio, Fermín, Gonzalo, Hugo, Iker, Javier, Kike, Lorenzo, Manuel, Nacho, Óscar, Pablo, Quique, Rubén, Sergio, Tomás, Unai, Víctor, Xabier, Yago, Aitor, Bruno, César, Dani, Enrique, Fabián, Guillermo, Héctor, Ismael, Jaime, Koldo, Lucas, Marcos, Nicolás, Omar, Pau, Raúl, Santi, Teo, Urko, Vicente, Arnau, Gorka, Joan, Mikel`),
last:W(`Aranda, Belmonte, Carrasco, Dávila, Echeverría, Fuentes, Gallardo, Herrero, Ibarra, Jurado, Lozano, Medrano, Navarrete, Olmedo, Pastor, Quintana, Robledo, Salcedo, Tejada, Urrutia, Valverde, Yuste, Zamora, Alarcón, Bermejo, Cortijo, Donaire, Escudero, Frutos, Garrido, Hinojosa, Izquierdo, Lizarazu, Montero, Nieto, Ochoa, Palacios, Quirós, Rebollo, Sotomayor, Trujillo, Ugarte, Velasco, Zubiri, Arrieta, Balaguer, Cifuentes, Duran, Espinosa, Ferrer, Goicoechea, Llorente, Mondragón, Noguera, Orozco, Peñalver, Rosales, Serrano, Tormo, Villalba`) },

IT: { name:{pt:'Itália',en:'Italy'}, divs:2, level:5, money:1.45, clubs:C(`
Guglia Milano|Milano|3
Navigli|Milano|3
Colonne Romane|Roma|3
Sampietrini|Roma|3
Officina Torino|Torino|3
Portici Torino|Torino|3
Vesuvio Rosso|Napoli|3
Golfo di Napoli|Napoli|3
Ponti d'Arno|Firenze|2
Lanterna Blu|Genova|2
Portolani|Genova|2
Due Torri|Bologna|2
Gondolieri|Venezia|2
Balcone Verona|Verona|2
Trulli di Puglia|Bari|2
Zagara Palermo|Palermo|2
Etna Nera|Catania|2
Nuraghe|Cagliari|2
Bora Trieste|Trieste|1
Acciaio Terni|Terni|1
Mura di Lucca|Lucca|1
Contrada Siena|Siena|1
Violini Cremona|Cremona|1
Mosaici Ravenna|Ravenna|1
Sassi di Matera|Matera|1
Armaioli Brescia|Brescia|2
Città Alta|Bergamo|2
Prosciutto Parma|Parma|2`),
first:W(`Alessio, Bruno, Carlo, Davide, Edoardo, Fabio, Giacomo, Ivan, Jacopo, Lorenzo, Matteo, Nicolò, Orlando, Pietro, Riccardo, Simone, Tommaso, Umberto, Valerio, Andrea, Bernardo, Cristian, Daniele, Elia, Filippo, Gabriele, Leonardo, Marco, Nino, Paolo, Renato, Samuele, Tiziano, Ugo, Vincenzo, Antonio, Claudio, Dario, Enrico, Franco, Gianluca, Luca, Manuel, Raffaele, Salvatore, Stefano, Achille, Emanuele, Mirko, Saverio`),
last:W(`Albanese, Bellandi, Castaldo, D'Amico, Esposti, Ferrante, Galli, Incerti, Lombardi, Marchetti, Negrini, Orsini, Pellegrino, Quaranta, Ricciardi, Santoro, Tedesco, Ubaldi, Valenti, Zanetta, Amoruso, Bonfanti, Caruso, De Santis, Fontana, Gentilini, Lazzari, Mancuso, Nardone, Palumbo, Ruggeri, Sorrentino, Testa, Venturi, Zuccari, Barone, Colombari, Donadel, Fabbri, Grassi, Leone, Morandi, Nobili, Parisi, Rinaldi, Serra, Tarantino, Vitale, Bassani, Cavalli, Damiani, Falcone, Gallo, Longhi, Martelli, Olivieri, Piras, Sartori, Tosi, Villani`) },

DE: { name:{pt:'Alemanha',en:'Germany'}, divs:2, level:5, money:1.5, clubs:C(`
Spreeadler Berlin|Berlin|3
Linden Berlin|Berlin|3
Isarwelle München|München|3
Föhn München|München|3
Hafenlicht Hamburg|Hamburg|3
Elbmöwen Hamburg|Hamburg|3
Domspitze Köln|Köln|3
Mainturm Frankfurt|Frankfurt|3
Neckarstern Stuttgart|Stuttgart|2
Kohlenglut Dortmund|Dortmund|3
Zeche Essen|Essen|2
Rheinkiesel Düsseldorf|Düsseldorf|2
Messeturm Leipzig|Leipzig|2
Barockgold Dresden|Dresden|2
Stadtmusik Bremen|Bremen|2
Leinewelle Hannover|Hannover|2
Burgfalken Nürnberg|Nürnberg|2
Fuggertor Augsburg|Augsburg|2
Schwarzwald Freiburg|Freiburg|2
Quadrate Mannheim|Mannheim|2
Kaiserquelle Aachen|Aachen|1
Fjordwind Kiel|Kiel|1
Marzipan Lübeck|Lübeck|1
Hansekogge Rostock|Rostock|1
Turmblick Ulm|Ulm|1
Mosaik Trier|Trier|1
Buchdruck Mainz|Mainz|1
Skatblatt Altenburg|Altenburg|1`),
first:W(`Anton, Bastian, Christoph, Dominik, Emil, Felix, Georg, Hannes, Ingo, Jannik, Konrad, Lennart, Moritz, Niklas, Oskar, Paul, Robin, Sebastian, Tobias, Uwe, Valentin, Wolfgang, Alexander, Benedikt, Clemens, David, Erik, Florian, Gregor, Henrik, Jakob, Kilian, Linus, Marcel, Nils, Ole, Philipp, Rasmus, Simon, Till, Vincent, Yannick, Adrian, Björn, Carsten, Dennis, Elias, Fabian, Jonas, Lars`),
last:W(`Ackermann, Brandt, Clausen, Dietrich, Ebert, Falkner, Geiger, Hartwig, Imhoff, Jansen, Kessler, Lindner, Meissner, Neubauer, Oppermann, Pfeiffer, Reinhardt, Schilling, Thalmann, Ullrich, Vogt, Wegener, Zeller, Albers, Baumgart, Cordes, Dressler, Engelhardt, Friedrichs, Gerlach, Heller, Jahnke, Kaufmann, Lorenz, Marquardt, Nolte, Ostermann, Petersen, Riedel, Sommer, Trautmann, Urban, Voss, Winkler, Ziegler, Althaus, Bergmann, Dorn, Eichhorn, Fuhrmann, Grothe, Hoffmeister, Kranz, Lohmann, Mertens, Paulsen, Rademacher, Steinbach, Tiedemann, Wiesner`) },

FR: { name:{pt:'França',en:'France'}, divs:2, level:3, money:1.25, clubs:C(`
Réverbères de Paris|Paris|3
Bouquinistes|Paris|3
Canal Saint-Rémy|Paris|3
Calanques de Marseille|Marseille|3
Vieux Phare|Marseille|3
Traboules de Lyon|Lyon|3
Soyeux de Lyon|Lyon|3
Beffroi de Lille|Lille|2
Vignoble de Bordeaux|Bordeaux|2
Briques de Toulouse|Toulouse|2
Galets de Nice|Nice|2
Biscuits de Nantes|Nantes|2
Ardoise de Rennes|Rennes|2
Cigognes d'Alsace|Strasbourg|2
Garrigue|Montpellier|2
Coron de Lens|Lens|1
Passementiers|Saint-Étienne|2
Chartreuse de Grenoble|Grenoble|2
Goélands du Havre|Le Havre|2
Cathédrale de Reims|Reims|2
Moutarde de Dijon|Dijon|1
Mirabelle de Metz|Metz|1
Rade de Brest|Brest|1
Rade de Toulon|Toulon|2
Porcelaine de Limoges|Limoges|1
Volcans d'Auvergne|Clermont-Ferrand|1
Remparts d'Avignon|Avignon|1
Maquis de Bastia|Bastia|1`),
first:W(`Antoine, Baptiste, Clément, Damien, Étienne, Fabien, Gaëtan, Hugo, Ismaël, Julien, Kévin, Loïc, Maxime, Nicolas, Olivier, Pierre, Quentin, Romain, Sylvain, Théo, Ulysse, Valentin, Xavier, Yann, Adrien, Bastien, Corentin, Dorian, Émile, Florent, Guillaume, Henri, Jérémy, Léo, Mathieu, Noé, Pascal, Rémi, Simon, Thibault, Victor, Yacine, Amadou, Moussa, Ibrahim, Karim, Samir, Cédric, Jordan, Lucas`),
last:W(`Aubert, Beaumont, Chevallier, Delacourt, Estève, Fontaine, Garnier, Huchet, Imbert, Jacquemin, Lacombe, Marchand, Neuville, Oudin, Perrault, Quesnel, Renaudin, Sauvage, Tessier, Vasseur, Allard, Bonnet, Carpentier, Deschênes, Faucher, Girardot, Humbert, Joubert, Lefort, Maillard, Noblet, Pelletier, Rousselle, Savary, Thibaud, Valette, Bellanger, Roy, Dufour, Ferrand, Guérin, Lambert, Mercier, Poirier, Rivière, Sissako, Diakhaté, Konaré, Benhaddou, Mansouri, Vidal, Barbier, Colin, Dumas, Fleury, Gaillard, Hamelin, Leclerc, Morel, Prévost`) },

PT: { off:true, name:{pt:'Portugal',en:'Portugal'}, divs:2, level:1, money:1.05, clubs:C(`
Elétrico 28|Lisboa|3
Sete Colinas|Lisboa|3
Azulejo|Lisboa|3
Ribeira d'Ouro|Porto|3
Rabelos|Porto|3
Tripeiros do Cais|Porto|2
Minho Verde|Braga|2
Muralha Velha|Guimarães|2
Capa Negra|Coimbra|2
Ria e Sal|Aveiro|2
Moliceiros|Aveiro|1
Arrábida|Setúbal|2
Falésias do Sul|Faro|2
Amendoeira|Portimão|1
Templo de Évora|Évora|1
Cortiça|Portalegre|1
Laurissilva|Funchal|2
Levadas|Funchal|1
Hortênsia|Ponta Delgada|1
Pinhal do Rei|Leiria|1
Caldeirada|Peniche|1
Ondas da Nazaré|Nazaré|1
Lanifícios|Covilhã|1
Serra da Estrela|Guarda|1
Vinhateiros|Vila Real|1
Galo de Barro|Barcelos|1
Lenços de Viana|Viana do Castelo|1
Viriatos|Viseu|1`),
first:W(`Afonso, Bernardo, Cristóvão, Diogo, Eduardo, Filipe, Gonçalo, Henrique, Ivo, João, Leonel, Martim, Nuno, Orlando, Pedro, Quim, Rodrigo, Salvador, Tiago, Vasco, Xavier, Zé, António, Bento, Carlos, Duarte, Emanuel, Fábio, Guilherme, Hugo, Jaime, Luís, Manuel, Nelson, Paulo, Ricardo, Rui, Sérgio, Tomás, Vítor, Álvaro, Artur, David, Francisco, Jorge, José, Marco, Miguel, Simão, Telmo`),
last:W(`Abrantes, Baptista, Carvalhal, Domingues, Encarnação, Figueiredo, Gouveia, Henriques, Loureiro, Magalhães, Nóbrega, Oliveirinha, Pinhal, Quaresmeira, Ramires, Seabra, Taveira, Veloso, Azevedo, Botelho, Cabral, Covas, Espírito, Fonseca, Guerreiro, Leitão, Morgado, Norte, Pimentel, Rebelo, Semedo, Torrado, Vidigal, Antunes, Beirão, Cerqueira, Estrela, Frade, Gaspar, Lourenço, Mourinha, Nascimento, Paiva, Ribeirinho, Sequeira, Tomé, Vaz, Alves, Barroso, Calado, Dinis, Furtado, Garcês, Lopes, Mendonça, Portela, Roque, Simões, Valadares, Zagalo`) },

AR: { off:true, name:{pt:'Argentina',en:'Argentina'}, divs:2, level:0, money:.95, clubs:C(`
Bandoneón|Buenos Aires|3
Fileteado|Buenos Aires|3
Dársena Norte|Buenos Aires|3
Obelisco|Buenos Aires|3
Adoquines|Buenos Aires|3
Conventillo|Buenos Aires|2
Cuarteto de Córdoba|Córdoba|3
Sierras Chicas|Córdoba|2
Barrancas del Paraná|Rosario|3
Costanera|Rosario|2
Tilos de La Plata|La Plata|2
Diagonales|La Plata|2
Viento Zonda|Mendoza|2
Malbec|Mendoza|2
Zafra|Tucumán|2
Lapacho Rosado|Tucumán|2
Litoral Bravo|Santa Fe|2
Camalote|Santa Fe|2
Escollera|Mar del Plata|2
Nubes de Salta|Salta|2
Quebrada|Jujuy|1
Yerbatal|Posadas|1
Quebracho|Resistencia|1
Chamamé|Corrientes|1
Ballena Austral|Puerto Madryn|1
Pehuén|Neuquén|1
Fin del Mundo|Ushuaia|1
Dinosaurios|Trelew|1`),
first:W(`Agustín, Bautista, Ciro, Damián, Ezequiel, Facundo, Gastón, Hernán, Ignacio, Joaquín, Kevin, Leandro, Maximiliano, Nahuel, Octavio, Patricio, Ramiro, Santiago, Tobías, Ulises, Valentín, Walter, Alejo, Brian, Cristian, Darío, Elías, Franco, Germán, Horacio, Iván, Julián, Lautaro, Matías, Nicolás, Oscar, Pablo, Rodrigo, Sebastián, Thiago, Víctor, Axel, Bruno, Diego, Emanuel, Federico, Gonzalo, Juan, Marcelo, Tomás`),
last:W(`Acosta, Bustamante, Cabrera, Domínguez, Echague, Ferreyra, Giménez, Heredia, Insúa, Juárez, Ledesma, Maidana, Navarro, Oviedo, Peralta, Quiroga, Ríos, Sosa, Toledo, Urquiza, Villagra, Yáñez, Zárate, Altamirano, Benítez, Coronel, Duarte, Escalante, Funes, Godoy, Herrera, Iturbe, Leguizamón, Molina, Nievas, Ortega, Paredes, Roldán, Saravia, Tévez, Uriarte, Vera, Zalazar, Arce, Barrionuevo, Cáceres, Delfino, Espíndola, Farías, Gauna, Lencina, Miranda, Olivera, Páez, Rivero, Santillán, Torres, Vallejos, Bianchi, Marchesín`) },
};
