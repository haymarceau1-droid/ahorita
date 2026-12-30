/* ---------- Sécurité ----------
   Relevé des avis officiels. À relire régulièrement : changer RELEVE et les dates de SOURCES en même temps que les textes.
   Niveaux d'affichage : 0 aucune mise en garde propre à l'État, 1 prudence, 2 une partie de l'État est déconseillée, 3 déconseillé, 4 formellement déconseillé.
   'r' à la place de 2 : la partie visée est formellement déconseillée. */
const RELEVE='2026-12-30';
const SOURCES={fr:['France','la France','Ministère de l’Europe et des Affaires étrangères','https://www.diplomatie.gouv.fr/fr/information-par-pays/mexique/conseils-aux-voyageurs-securite','2026-12-04'],
us:['États-Unis','les États-Unis','Département d’État','https://travel.state.gov/en/international-travel/travel-advisories/mexico.html','2026-05-29'],
ca:['Canada','le Canada','Affaires mondiales Canada','https://travel.gc.ca/destinations/mexico','2026-12-03'],
uk:['Royaume-Uni','le Royaume-Uni','Foreign, Commonwealth and Development Office','https://www.gov.uk/foreign-travel-advice/mexico/warnings-and-insurance','2026-11-24'],
ho:['Homicides','l’INEGI','INEGI, institut statistique mexicain','https://www.inegi.org.mx/contenidos/saladeprensa/boletines/2026/edr/EDR2025-def_RR.pdf','2026-11-10']};
/* les mots de chaque pays, pour chaque niveau */
const MOTS={fr:{1:'Vigilance renforcée',2:'En partie déconseillé sauf raison impérative',r:'En partie formellement déconseillé',3:'Déconseillé sauf raison impérative',4:'Formellement déconseillé'},
us:{0:'Niveau 1 : précautions normales',1:'Niveau 2 : prudence accrue',3:'Niveau 3 : voyage à reconsidérer',4:'Niveau 4 : ne pas voyager'},
ca:{1:'Grande prudence',2:'En partie : éviter tout voyage non essentiel',3:'Éviter tout voyage non essentiel'},
uk:{0:'Pas de mise en garde propre à l’État',2:'En partie : seulement si c’est indispensable',3:'Seulement si c’est indispensable'}};
/* État : [nom, zone, homicides pour 100 000 habitants en 2025, France, États-Unis, Canada, Royaume-Uni] ; chaque avis : [niveau, précision] */
const ETATS={
QR:['Quintana Roo','se',28.9,[1,'Une attention particulière est demandée à Cancún, Playa del Carmen et Tulum, surtout dans les bars et les clubs. À Tulum, des extorsions par la police locale sont signalées.'],[1],[1],[0]],
YU:['Yucatán','se',2.5,[1],[0],[1],[0]],
CM:['Campeche','se',13.6,[1],[0],[1],[0]],
TB:['Tabasco','se',36.2,[1,'Villahermosa et sa périphérie sont citées.'],[1],[1],[0]],
CP:['Chiapas','se',7.3,[3,'Sauf Tuxtla Gutiérrez, San Cristóbal de las Casas et le site de Palenque, à rejoindre par la route 186 depuis Villahermosa. La route 199 entre San Cristóbal et Palenque est déconseillée.'],[3,'La zone frontalière du sud-est est interdite aux agents américains.'],[3,'Sauf Tuxtla Gutiérrez, San Cristóbal, la route à péage 190D qui les relie, et Palenque par la route 186.'],[2,'À moins de 40 km du Guatemala, et la route 199 vers Palenque.']],
OA:['Oaxaca','pa',20.0,[1,'La route 190 entre Oaxaca et Santo Domingo Tehuantepec est déconseillée sauf raison impérative.'],[1,'Oaxaca, Monte Albán, Puerto Escondido et Huatulco ne sont pas limités. L’isthme de Tehuantepec et la route 200 vers le Guerrero sont interdits aux agents américains.'],[1],[0]],
GR:['Guerrero','pa',39.5,[4,'Ixtapa-Zihuatanejo est en vigilance renforcée et Acapulco déconseillée sauf raison impérative, à condition d’y aller en avion.'],[4],[3,'Sauf Ixtapa-Zihuatanejo, en avion.'],[3,'Sauf Zihuatanejo et Ixtapa, en avion.']],
MC:['Michoacán','pa',32.2,['r','Le sud, d’Uruapan à la côte. Le sud-ouest est déconseillé sauf raison impérative. À Morelia, évitez la périphérie.'],[4],[3,'Sauf Morelia et Pátzcuaro.'],[3,'Sauf Morelia, Pátzcuaro et l’autoroute 15D.']],
CL:['Colima','pa',92.6,[4],[4],[3,'Sauf Manzanillo, en avion.'],[3,'Sauf Manzanillo, par avion ou par mer.']],
JA:['Jalisco','pa',16.1,[2,'Le sud-ouest et Los Altos. Puerto Vallarta est en vigilance renforcée, avec le conseil d’y aller en avion et de rester dans la zone hôtelière. Guadalajara n’est pas citée.'],[3,'Guadalajara, Puerto Vallarta et le lac de Chapala ne sont pas limités pour les agents américains.'],[2,'À moins de 50 km du Michoacán, sauf Mazamitla et une partie du lac de Chapala.'],[2,'Le sud du lac de Chapala jusqu’au Colima, et onze communes du nord.']],
NA:['Nayarit','pa',17.7,[3],[1],[2,'À moins de 20 km du Sinaloa et du Durango.'],[0]],
BS:['Basse-Californie du Sud','pa',24.8,[1],[1],[1],[0]],
DF:['Mexico (ville)','ce',8.9,[2,'Seulement quelques quartiers au nord et au nord-est du Zócalo, dont Tepito, Morelos et Lagunilla. Le reste de la ville est en vigilance renforcée.'],[1],[1],[0]],
MX:['État de Mexico','ce',14.7,[2,'Toluca, et plusieurs communes de la banlieue à éviter, dont Ecatepec, Naucalpan, Nezahualcóyotl et Tlalnepantla. Teotihuacán ne pose pas de problème sur place, mais la route traverse des villes à risque.'],[1],[1],[0]],
MR:['Morelos','ce',58.6,[3,'La route 95 entre Mexico et Cuernavaca est aussi concernée.'],[3],[2,'Le parc des Lagunas de Zempoala.'],[0]],
PU:['Puebla','ce',14.9,[1,'La route 129 vers Martínez de la Torre est formellement déconseillée, et l’autoroute 150D entre Puebla et Orizaba déconseillée sauf raison impérative.'],[1],[1],[0]],
TL:['Tlaxcala','ce',9.4,[1],[1],[1],[0]],
HI:['Hidalgo','ce',9.7,[1],[1],[1],[0]],
QE:['Querétaro','ce',7.0,[1],[1],[1],[0]],
GJ:['Guanajuato','ce',52.7,['r','Le triangle Celaya, Irapuato, Salamanca. Le reste du sud est déconseillé sauf raison impérative.'],[3,'La route 45D et tout ce qui est au sud sont interdits aux agents américains.'],[2,'Les routes 43D et 45D, et tout ce qui est au sud.'],[2,'Le sud-ouest de la route 45D.']],
AG:['Aguascalientes','ce',9.6,[1],[1],[1],[0]],
SL:['San Luis Potosí','ce',13.1,[1],[1],[1],[0]],
VE:['Veracruz','ce',11.6,['r','La ville de Veracruz, Coatzacoalcos et le nord à partir de Martínez de la Torre sont déconseillés sauf raison impérative. Autour de Martínez de la Torre, les routes 129 et 131 et celles vers Papantla sont formellement déconseillées.'],[1],[1],[0]],
NL:['Nuevo León','no',17.7,['r','La route 40 entre Monterrey et Reynosa. L’est de l’État et la route 85 vers Nuevo Laredo sont déconseillés sauf raison impérative. À Monterrey, préférez San Pedro Garza García le soir.'],[1,'Pas de route de nuit sur les axes 85, 54 et 40.'],[3,'Sauf Monterrey et son agglomération.'],[0]],
TM:['Tamaulipas','no',9.3,[4,'Le sud-ouest est déconseillé sauf raison impérative.'],[4],[3,'Sauf Tampico, par avion ou par mer.'],[3,'Sauf le sud de l’État et le passage de Nuevo Laredo par la route 85D.']],
CA:['Coahuila','no',3.3,[2,'Piedras Negras et la zone frontalière.'],[1,'Le nord de l’État est interdit aux agents américains.'],[1],[0]],
CH:['Chihuahua','no',58.0,[3,'Sauf la ville de Chihuahua, en vigilance renforcée.'],[3,'Le canyon du Cuivre est interdit aux agents américains.'],[3,'Sauf la ville de Chihuahua.'],[3,'Sauf la ville de Chihuahua et le train du canyon du Cuivre.']],
DU:['Durango','no',5.7,[3],[1,'L’ouest et le sud de la route 45 sont interdits aux agents américains.'],[1],[0]],
ZA:['Zacatecas','no',16.6,[3],[4],[3,'Sauf la ville de Zacatecas.'],[3]],
SI:['Sinaloa','no',62.3,[3,'Culiacán et ses environs sont formellement déconseillés.'],[4],[3,'Sauf Los Mochis et une partie de Mazatlán, par avion ou par mer.'],[3,'Sauf Los Mochis, Mazatlán et l’autoroute 15D.']],
SO:['Sonora','no',54.6,[2,'Nogales, Ciudad Obregón et la zone frontalière.'],[3],[3,'Sauf Hermosillo, Guaymas, San Carlos et Puerto Peñasco.'],[0]],
BN:['Basse-Californie','no',56.8,[3,'Tijuana et Tecate sont formellement déconseillées.'],[3],[1],[2,'Tijuana, hors transit par l’aéroport et passage vers les États-Unis, et Tecate.']]};
const ZONES=[['se','Sud-Est et Yucatán'],['pa','Côte pacifique'],['ce','Centre et golfe'],['no','Nord']];
/* ce que la France dit de chacune des villes du site : [État, niveau, phrase] */
const SECUV={cancun:['QR',1,'Paris demande une attention particulière dans les bars et les clubs, où des règlements de comptes peuvent éclater près des hôtels.'],
playa:['QR',1,'Paris demande une attention particulière dans les bars et les clubs, où des règlements de comptes peuvent éclater près des hôtels.'],
tulum:['QR',1,'Paris signale en plus des extorsions par la police locale. En cas de contrôle, demandez le détail de l’infraction et ne payez jamais sur place.'],
merida:['YU',1,'Mérida n’a pas de mise en garde propre. Les États-Unis placent le Yucatán au niveau le plus bas de leur échelle.'],
mexico:['DF',1,'Quelques quartiers au nord et au nord-est du Zócalo sont déconseillés sauf raison impérative, dont Tepito, Morelos et Lagunilla.'],
oaxaca:['OA',1,'La ville n’a pas de mise en garde propre. La route 190 vers Tehuantepec est déconseillée sauf raison impérative.'],
puerto:['OA',1,'La ville n’a pas de mise en garde propre. Les États-Unis interdisent à leurs agents la route 200 vers le Guerrero, à l’ouest de Pinotepa.'],
vallarta:['JA',1,'Paris conseille d’y aller en avion et de rester dans la zone hôtelière. Une partie du Jalisco est déconseillée.'],
lapaz:['BS',1,'La ville n’a pas de mise en garde propre dans les quatre avis que nous suivons.'],
guadalajara:['JA',1,'La ville n’est pas citée, mais le sud-ouest du Jalisco et Los Altos sont déconseillés sauf raison impérative. Les États-Unis classent l’État au niveau 3 sur 4.'],
veracruz:['VE',3,'La France déconseille la ville de Veracruz sauf raison impérative. Les États-Unis, le Canada et le Royaume-Uni n’ont pas de mise en garde propre à la ville.'],
monterrey:['NL',1,'Paris conseille San Pedro Garza García pour sortir le soir et déconseille les routes vers Reynosa et Nuevo Laredo.']};
const ROUTES_SEC=[['Formellement déconseillées',['Route 40, de Monterrey à Reynosa','Route 129, de Martínez de la Torre à Teziutlán','Route 131, de Tlapacoyan à Perote','Routes secondaires de Martínez de la Torre à Papantla']],
['Déconseillées sauf raison impérative',['Route 85, de Monterrey à Nuevo Laredo','Routes 85 et 83, de Monterrey à Tampico par Ciudad Victoria','Autoroute 150D, de Puebla à Orizaba','Route 95, de Mexico à Cuernavaca','Route 190, d’Oaxaca à Santo Domingo Tehuantepec','Route 199, de San Cristóbal à Palenque']]];
const GESTES=[['Se déplacer','Pas de route la nuit. En voiture, prenez les autoroutes à péage et faites le plein de jour, en ville. En bus, choisissez les lignes directes des grandes compagnies.'],
['Les minibus','La France déconseille les minibus « colectivos », à cause d’agressions armées. Ils restent très utilisés entre Playa del Carmen et Tulum : le bus ADO fait le même trajet.'],
['Les taxis','Ne les arrêtez pas dans la rue. Passez par une station officielle, l’hôtel ou une application, et vérifiez la plaque et le visage du chauffeur avant de monter.'],
['L’argent','Retirez de jour, dans une banque ou un centre commercial, et ne perdez pas votre carte de vue.'],
['Les bars','Commandez des bouteilles fermées et gardez votre verre. Le Canada signale des établissements qui servent de l’alcool non contrôlé.'],
['La police','Si l’on vous arrête, demandez l’infraction exacte et comment la payer. Ne payez jamais sur place et notez le numéro de l’agent.'],
['Un appel inquiétant','On vous dit qu’un proche est enlevé, ou qu’on vous surveille ? Raccrochez, restez où vous êtes et ne donnez aucune information. C’est une arnaque répandue.'],
['La mer','Beaucoup de plages sont sans surveillance et les courants sont forts. Suivez les drapeaux et ne vous baignez pas seul.']];
const QSEC=[['Le Mexique est-il dangereux ?','Cela dépend de l’État. La France place tout le pays au moins en vigilance renforcée et déconseille formellement le Colima, le Guerrero et le Tamaulipas presque entiers, et plusieurs autres États sauf raison impérative. Le Yucatán, lui, avait en 2025 le taux d’homicides le plus bas du pays : 2,5 pour 100 000 habitants, contre 22,6 en moyenne nationale.'],
['Peut-on aller à Cancún, Playa del Carmen et Tulum ?','Aucun des quatre pays suivis ici ne déconseille d’y aller. La France demande une attention particulière dans les bars et les clubs, et signale à Tulum des extorsions par la police locale.'],
['Quelle est la région la plus sûre du Mexique ?','D’après les avis américains, le Yucatán et le Campeche : ce sont les deux seuls États au niveau 1 sur 4. Le Yucatán a aussi le taux d’homicides le plus faible du pays.'],
['L’assurance couvre-t-elle une zone déconseillée ?','Pas toujours. Certains contrats excluent les zones déconseillées par les autorités. Demandez une réponse écrite à votre assureur avant de réserver.']];
