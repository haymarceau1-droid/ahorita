const LOGOS={"booking":"logos/booking.svg","getyourguide":"logos/getyourguide.svg"};
const SEUL=false,CARTE="photos/carte-m.webp",SRC={"baleine":["photos/baleine.webp","photos/baleine-m.webp"],"cancun":["photos/cancun.webp","photos/cancun-m.webp"],"ceviche":["photos/ceviche.webp","photos/ceviche-m.webp"],"cochinita":["photos/cochinita.webp","photos/cochinita-m.webp"],"guadalajara":["photos/guadalajara.webp","photos/guadalajara-m.webp"],"lapaz":["photos/lapaz.webp","photos/lapaz-m.webp"],"lechero":["photos/lechero.webp","photos/lechero-m.webp"],"merida":["photos/merida.webp","photos/merida-m.webp"],"mexico":["photos/mexico.webp","photos/mexico-m.webp"],"mole":["photos/mole.webp","photos/mole-m.webp"],"monterrey":["photos/monterrey.webp","photos/monterrey-m.webp"],"oaxaca":["photos/oaxaca.webp","photos/oaxaca-m.webp"],"playa":["photos/playa.webp","photos/playa-m.webp"],"poisson":["photos/poisson.webp","photos/poisson-m.webp"],"puerto":["photos/puerto.webp","photos/puerto-m.webp"],"route":["photos/route.webp","photos/route-m.webp"],"ruines":["photos/ruines.webp","photos/ruines-m.webp"],"tacos":["photos/tacos.webp","photos/tacos-m.webp"],"tulum":["photos/tulum.webp","photos/tulum-m.webp"],"vallarta":["photos/vallarta.webp","photos/vallarta-m.webp"],"veracruz":["photos/veracruz.webp","photos/veracruz-m.webp"],"wabi":["photos/wabi.webp","photos/wabi-m.webp"]};
/* ---- Liens de réservation : remplacer chaque adresse par le lien affilié ---- */
const LIENS={
  hotel:v=>'https://www.booking.com/searchresults.fr.html?ss='+encodeURIComponent(v+', Mexique'),
  /* fiche d'un hôtel précis : ajouter ici l'identifiant affilié Booking (aid) */
  fiche:(nom,f,v)=>f?`https://www.booking.com/hotel/mx/${f}.fr.html`:'https://www.booking.com/searchresults.fr.html?ss='+encodeURIComponent(nom+', '+v+', Mexique'),
  carte:q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q),
  activite:v=>'https://www.getyourguide.fr/s/?q='+encodeURIComponent(v),
  voiture:()=>'https://www.discovercars.com/fr'
};
const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const MC=['jan','fév','mar','avr','mai','juin','juil','août','sep','oct','nov','déc'];
/* m : 12 chiffres, de janvier à décembre. 2 = idéal, 1 = possible, 0 = à éviter */
const V={
cancun:{n:"Cancún",r:"Caraïbes",e:["Plage"],g:[-86.85,21.16],m:"222211110012",j:"2 à 4 jours",a:"Cancún (CUN)",
 t:"Une longue plage, un vrai centre-ville et le ferry pour Isla Mujeres.",
 i:"La zone hôtelière est une bande de sable d’une vingtaine de kilomètres entre la mer et une lagune. Le centre, El Centro, est à terre : on y mange pour bien moins cher et les bus font la liaison toute la journée. Beaucoup de vols depuis l’Europe arrivent ici. Si vous atterrissez tard, dormez sur place et repartez le lendemain.",
 f:[["Isla Mujeres","Le ferry met moins d’une demi-heure. Louez un vélo ou une voiturette, et allez nager à Playa Norte, où l’eau est très calme."],["Le Musée maya","Il est dans la zone hôtelière. Le billet donne aussi accès aux ruines de San Miguelito, dans le jardin."],["Playa Delfines","Une grande plage publique sans hôtel devant. Le courant peut être fort : regardez la couleur du drapeau."],["Dîner au Parque de las Palapas","La place du centre, avec ses stands de rue. On y vient en famille le soir."]],
 k:"Les plages sont publiques, y compris devant les grands hôtels. Les accès sont signalés depuis le boulevard."},
playa:{n:"Playa del Carmen",r:"Caraïbes",e:["Plage"],g:[-87.07,20.63],m:"222211110012",j:"3 à 5 jours",a:"Cancún (CUN), à environ 55 km",
 t:"On y fait tout à pied, et les bus desservent le reste de la côte.",
 i:"Playa del Carmen est à peu près à mi-distance de Cancún et de Tulum. Les restaurants sont sur la Quinta Avenida, la plage est deux rues plus bas, et les minibus collectifs partent du centre. Le quartier du ferry est le plus bruyant. En remontant vers le nord, les rues sont plus calmes.",
 f:[["Cozumel","Le ferry part du centre. On y va surtout pour les récifs, en plongée ou avec un masque et un tuba."],["Un cénote","Il y en a plusieurs le long de la route de Tulum, accessibles en minibus. Allez-y le matin, avant les groupes."],["Les tortues d’Akumal","La baie est à mi-route de Tulum. L’accès à la zone des tortues est encadré : suivez les consignes et gardez vos distances."],["Manger hors de la Quinta","Les taquerías situées deux ou trois rues plus loin sont nettement moins chères."]],
 k:"Au printemps et en été, des algues brunes (les sargasses) peuvent couvrir la plage. Cela change d’un jour à l’autre : consultez les relevés locaux avant de partir."},
tulum:{n:"Tulum",r:"Caraïbes",e:["Plage","Culture"],g:[-87.46,20.21],m:"222211110012",j:"2 à 4 jours",a:"Tulum (TQO) ou Cancún (CUN)",
 t:"Des ruines au bord d’une falaise et des cénotes à quelques kilomètres.",
 i:"Tulum est coupée en deux. Le pueblo est le long de la route, la zone hôtelière le long de la plage, et il y a plusieurs kilomètres entre les deux. Une chambre au bord de l’eau coûte bien plus cher. Au pueblo, il faut un vélo ou un taxi pour aller se baigner. Regardez la carte avant de réserver.",
 f:[["Les ruines, à l’ouverture","Le site est petit et presque sans ombre. En milieu de matinée, les groupes arrivent de Cancún."],["Un ou deux cénotes","Gran Cenote pour nager, Dos Ojos pour la plongée ou le masque. Deux dans la même journée, c’est assez."],["Sian Ka’an","Une réserve de mangroves et de lagunes au sud de la ville. La visite se fait en bateau, avec un guide."],["Cobá","Un site maya en forêt, à moins d’une heure de route. On loue un vélo à l’entrée pour aller d’un groupe de monuments à l’autre."]],
 k:"Pour limiter le budget, dormez au pueblo et louez un vélo."},
merida:{n:"Mérida",r:"Caraïbes",e:["Culture"],g:[-89.62,20.97],m:"221001111122",j:"3 à 5 jours",a:"Mérida (MID)",
 t:"La capitale du Yucatán, pour sa cuisine et les sites mayas autour.",
 i:"Il fait très chaud à Mérida. On sort tôt, on rentre à midi, on ressort vers 17 h. La ville est une bonne base pour visiter Uxmal, Izamal et les cénotes de la région, et les logements y sont moins chers que sur la côte caraïbe.",
 f:[["Le Paseo de Montejo","L’avenue des grandes demeures construites avec l’argent du sisal. À faire à pied en fin de journée."],["Uxmal","Un grand site maya à un peu plus d’une heure de route, moins fréquenté que Chichén Itzá."],["La cochinita pibil","Du porc mariné au rocou et à l’orange amère, cuit plusieurs heures. Au marché, on la mange le matin."],["Izamal","Une petite ville peinte en jaune, avec un grand couvent et une pyramide que l’on peut gravir."]],
 k:"En avril et en mai, la chaleur est difficile à supporter. Si vous n’avez que ces dates, prenez un logement avec piscine."},
mexico:{n:"Mexico",r:"Centre",e:["Culture"],g:[-99.13,19.43],m:"222211111122",j:"4 à 6 jours",a:"Benito Juárez (MEX) ou Felipe Ángeles (NLU)",
 t:"Des musées, des tacos et 2 200 mètres d’altitude.",
 i:"La ville est immense, mais vous passerez l’essentiel de votre temps dans cinq quartiers : le centre historique, Roma, Condesa, Coyoacán et Chapultepec. Comptez une demi-journée pour chacun. Le métro est rapide et bon marché. Aux heures de pointe, prenez plutôt un VTC.",
 f:[["Le musée d’Anthropologie","Le grand musée du pays. Commencez par les salles mexica et maya, et prévoyez au moins trois heures."],["Teotihuacán","Les pyramides du Soleil et de la Lune sont à environ 50 km. Arrivez à l’ouverture : il n’y a pas d’ombre."],["La Casa Azul","La maison de Frida Kahlo, à Coyoacán. Les créneaux partent vite, réservez en ligne avant le voyage."],["Xochimilco","Des canaux que l’on parcourt en barque. Il y a de la musique et du monde le week-end, presque personne en semaine."]],
 k:"L’altitude fatigue le premier jour. En hiver, les soirées sont froides : prenez une veste."},
oaxaca:{n:"Oaxaca",r:"Centre",e:["Culture","Montagne"],g:[-96.72,17.06],m:"222111111222",j:"3 à 5 jours",a:"Oaxaca (OAX)",
 t:"Le mole, le mezcal et les villages d’artisans de la vallée.",
 i:"Le centre d’Oaxaca se visite à pied en une journée. Gardez les suivantes pour la vallée : Teotitlán pour les tapis, San Bartolo Coyotepec pour la poterie noire, Arrazola pour le bois peint. Les marchés ont lieu un jour précis par village. Demandez le calendrier à votre logement.",
 f:[["Monte Albán","L’ancienne capitale zapotèque, sur une crête au-dessus de la ville. Peu d’ombre, à faire le matin."],["Goûter les moles","Le noir est le plus connu, il y en a au moins six autres. Certains restaurants proposent une dégustation."],["Un atelier de tissage à Teotitlán","Les tisserands montrent comment ils teignent la laine, notamment avec de la cochenille."],["Hierve el Agua","Des bassins et des cascades de calcaire face aux montagnes. Le site ferme parfois : vérifiez avant de prendre la route."]],
 k:"Pour le Jour des morts, fin octobre et début novembre, réservez votre logement plusieurs mois à l’avance."},
puerto:{n:"Puerto Escondido",r:"Pacifique",e:["Plage"],g:[-97.07,15.87],m:"222211110122",j:"4 à 7 jours",a:"Puerto Escondido (PXM)",
 t:"Du surf à Zicatela, de la baignade à Carrizalillo.",
 i:"Toutes les plages ne servent pas à la même chose. À Zicatela, les vagues sont réservées aux surfeurs confirmés. On se baigne à Carrizalillo et à Manzanillo, dans des criques abritées. La Punta, au sud, est le quartier des cafés, des auberges de jeunesse et des soirées.",
 f:[["Un cours de surf à Carrizalillo","La plupart des écoles débutent ici. La plage est en bas d’un long escalier."],["Les surfeurs à Zicatela","À regarder depuis le sable en fin de journée. Les plus grosses vagues arrivent entre le printemps et l’automne."],["Le plancton de Manialtepec","La lagune devient lumineuse la nuit à certaines périodes. Évitez les nuits de pleine lune."],["Mazunte","Un village à environ une heure et demie de route, avec un centre dédié aux tortues. On va voir le coucher de soleil à Punta Cometa."]],
 k:"Ne vous baignez pas à Zicatela, même quand la mer paraît calme : les courants y sont dangereux."},
vallarta:{n:"Puerto Vallarta",r:"Pacifique",e:["Plage","Montagne"],g:[-105.23,20.65],m:"222211100122",j:"3 à 6 jours",a:"Puerto Vallarta (PVR)",
 t:"Une vieille ville pavée, une grande baie, des baleines en hiver.",
 i:"Le centre de Puerto Vallarta est ancien et en pente, avec des rues pavées et une église coiffée d’une couronne. La Zona Romántica, au sud, regroupe les restaurants et la plage de Los Muertos. Les grands hôtels sont au nord. Des bateaux desservent les villages du sud de la baie, comme Yelapa.",
 f:[["Les baleines à bosse","Elles sont dans la baie de décembre à mars environ. Choisissez un bateau qui garde ses distances."],["Le Malecón","La promenade du bord de mer, fermée aux voitures. Il y a souvent des spectacles le soir."],["Yelapa","Un village que l’on rejoint en bateau. Une cascade est à quelques minutes à pied de la plage."],["Sayulita et San Pancho","Deux villages de surf au nord. Sayulita est très fréquenté, San Pancho beaucoup moins."]],
 k:"De juillet à septembre, l’air est très humide et il y a des orages presque tous les soirs."},
lapaz:{n:"La Paz",r:"Pacifique",e:["Plage"],g:[-110.31,24.14],m:"112221100221",j:"3 à 5 jours",a:"La Paz (LAP) ou Los Cabos (SJD)",
 t:"Des requins-baleines, des îles désertes et des plages en eau basse.",
 i:"La Paz est en Basse-Californie du Sud, côté mer de Cortés. L’eau est calme et claire. On y vient surtout pour les sorties en mer : requins-baleines en hiver, otaries autour de l’île Espíritu Santo. La ville est tranquille, avec une promenade de plusieurs kilomètres le long du front de mer.",
 f:[["Les requins-baleines","La saison va d’octobre à avril environ. Seuls les opérateurs autorisés peuvent sortir, en petits groupes."],["Espíritu Santo","Une île protégée à visiter en bateau pour la journée. On nage près d’une colonie d’otaries."],["Balandra","Une baie où l’on a pied très loin. Le nombre de visiteurs est limité : renseignez-vous sur les horaires d’accès."],["Todos Santos","Une petite ville côté Pacifique, à un peu plus d’une heure de route, avec des galeries et des plages de surf."]],
 k:"Il faut presque toujours une voiture pour aller aux plages. Faites le plein avant de quitter la ville."},
guadalajara:{n:"Guadalajara",r:"Centre",e:["Culture"],g:[-103.35,20.67],m:"222211111222",j:"2 à 4 jours",a:"Guadalajara (GDL)",
 t:"Le mariachi, Tlaquepaque et les distilleries de Tequila.",
 i:"Guadalajara est l’une des plus grandes villes du pays, avec beaucoup moins de touristes européens que Mexico. Comptez une journée pour le centre et l’Hospicio Cabañas, une autre pour Tlaquepaque, une troisième pour Tequila. Les bars et les restaurants sont surtout dans le quartier Americana.",
 f:[["L’Hospicio Cabañas","Un ancien hospice classé au patrimoine mondial, pour les fresques d’Orozco."],["Tlaquepaque","Un quartier piéton de galeries et d’ateliers : céramique, verre soufflé, mobilier."],["Tequila","À environ une heure de route. Allez-y en train touristique ou avec un chauffeur si vous comptez goûter."],["La torta ahogada","Un sandwich au porc noyé dans la sauce tomate. Demandez la sauce piquante à part."]],
 k:"La ville est étendue. En logeant à Americana ou à Tlaquepaque, vous pourrez sortir le soir à pied."},
veracruz:{n:"Veracruz",r:"Centre",e:["Culture"],g:[-96.13,19.19],m:"112211110011",j:"2 à 3 jours",a:"Veracruz (VER)",
 t:"Un port, du café au lait et du danzón sur la place.",
 i:"Veracruz est le grand port du golfe du Mexique. Ses plages sont moyennes et l’on n’y vient pas pour ça. On s’installe dans un café, on marche sur le malecón, on regarde les cargos entrer. Les touristes sont presque tous mexicains.",
 f:[["Un lechero","Un fond de café, puis du lait chaud versé de haut par le serveur. L’adresse connue est le Gran Café de la Parroquia."],["San Juan de Ulúa","La forteresse qui défendait le port. Elle a aussi servi de prison."],["Le danzón","Des couples dansent en plein air dans le centre, certains soirs de la semaine."],["El Tajín","Le site de la pyramide aux niches. Il est loin, au nord : prévoyez une nuit sur place."]],
 k:"D’octobre à mars, des vents du nord (les « nortes ») peuvent refroidir la côte pendant un jour ou deux."},
monterrey:{n:"Monterrey",r:"Nord",e:["Montagne","Culture"],g:[-100.31,25.67],m:"112210001221",j:"3 à 4 jours",a:"Monterrey (MTY)",
 t:"Des montagnes, une ancienne aciérie et de la viande grillée.",
 i:"Monterrey est la grande ville industrielle du Nord, entourée de falaises calcaires. Peu de touristes européens y passent. On visite le parc Fundidora et le centre en une journée, puis on part marcher à Chipinque ou à La Huasteca, à moins d’une heure.",
 f:[["Le parc Fundidora","Une ancienne aciérie. Le haut-fourneau est devenu un musée, et le canal Santa Lucía relie le parc au centre."],["Chipinque","Des sentiers en forêt au-dessus de San Pedro, avec vue sur toute l’agglomération."],["La Huasteca","Un canyon à Santa Catarina, avec de hautes parois verticales. On y grimpe beaucoup."],["Cola de Caballo","Une cascade d’environ 25 mètres, à 45 km de Monterrey, près du village de Santiago."]],
 k:"De juin à août, il fait souvent plus de 35 °C. Marchez tôt le matin ou venez à une autre saison."}
};
const ORDRE=['cancun','playa','tulum','merida','mexico','oaxaca','puerto','vallarta','guadalajara','lapaz','veracruz','monterrey'];

/* Adresses précises, ville par ville.
   g : lieu cherché sur la carte pour chacune des quatre visites de data.js, dans le même ordre
   d : hôtels [nom, où, description, fiche Booking]. Sans fiche, le lien lance une recherche Booking au nom de l'hôtel
   p : photo du plat (clé de photos.js), q : [spécialité, explication]
   m : tables [nom, adresse, description, distinction] */
const D={
cancun:{g:['Playa Norte, Isla Mujeres','Museo Maya de Cancún','Playa Delfines, Cancún','Parque de las Palapas, Cancún'],
 d:[['Hotel y Suites Nader','El Centro','Un hôtel simple et bien noté, à distance des grands complexes de la plage.'],['Ixum, Casa Hotel Boutique','El Centro','Une petite adresse avec piscine et jardin, au calme.'],['Florita 39','Isla Mujeres','À deux minutes à pied de Playa Norte, la plus belle plage de l’île.']],
 p:'ceviche',q:['Le ceviche et le poisson grillé','Du poisson ou des crevettes marinés au citron vert, servis sur une tostada croustillante.'],
 m:[['Kiosco Verde','Av. López Portillo, SM 84, Puerto Juárez','Une maison familiale de fruits de mer ouverte en 1974, près du ferry d’Isla Mujeres.','Guide Michelin'],['La Casa de las Mayoras','C. Miguel Hidalgo Donceles 28, SM 64','Une cuisine mexicaine traditionnelle, loin de la zone hôtelière.','Guide Michelin']]},
playa:{g:['Ferry Cozumel, Playa del Carmen','Cenote Azul, Playa del Carmen','Playa Akumal','Calle 2 Norte, Playa del Carmen'],
 d:[['Hotel Lunata','Quinta Avenida','Un petit hôtel de style hacienda, à une rue de la plage.','lunata'],['Tukan Hotel','Quinta Avenida','Des chambres autour d’un jardin tropical, à quelques minutes de la mer.','el-tukan-beach-club'],['Senses Quinta Avenida','Quinta Avenida','Piscine à débordement et chambres avec jacuzzi. Réservé aux adultes.','artisan-the-handmade-collection']],
 p:'tacos',q:['Les tacos al pastor du soir','Du porc mariné, cuit à la broche. On y va tard, après la plage.'],
 m:[['El Fogón','Av. Constituyentes','La taquería où tout le monde fait la queue. Al pastor et bœuf grillé, service rapide.','Citée par le Guide Michelin'],['Axiote Cocina de México','C. 34 Norte 128, Gonzalo Guerrero','Une cuisine mexicaine plus travaillée, à prix raisonnable.','Bib Gourmand 2026']]},
tulum:{g:['Zona Arqueológica de Tulum','Gran Cenote, Tulum','Reserva de la Biosfera Sian Ka’an, Tulum','Zona Arqueológica de Cobá'],
 d:[['Posada 06','Tulum pueblo','Un petit hôtel moderne au village, pratique pour les cénotes et les bus.','posada-06-tulum'],['Una Vida','Tulum, côté jungle','Des logements avec balcon autour d’une piscine, au milieu des arbres.','una-vida'],['Cabañas Tulum','Zone hôtelière','Les pieds dans le sable, avec piscine. Le budget est celui du bord de mer.','cabanas-tulum']],
 p:'cochinita',q:['La cochinita pibil','Du porc à l’orange amère et au rocou, cuit lentement dans des feuilles de bananier. À manger le matin.'],
 m:[['Cetli','Carr. Tulum-Cobá km 2,5','Des moles et des recettes du centre du pays, à l’écart de la route de la plage.','Bib Gourmand 2026'],['Mestixa','Av. Satélite, Tulum pueblo','Une cantine du village qui mélange le Mexique et l’Asie.','Bib Gourmand 2026']]},
merida:{g:['Paseo de Montejo, Mérida','Zona Arqueológica de Uxmal','Mercado Lucas de Gálvez, Mérida','Convento de San Antonio de Padua, Izamal'],
 d:[['Hotel Colonial de Mérida','Centro','À deux rues de la cathédrale, avec une cour et une petite piscine.','colonial-de-merida'],['Hotel Caribe','Centro','Un bâtiment ancien à trois minutes de la place, piscine à l’étage.','caribe-merida-yucatan'],['Hotel Luz en Yucatán','Centro','Piscine, jardin et terrasse en plein centre historique.']],
 p:'cochinita',q:['La cochinita pibil','Le plat du Yucatán : du porc mariné, cuit des heures, servi avec des oignons rouges au citron.'],
 m:[['Pancho Maíz','C. 59 437A, parc de la Mejorada','Tout part du maïs local, moulu sur place. Idéal le matin.','Bib Gourmand 2026'],['Taquerías Kisín','C. 30 301, San Ramón Norte','Des tacos soignés, dans le nord de la ville.','Bib Gourmand 2026'],['La Barra de Huniik','C. 60 417, parc de Santa Ana','Le grand repas du voyage, au comptoir. Réservez bien avant.','Une étoile Michelin']]},
mexico:{g:['Museo Nacional de Antropología, Ciudad de México','Zona Arqueológica de Teotihuacán','Museo Frida Kahlo, Coyoacán','Embarcadero Nuevo Nativitas, Xochimilco'],
 d:[['Hostal Roma Condesa','Citlaltépetl 58, Condesa','Une auberge rénovée avec chambres privées, terrasse et cuisine commune.','hosteria-condesa'],['Hotel Villa Condesa','La Condesa','Un petit hôtel dans une maison ancienne. On prête des vélos.','villa-condesa'],['Andaz Condesa','La Condesa','Un grand hôtel confortable, à pied de Roma et de ses restaurants.','andaz-mexico-city-condesa']],
 p:'tacos',q:['Les tacos al pastor','Du porc mariné taillé à la broche, avec un peu d’ananas, d’oignon et de coriandre.'],
 m:[['Taquería Los Cocuyos','Simón Bolívar 67, Centro','Une taquería du centre ouverte en 1980, avec ses viandes qui mijotent devant vous.','Bib Gourmand 2026'],['Taquería El Jarocho','Tapachula 94, Roma Norte','Des tacos garnis de plats mijotés, dans le quartier de Roma.','Bib Gourmand 2026'],['Contramar','Durango 200, Roma Norte','Le grand déjeuner de poisson de la capitale. Réservez.','Bib Gourmand']]},
oaxaca:{g:['Zona Arqueológica de Monte Albán','Mercado 20 de Noviembre, Oaxaca','Teotitlán del Valle, Oaxaca','Hierve el Agua, Oaxaca'],
 d:[['El Diablo y la Sandía','Libres 205, Centro','Une maison coloniale transformée en chambres d’hôtes. Petit-déjeuner en terrasse.','el-diablo-y-la-sandia'],['Hotel Azul de Oaxaca','Abasolo 313, Centro','À 300 mètres de Santo Domingo, avec des chambres dessinées par des artistes d’ici.','azul-de-oaxaca'],['Casa Antonieta','Centro','Un petit hôtel dans un ancien couvent, avec terrasse et bar. Le choix haut de gamme.']],
 p:'mole',q:['Le mole negro','Une sauce de piments grillés, d’épices et de cacao, servie sur du poulet ou de la dinde.'],
 m:[['Las Quince Letras','Mariano Abasolo 300, Centro','Les moles de la cheffe Celia Florián. Une bonne première adresse.','Bib Gourmand 2026'],['La Olla','Reforma 402, Centro','Le mole negro de Pilar Cabrera, avec banane plantain et patate douce.','Guide Michelin'],['Xaok','División Oriente 227A, Ex-Marquesado','Une cuisine d’Oaxaca à prix doux, un peu à l’écart du centre.','Bib Gourmand 2026']]},
puerto:{g:['Playa Carrizalillo, Puerto Escondido','Playa Zicatela, Puerto Escondido','Laguna de Manialtepec','Punta Cometa, Mazunte'],
 d:[['La Punta Rooms','La Punta, Brisas de Zicatela','À quelques pas du sable, avec piscine, yoga et brunch.','la-punta-rooms-brisas-de-zicatela'],['Punta Zicatela Hotel','C. Oaxaca et Hidalgo, La Punta','Face à la plage, avec piscine et balcons sur la mer. Réservé aux adultes.','punta-zicatela']],
 p:'ceviche',q:['Le poisson du jour','En ceviche sur une tostada ou grillé, le midi sur la plage.'],
 m:[['Almoraduz','Benito Juárez 11 et 12, Rinconada','Une table ambitieuse et connue de longue date : menu dégustation ou à la carte, avec les produits de la côte.','Guide Michelin'],['Atarraya','Guerrero 633, La Punta','Du poisson travaillé, dans le quartier des surfeurs.','']]},
vallarta:{g:['Marina Vallarta','Malecón de Puerto Vallarta','Yelapa, Jalisco','Sayulita, Nayarit'],
 d:[['Los Muertos Hostal','Manuel M. Diéguez 138, Zona Romántica','Une auberge calme et propre, à deux pas de la plage.','los-muertos-hostal-puerto-vallarta12'],['Joint Boutique Hotel','Zona Romántica','Au bord de la rivière, avec salon commun et salle de sport.','joint-coworking'],['Casa María','Zona Romántica','Hôtel et galerie à deux minutes de Los Muertos, avec piscine. Réservé aux adultes.','casa-maria-amp-gallery']],
 p:'poisson',q:['Le poisson, en taco ou zarandeado','Pané dans une tortilla, ou ouvert en deux, mariné et grillé au bois.'],
 m:[['Pancho’s Takos','Basilio Badillo 162, Zona Romántica','L’al pastor le plus connu de la ville. Ouvre à 16 h : arrivez un peu avant.','Guide Michelin'],['ICÚ','Venustiano Carranza 210, Zona Romántica','Une cuisine mexicaine actuelle, à prix doux.','Bib Gourmand 2026']]},
lapaz:{g:['Bahía de La Paz, Baja California Sur','Isla Espíritu Santo','Playa Balandra, La Paz','Todos Santos, Baja California Sur'],
 d:[['Hotel Catedral La Paz','Centro','Au centre, avec une piscine et une terrasse sur les toits.','catedral-la-paz'],['Hotel Casa Coronel','La Paz','Jardin, piscine et parking, à un quart d’heure à pied du malecón.','casa-coronel'],['Hotel HBlue Malecón','Malecón','Piscine sur le toit et chambres avec vue sur la mer.','hblue-malecon-la-paz']],
 p:'poisson',q:['Les tacos de poisson','Du poisson frit, du chou, une sauce crémeuse et du citron vert.'],
 m:[['Taco Fish','Márquez de León et Héroes de Independencia','L’adresse des tacos de poisson et de crevettes depuis 1992. Plutôt le midi.',''],['Mariscos El Toro Güero','Mariano Abasolo, Pueblo Nuevo','Une grande salle populaire pour les ceviches et les palourdes chocolatas.',''],['NEMI','Francisco I. Madero 565, Esterito','Un menu dégustation autour des produits de la région. Réservez.','Guide Michelin']]},
guadalajara:{g:['Museo Cabañas, Guadalajara','San Pedro Tlaquepaque','Tequila, Jalisco','Mercado Libertad San Juan de Dios, Guadalajara'],
 d:[['Hotel Morales','Centre historique','Un grand hôtel ancien, pratique pour visiter le centre à pied.','morales-historical-colonial'],['La Villa del Ensueño','Tlaquepaque','Deux piscines et un vrai petit-déjeuner, à dix minutes à pied des galeries.','la-villa-del-ensueno-boutique'],['Villa Ganz','Près de l’avenue Chapultepec','Des suites dans une villa restaurée, avec jardin.','villa-ganz-boutique']],
 p:'',q:['La torta ahogada et la birria','Un sandwich au porc noyé dans la sauce tomate, et un ragoût de chèvre servi dans son bouillon.'],
 m:[['Birriería David','Mercado Alcalde','Un comptoir de marché pour la birria. Allez-y le matin.','Guide Michelin'],['PalReal','Lope de Vega 113, Arcos Vallarta','Café et cuisine du matin à l’après-midi, avec une mini torta ahogada.','Bib Gourmand 2026'],['Xokol','Ignacio Herrera y Cairo 1375, Santa Tere','Tout autour du maïs, sur une longue table commune. Réservez.','Une étoile Michelin']]},
veracruz:{g:['Gran Café de la Parroquia, Malecón, Veracruz','San Juan de Ulúa, Veracruz','Zócalo de Veracruz','Zona Arqueológica El Tajín'],
 d:[['Hostal de Cortés','Playa Villa del Mar','Un hôtel avec piscine face à la plage, malgré son nom d’auberge.','hostal-de-cortez'],['Gran Hotel Diligencias','Independencia 1115, Centro','L’hôtel classique du centre, avec une piscine au-dessus de la place.'],['Emporio Veracruz','Paseo del Malecón 244','Trois piscines et la vue sur le port et la forteresse.']],
 p:'lechero',q:['Le lechero et les picadas','Le café au lait versé de très haut, avec des galettes de maïs garnies.'],
 m:[['Gran Café de la Parroquia','Insurgentes Veracruzanos 340, Malecón','Le café de tout le monde, face aux bateaux. On appelle le serveur en tapant sur son verre.',''],['Villa Rica','Calz. Mocambo 527, Boca del Río','Poisson, crabe et poulpe en plein air, au bord de l’eau.',''],['Mardel','Blvd. Ávila Camacho 2632','Une cuisine de la mer plus contemporaine, avec la pêche locale.','']]},
monterrey:{g:['Parque Fundidora, Monterrey','Parque Ecológico Chipinque','La Huasteca, Santa Catarina, Nuevo León','Cascada Cola de Caballo, Santiago, Nuevo León'],
 d:[['Holiday Inn Express Fundidora','Centro','À douze minutes à pied du parc Fundidora, avec parking.'],['Galería Plaza Monterrey','Centro','Un hôtel confortable et très bien noté, au centre.'],['Novotel Monterrey Valle','San Pedro Garza García','Dans le quartier des restaurants, plus près des montagnes.']],
 p:'',q:['Le cabrito et la carne asada','Le chevreau grillé à la braise, et le bœuf du week-end, avec des tortillas de blé.'],
 m:[['Tacos Doña Mary La Gritona','Av. Francisco I. Madero Ote, Centro','Des tacos du matin, avec tortillas faites sur place. Fermé l’après-midi.','Bib Gourmand 2026'],['Fonda San Francisco','Gómez Morín 323, San Pedro','Une cuisine mexicaine sans chichis, à San Pedro.','Guide Michelin'],['Pangea','Av. del Roble 660, San Pedro','La grande table de la ville, à la carte ou en menu dégustation.','Une étoile Michelin']]}
};
/* À table, sur l'accueil : [photo, plat, ville] */
const TABLE=[['mole','Le mole negro','oaxaca'],['tacos','L’al pastor','mexico'],['cochinita','La cochinita pibil','merida'],['poisson','Le taco de poisson','lapaz'],['ceviche','La tostada de ceviche','puerto'],['lechero','Le lechero','veracruz']];

/* Photos : teinte d’attente (c), légende, fichier Wikimedia Commons, auteur, licence, dimensions */
const P={
 "guadalajara": {
  "c": "#785e4e",
  "l": "Champ d’agaves, Jalisco",
  "f": "Agave field in Jalisco, Mexico.jpg",
  "a": "Tomascastelazo",
  "li": "CC BY-SA 4.0",
  "w": 1380,
  "h": 969
 },
 "lapaz": {
  "c": "#6b7d86",
  "l": "Playa Balandra, près de La Paz",
  "f": "DJI 0556 playa balandra.jpg",
  "a": "BalandraMX",
  "li": "CC BY-SA 4.0",
  "w": 1502,
  "h": 843
 },
 "cancun": {
  "c": "#4f697e",
  "l": "La zone hôtelière de Cancún",
  "f": "Cancun beach aerial - Luftbild (19853282239).jpg",
  "a": "dronepicr",
  "li": "CC BY 2.0",
  "w": 1319,
  "h": 652
 },
 "playa": {
  "c": "#6e7b81",
  "l": "Le ferry et la plage, Playa del Carmen",
  "f": "Aerial of Playa del Carmen, Mexico (28708057347).jpg",
  "a": "dronepicr",
  "li": "CC BY 2.0",
  "w": 1091,
  "h": 988
 },
 "tulum": {
  "c": "#6f7875",
  "l": "Le temple du dieu du Vent, Tulum",
  "f": "Tulum - 01.jpg",
  "a": "Carlos Delgado",
  "li": "CC BY-SA 3.0",
  "w": 1318,
  "h": 790
 },
 "merida": {
  "c": "#5f5d5c",
  "l": "Le couvent d’Izamal, à l’est de Mérida",
  "f": "Convent cloister, Izamal, Yucatan, Mexico, April 2021.jpg",
  "a": "Sharon Hahn Darlin",
  "li": "CC BY 2.0",
  "w": 1370,
  "h": 909
 },
 "mexico": {
  "c": "#5e6668",
  "l": "Les canaux de Xochimilco, Mexico",
  "f": "Xochimilco Isla la Llorona 20220219.jpg",
  "a": "Carlos Valenzuela",
  "li": "CC BY-SA 4.0",
  "w": 1365,
  "h": 870
 },
 "oaxaca": {
  "c": "#7a7468",
  "l": "Hierve el Agua, près d’Oaxaca",
  "f": "Hierve el Agua (22371181036).jpg",
  "a": "Neda Ruscic",
  "li": "CC BY 2.0",
  "w": 1484,
  "h": 918
 },
 "puerto": {
  "c": "#918a86",
  "l": "Une plage de Puerto Escondido, le soir",
  "f": "Punta Zicatela, Puerto Escondido.jpg",
  "a": "Anna Bertho",
  "li": "CC BY-SA 4.0",
  "w": 1484,
  "h": 870
 },
 "vallarta": {
  "c": "#5a6d72",
  "l": "Le mirador de Puerto Vallarta",
  "f": "Puerto Vallarta Mirador.jpg",
  "a": "Zeroslashed",
  "li": "CC BY-SA 4.0",
  "w": 1441,
  "h": 840
 },
 "veracruz": {
  "c": "#8e7555",
  "l": "La Costa Esmeralda à l’aube, au nord de Veracruz",
  "f": "CostaEsmeralda 202607 dawn.jpg",
  "a": "Carlos Valenzuela Montuy",
  "li": "CC BY 4.0",
  "w": 1502,
  "h": 1155
 },
 "monterrey": {
  "c": "#757276",
  "l": "Monterrey et le Cerro de la Silla",
  "f": "Monterrey, panorámica del Cerro de la Silla (2014).jpg",
  "a": "Enrique Vera",
  "li": "CC BY 2.0",
  "w": 1502,
  "h": 1201
 },
 "wabi": {
  "c": "#7e8081",
  "l": "Casa Wabi, près de Puerto Escondido",
  "f": "Casa Wabi, Puerto Escondido.jpg",
  "a": "Anna Bertho",
  "li": "CC BY-SA 4.0",
  "w": 1484,
  "h": 988
 },
 "ruines": {
  "c": "#72797d",
  "l": "La pyramide de Kukulcán, Chichén Itzá",
  "f": "Chichen Itza 3.jpg",
  "a": "Daniel Schwen",
  "li": "CC BY-SA 4.0",
  "w": 1502,
  "h": 717
 },
 "baleine": {
  "c": "#697785",
  "l": "Une baleine à bosse au large de Los Cabos",
  "f": "Humpback whale breaching off Cabo San Lucas.jpg",
  "a": "Juan Cruzado Cortés",
  "li": "CC BY 4.0",
  "w": 1502,
  "h": 1050
 },
 "tacos": {
  "c": "#7a756a",
  "l": "Des tacos al pastor",
  "f": "Al pastor tacos (29161834548).jpg",
  "a": "T.Tseng",
  "li": "CC BY 2.0",
  "w": 1502,
  "h": 1102
 },
 "route": {
  "c": "#525050",
  "l": "La route côtière à Santispac, Basse-Californie du Sud",
  "f": "Santispac, Mulegé, Baja California Sur (21653581368).jpg",
  "a": "Comisión Mexicana de Filmaciones",
  "li": "CC BY-SA 2.0",
  "w": 1502,
  "h": 719
 },
 "mole": {
  "c": "#a68155",
  "l": "Un mole negro et son riz",
  "f": "Mole negro mexicano con arroz.jpg",
  "a": "Kjkszpj123",
  "li": "CC BY-SA 4.0",
  "w": 788,
  "h": 720
 },
 "cochinita": {
  "c": "#9a643e",
  "l": "Cochinita pibil, haricots et oignons rouges",
  "f": "Cochinita pibil yucateca.jpg",
  "a": "Wotancito",
  "li": "CC BY-SA 4.0",
  "w": 642,
  "h": 660
 },
 "poisson": {
  "c": "#8d7273",
  "l": "Tacos de poisson de Basse-Californie",
  "f": "Tacos de pescado estilo Ensenada.jpg",
  "a": "Alejandra Mendoza Santillan",
  "li": "CC BY-SA 4.0",
  "w": 1188,
  "h": 888
 },
 "ceviche": {
  "c": "#806a54",
  "l": "Tostada de ceviche de crevettes à la mangue",
  "f": "Tostada de ceviche de camarón con mango.jpg",
  "a": "Pequeño mar",
  "li": "CC BY-SA 4.0",
  "w": 1188,
  "h": 888
 },
 "lechero": {
  "c": "#948e82",
  "l": "Un lechero au Gran Café de la Parroquia",
  "f": "Gran café de la Parroquia 04.jpg",
  "a": "WendyAvilesR",
  "li": "CC BY-SA 4.0",
  "w": 660,
  "h": 740
 },
 "volcan": {
  "l": "Le Popocatépetl, au sud-est de Mexico",
  "f": "Mexico-Popocatepetl.jpg",
  "a": "Jakub Hejtmánek",
  "li": "CC BY-SA 3.0",
  "w": 2000,
  "h": 825,
  "c": "#2a2d30"
 }
};

/* Position des villes, sur une carte de 1000 x 632 */
const OU={"cancun":[995.3,410.3],"playa":[988.3,428.2],"tulum":[976,442.3],"merida":[907.8,416.7],"veracruz":[702.2,476.5],"puerto":[672.6,586.5],"oaxaca":[683.6,547.3],"mexico":[607.5,468.5],"guadalajara":[474.3,426.8],"vallarta":[414.9,427.5],"lapaz":[254.5,308.3],"monterrey":[570.3,255]};

/* Un article : r rubrique, p date de publication, e l’essentiel (3 points), t titre, s photo, v guides liés, d résumé, h texte.
   Le premier de la liste est mis en avant. Le sommaire et le temps de lecture sont calculés. */
const A={
'baleines-au-mexique':{r:'Quand partir',p:'2026-12-29',
 e:['Baleines à bosse à Puerto Vallarta : du 8 décembre au 23 mars','Baleines grises en Basse-Californie : de janvier à mars surtout','Requins-baleines : l’hiver à La Paz, l’été près de Cancún'],
 t:'Où et quand voir les baleines au Mexique',s:'baleine',v:['vallarta','lapaz','cancun'],
 d:'Baleines à bosse, baleines grises, requins-baleines : le calendrier par lieu et les règles d’une sortie correcte.',
 h:()=>`
<p class="chapo">Chaque hiver, les baleines descendent du Pacifique nord pour mettre bas dans les eaux mexicaines. Les sorties ne sont autorisées qu’à certaines dates, fixées tous les ans par le gouvernement.</p>
<h2>Le calendrier</h2>
<div class="tbl"><table><thead><tr><th>Lieu</th><th>Animal</th><th>Période</th></tr></thead><tbody>
<tr><th>Puerto Vallarta</th><td>Baleine à bosse</td><td>8 décembre 2026 au 23 mars 2027</td></tr>
<tr><th>Los Cabos</th><td>Baleine à bosse</td><td>De décembre au 30 avril 2027</td></tr>
<tr><th>Baie de Magdalena, San Ignacio</th><td>Baleine grise</td><td>L’hiver, surtout de janvier à mars</td></tr>
<tr><th>La Paz</th><td>Requin-baleine</td><td>D’octobre ou novembre à avril</td></tr>
<tr><th>Isla Mujeres, Holbox</th><td>Requin-baleine</td><td>De mi-mai à mi-septembre</td></tr>
</tbody></table></div>
<h2>Puerto Vallarta, le plus simple</h2>
<p>La baie de Banderas est grande et abritée. Les bateaux partent du centre ou de la marina, et l’on voit souvent des baleines à moins d’une heure du port. En janvier et en février, il arrive d’en apercevoir depuis le <a href="#/ville/vallarta">Malecón</a>.</p>
${RESA('vallarta')}
<h2>La Basse-Californie, pour les baleines grises</h2>
<p>Elles viennent dans les lagunes de la côte ouest : baie de Magdalena, San Ignacio, Ojo de Liebre. Les petits bateaux s’arrêtent, et parfois une mère s’approche d’elle-même avec son petit.</p>
<p>Depuis <a href="#/ville/lapaz">La Paz</a>, la baie de Magdalena se fait dans la journée, mais elle est longue. Dormir sur place à Puerto San Carlos ou à López Mateos est plus confortable.</p>
<h2>Les requins-baleines</h2>
<p>Malgré leur nom, ce sont des poissons, les plus gros du monde. On nage à côté avec un masque, sans les toucher. À La Paz, les groupes sont petits et les bateaux doivent avoir un permis. Dans les Caraïbes, la sortie part de Cancún, d’Isla Mujeres ou de Holbox.</p>
${FIG('lapaz')}
<h2>Choisir une bonne sortie</h2>
<ul><li>Le bateau a une autorisation officielle et la montre si on la demande.</li><li>Le guide annonce les distances avant de partir et s’y tient.</li><li>On ne poursuit pas une baleine et on ne se met pas entre une mère et son petit.</li><li>Personne ne promet que vous en verrez.</li></ul>
<aside class="note"><h3>Prenez une veste</h3><p>Même à Puerto Vallarta, il fait frais sur l’eau à 9 h du matin en janvier. Et si vous êtes sensible au mal de mer, choisissez la sortie du matin : la mer est plus calme.</p></aside>`},
'ruines-mayas':{r:'Où aller',p:'2026-12-29',
 e:['Une seule visite : Chichén Itzá, en arrivant à 8 h','Pour monter sur une pyramide : Cobá, rouverte fin 2025','Pour le calme : Uxmal, au départ de Mérida'],
 t:'Chichén Itzá, Uxmal, Cobá, Tulum : quelles ruines choisir ?',s:'ruines',v:['merida','tulum','cancun'],
 d:'Quatre sites mayas, quatre journées très différentes. Prix, trajets, foule, et ceux où l’on peut encore monter.',
 h:()=>`
<p class="chapo">Quatre sites en une semaine, c’est trop : la chaleur et la route fatiguent vite. Choisissez-en deux qui ne se ressemblent pas, par exemple Chichén Itzá et Cobá.</p>
<h2>En un coup d’œil</h2>
<div class="tbl"><table><thead><tr><th></th><th>Chichén Itzá</th><th>Uxmal</th><th>Cobá</th><th>Tulum</th></tr></thead><tbody>
<tr><th>Pour</th><td>La grande pyramide</td><td>L’architecture et le calme</td><td>La forêt et la vue</td><td>Le bord de mer</td></tr>
<tr><th>Partir de</th><td>Mérida ou Valladolid</td><td>Mérida</td><td>Tulum</td><td>Tulum</td></tr>
<tr><th>Foule</th><td>Très forte dès 10 h</td><td>Modérée</td><td>Modérée</td><td>Forte dès 10 h</td></tr>
<tr><th>Monter</th><td>Non</td><td>Pas sur la pyramide principale</td><td>Oui, par un escalier en bois</td><td>Non</td></tr>
</tbody></table></div>
<h2>Chichén Itzá</h2>
<p>C’est le plus connu et le plus cher : près de 700 pesos pour un adulte étranger en 2026, en deux billets. Le site ouvre à 8 h et la dernière entrée est à 16 h. On ne monte plus sur la pyramide depuis 2006.</p>
<p>Depuis Cancún, comptez environ 2 h 45 de route. Dormir la veille à Valladolid change tout : vous êtes à la grille à l’ouverture, deux heures avant les bus.</p>
<aside class="note"><h3>Attention à l’heure</h3><p>Le Yucatán a une heure de moins que Cancún, Playa et Tulum. En venant de la côte, vous gagnez une heure à l’aller et vous la perdez au retour.</p></aside>
<h2>Uxmal</h2>
<p>À un peu plus d’une heure de <a href="#/ville/merida">Mérida</a>. Les façades sont couvertes de mosaïques de pierre, et la pyramide du Devin a une base arrondie que l’on ne voit nulle part ailleurs. L’entrée coûte un peu moins de 600 pesos en 2026.</p>
<p>Le site est assez petit pour une matinée. L’après-midi, ajoutez Kabah ou un cénote sur la route du retour.</p>
${RESA('merida')}
<h2>Cobá</h2>
<p>Le site est en forêt, à 47 km de <a href="#/ville/tulum">Tulum</a>. Les groupes de monuments sont éloignés les uns des autres : on loue un vélo à l’entrée.</p>
<p>La grande pyramide, Nohoch Mul, mesure 42 mètres. Elle a rouvert en décembre 2025 avec un escalier en bois posé par-dessus les marches anciennes. D’en haut, on voit la forêt jusqu’à l’horizon.</p>
<h2>Tulum</h2>
<p>Les bâtiments sont modestes. On y va pour la falaise, le temple du dieu du Vent et la mer juste derrière. Une heure et demie suffit. Le site se trouve dans le parc du Jaguar : vérifiez avant de venir quels billets sont demandés à l’entrée.</p>
${FIG('tulum')}
<h2>Notre conseil selon votre base</h2>
<ul><li><strong>À Cancún ou à Playa</strong> : Tulum un matin, Chichén Itzá avec une nuit à Valladolid.</li><li><strong>À Tulum</strong> : les ruines à l’ouverture, Cobá un autre jour.</li><li><strong>À Mérida</strong> : Uxmal d’abord, Chichén Itzá ensuite s’il vous reste une journée.</li></ul>`},
'mexico-en-4-jours':{r:'Itinéraires',p:'2026-12-29',
 e:['Le centre, Chapultepec, Teotihuacán, puis Coyoacán et Xochimilco','Pas de musée le lundi : gardez ce jour pour Teotihuacán','Réservez la Casa Azul avant de partir'],
 t:'Mexico en 4 jours : l’itinéraire quartier par quartier',s:'mexico',v:['mexico'],
 d:'Un secteur par jour pour ne pas passer son temps dans les embouteillages, avec les musées qui se réservent.',
 h:()=>`
<p class="chapo">Mexico est immense, et traverser la ville peut prendre une heure et demie. La règle qui marche : un seul secteur par jour. Logez à Roma, à Condesa ou près du centre.</p>
<h2>Jour 1 : le centre historique</h2>
<p>Partez du Zócalo, la grande place. La cathédrale penche, parce que la ville est bâtie sur un ancien lac. Juste derrière, le Templo Mayor montre ce qui reste du grand temple aztèque, avec un musée très clair.</p>
<p>Descendez ensuite la rue Madero, piétonne, jusqu’au Palacio de Bellas Artes. Les peintures murales de Rivera, Orozco et Siqueiros sont dans les étages.</p>
<h2>Jour 2 : Chapultepec</h2>
<p>Le musée d’Anthropologie prend la matinée. Commencez par les salles mexica et maya : ce sont les plus belles, et on fatigue vite. L’après-midi, montez au château de Chapultepec pour la vue sur l’avenue Reforma.</p>
<p>Le soir, Roma et Condesa sont à dix minutes. C’est là que l’on trouve le plus de restaurants et de terrasses.</p>
<h2>Jour 3 : Teotihuacán</h2>
<p>Les pyramides sont à environ 50 km au nord-est. Prenez le bus au terminal Norte ou une visite organisée, et visez l’ouverture : il n’y a pas d’ombre, et le soleil tape fort à 2 300 mètres. Comptez trois à quatre heures sur place.</p>
${RESA('mexico')}
<h2>Jour 4 : Coyoacán et Xochimilco</h2>
<p>Les deux sont au sud, donc le même jour. Le matin, la Casa Azul de Frida Kahlo, puis le marché et les places de Coyoacán. L’après-midi, une barque à Xochimilco.</p>
${FIG('mexico')}
<p>Le prix de la barque est affiché à l’heure et par bateau, pas par personne. À deux, essayez de vous joindre à un groupe.</p>
<aside class="note"><h3>Le lundi</h3><p>La plupart des musées ferment ce jour-là : Anthropologie, Templo Mayor, château, Casa Azul. Teotihuacán reste ouvert, alors décalez l’itinéraire.</p></aside>
<h2>L’altitude</h2>
<p>La ville est à 2 200 mètres. Le premier jour, marchez moins, buvez beaucoup d’eau et allez-y doucement sur l’alcool. En hiver, il fait 20 °C à midi et moins de 10 °C le soir.</p>`},
'oaxaca-et-puerto-escondido':{r:'Itinéraires',p:'2026-12-29',
 e:['Quatre jours à Oaxaca, un trajet, trois à quatre jours sur la côte','L’autoroute de 2024 a ramené la route de plus de 6 h à environ 2 h 30','Finissez par la plage et repartez de l’aéroport de Puerto Escondido'],
 t:'Oaxaca et Puerto Escondido : 8 jours entre montagne et océan',s:'oaxaca',v:['oaxaca','puerto'],
 d:'La cuisine et les villages d’abord, le Pacifique ensuite. Depuis la nouvelle autoroute, les deux tiennent en une semaine.',
 h:()=>`
<p class="chapo">Avant 2024, il fallait plus de six heures de virages pour rejoindre la côte, ou un petit avion. La nouvelle autoroute a changé le voyage : on déjeune à Oaxaca et on se baigne le soir.</p>
<h2>Jours 1 et 2 : la ville</h2>
<p>Le centre se fait à pied. Santo Domingo et son musée le premier matin, les marchés Benito Juárez et 20 de Noviembre pour déjeuner. Au 20 de Noviembre, une allée entière grille la viande à la demande.</p>
<p>Le deuxième jour, montez à Monte Albán dès l’ouverture. L’ancienne capitale zapotèque occupe une crête aplanie au-dessus de la vallée.</p>
<h2>Jours 3 et 4 : la vallée</h2>
<p>Une route, une journée. À l’est, Teotitlán pour les tisserands, Mitla pour ses mosaïques de pierre et Hierve el Agua. Au sud, San Bartolo Coyotepec pour la poterie noire et Ocotlán, dont le marché a lieu le vendredi.</p>
<p>Avec un chauffeur à la journée, vous choisissez l’ordre et vous pouvez vous arrêter dans une distillerie de mezcal.</p>
${RESA('oaxaca')}
<h2>Jour 5 : la route</h2>
<p>L’autoroute Barranca Larga–Ventanilla fait 104 km et a ouvert en février 2024. En voiture, comptez environ 2 h 30 à 3 h en tout. Il y a deux péages : gardez des espèces.</p>
<p>Des minibus font aussi la liaison toute la journée. Demandez bien celui qui passe par l’autoroute, car l’ancienne route de montagne existe toujours.</p>
<h2>Jours 6 à 8 : Puerto Escondido</h2>
<p>Dormez à Rinconada si vous voulez du calme, à La Punta pour sortir le soir. Un matin à Carrizalillo pour se baigner ou prendre un cours de surf, un soir à Zicatela pour regarder les surfeurs, sans se mettre à l’eau.</p>
${FIG('puerto')}
<p>S’il vous reste une journée, Mazunte est à environ une heure et demie vers l’est.</p>
<h2>Repartir</h2>
<p>L’aéroport de Puerto Escondido a des vols directs pour Mexico. En arrivant par Oaxaca et en repartant par la côte, vous ne refaites pas la route.</p>
<aside class="note"><h3>La bonne période</h3><p>De novembre à mars, les deux villes sont au mieux en même temps. Fin octobre, le Jour des morts remplit Oaxaca : réservez plusieurs mois avant.</p></aside>`},
'que-manger-au-mexique':{r:'Sur place',p:'2026-12-29',
 e:['Chaque région a son plat : on ne mange pas la même chose à Mérida et à Monterrey','La sauce se goûte avant de se verser','Un stand plein à l’heure du repas est le meilleur indice'],
 t:'Que manger au Mexique, ville par ville',s:'tacos',v:['mexico','oaxaca','guadalajara'],
 d:'Al pastor, cochinita, tlayuda, cabrito : le plat à commander dans chaque ville, et comment se débrouiller avec le piment.',
 h:()=>`
<p class="chapo">La cuisine mexicaine change tous les 300 kilomètres. Voici ce qu’il faut commander là où vous êtes, plutôt que des tacos au poulet partout.</p>
<h2>Mexico</h2>
<p>Les <strong>tacos al pastor</strong> : du porc mariné, cuit à la broche verticale et servi avec un peu d’ananas. La technique vient des immigrés libanais et de leur chawarma. On les mange plutôt le soir. Le matin, essayez les <strong>tlacoyos</strong>, des galettes de maïs bleu fourrées aux fèves.</p>
${TAB('mexico')}
<h2>Oaxaca</h2>
<p>Le <strong>mole negro</strong>, une sauce au cacao et aux piments grillés qui demande une journée de travail. La <strong>tlayuda</strong>, une grande galette croustillante garnie de haricots, de fromage filé et de viande. Et si vous êtes curieux, les <strong>chapulines</strong>, des sauterelles grillées au citron et au piment.</p>
${FIG('mole')}
${TAB('oaxaca')}
<h2>Mérida et le Yucatán</h2>
<p>La <strong>cochinita pibil</strong>, du porc à l’orange amère cuit plusieurs heures dans des feuilles de bananier. On la trouve surtout le matin. Les <strong>papadzules</strong>, des tortillas à l’œuf nappées d’une sauce aux graines de courge, se mangent toute la journée.</p>
<p>Attention à la sauce au habanero : elle est posée sur la table, elle est claire, et c’est la plus forte du pays.</p>
${TAB('merida')}
<h2>Guadalajara</h2>
<p>La <strong>torta ahogada</strong>, un sandwich au porc noyé dans la sauce tomate. La <strong>birria</strong>, un ragoût de chèvre ou de bœuf servi dans son bouillon.</p>
${TAB('guadalajara')}
<h2>Monterrey</h2>
<p>Le <strong>cabrito</strong>, du chevreau grillé entier à la braise, et la <strong>carne asada</strong> du week-end, avec des tortillas de blé.</p>
${TAB('monterrey')}
<h2>Sur les côtes</h2>
<ul><li><strong>Veracruz</strong> : le poisson à la veracruzana, avec tomates, olives et câpres.</li><li><strong>La Paz</strong> : les tacos de poisson panés, et les grosses palourdes appelées almejas chocolatas.</li><li><strong>Puerto Vallarta</strong> : le pescado zarandeado, ouvert en deux, mariné et grillé.</li><li><strong>Cancún et Playa</strong> : quittez le front de mer, les taquerías du centre sont meilleures et moins chères.</li></ul>
${FIG('poisson')}
<p>Les adresses précises sont dans les guides de <a href="#/ville/veracruz">Veracruz</a>, <a href="#/ville/lapaz">La Paz</a>, <a href="#/ville/vallarta">Puerto Vallarta</a>, <a href="#/ville/puerto">Puerto Escondido</a> et <a href="#/ville/cancun">Cancún</a>.</p>
<h2>Le piment et l’estomac</h2>
<p>Presque tout est servi sans piment : c’est vous qui ajoutez la sauce. Goûtez-en une goutte d’abord. Pour demander si ça pique : « ¿Pica mucho? »</p>
<p>Pour la nourriture de rue, choisissez un stand où les gens font la queue et où la viande est cuite devant vous. Buvez de l’eau en bouteille ou filtrée.</p>
<aside class="note"><h3>Le pourboire</h3><p>Au restaurant, on laisse entre 10 et 15 %. Il n’est pas compris dans l’addition, mais vérifiez : certains endroits touristiques l’ajoutent d’office.</p></aside>`},
'louer-une-voiture-au-mexique':{r:'Sur place',p:'2026-12-29',
 e:['L’assurance aux tiers est obligatoire et souvent absente du prix affiché','Utile en Basse-Californie et au Yucatán, inutile à Mexico','Des espèces pour les péages, et pas de route la nuit'],
 t:'Louer une voiture au Mexique sans mauvaise surprise',s:'route',v:['lapaz','merida','tulum'],
 d:'Assurance obligatoire, caution, péages, stations-service : ce qu’il faut vérifier avant de payer et avant de démarrer.',
 h:()=>`
<p class="chapo">La plupart des mauvaises surprises arrivent au comptoir, pas sur la route. Le tarif à quelques euros par jour trouvé en ligne ne comprend presque jamais l’assurance obligatoire.</p>
<h2>En avez-vous besoin ?</h2>
<ul><li><strong>Oui</strong> à La Paz et en Basse-Californie, où les plages sont loin de tout.</li><li><strong>Oui</strong> autour de Mérida, pour enchaîner ruines et cénotes.</li><li><strong>À voir</strong> à Tulum : pratique pour Cobá et les cénotes, pénible sur la route de la plage.</li><li><strong>Non</strong> à Mexico, à Guadalajara et à Playa del Carmen.</li></ul>
<h2>L’assurance</h2>
<p>La loi impose une assurance pour les dommages causés aux autres. Au comptoir, on l’appelle TPL, SLI ou « responsabilidad civil ». Certaines agences l’incluent, d’autres l’ajoutent à l’arrivée, et la facture double.</p>
<p>Avant de réserver, cherchez « third party liability » dans les conditions. Si la ligne n’y est pas, considérez qu’elle n’est pas comprise. L’assurance de votre carte bancaire couvre en général la voiture louée, pas les tiers.</p>
${RESA('lapaz')}
<h2>La caution</h2>
<p>L’agence bloque une somme sur votre carte, souvent plus de 1 000 dollars si vous refusez son assurance complète. Il faut une carte de crédit au nom du conducteur, avec un plafond suffisant.</p>
<h2>Avant de démarrer</h2>
<p>Filmez la voiture en entier, le pare-brise, les jantes, le toit et le niveau d’essence. Faites noter chaque rayure sur le contrat. Vérifiez la roue de secours et le cric.</p>
<h2>Sur la route</h2>
<ul><li><strong>Les topes</strong> : des ralentisseurs très hauts, pas toujours signalés, à l’entrée de chaque village.</li><li><strong>Les péages</strong> : les autoroutes marquées « cuota » sont payantes, plus sûres et plus rapides. Prévoyez des espèces.</li><li><strong>L’essence</strong> : un employé fait le plein. Vérifiez que la pompe est à zéro et laissez quelques pesos.</li><li><strong>La nuit</strong> : évitez. Animaux, trous et voitures sans feux.</li></ul>
<aside class="note"><h3>En cas de contrôle</h3><p>Gardez à portée de main votre permis, votre passeport et le contrat. Si l’on vous parle d’une amende, demandez à la payer au poste, avec un reçu.</p></aside>`},

'cancun-playa-ou-tulum':{r:'Où aller',p:'2026-12-29',
 e:['Playa del Carmen pour un premier voyage, surtout sans voiture','Cancún pour un séjour court, à une demi-heure de l’aéroport','Tulum pour être aux ruines et aux cénotes avant les groupes'],
 t:'Cancún, Playa del Carmen ou Tulum : où loger ?',s:'tulum',v:['cancun','playa','tulum'],
 d:'Les trois villes tiennent sur 130 km de côte. Plage, budget, transports : ce qui les sépare, et laquelle prendre.',
 h:()=>`
<p class="chapo">Prenez Cancún pour un séjour court à la plage, Playa del Carmen si vous n’avez pas de voiture, Tulum pour les cénotes et les ruines. Si c’est votre premier voyage, choisissez Playa.</p>
<h2 id="s1">Les distances</h2>
<p>Les trois villes sont sur la même route. On peut dormir dans l’une et visiter les deux autres à la journée.</p>
${COTE()}
<p>En bus, comptez à peu près 1 h 30 de Cancún à Playa, puis 1 h de Playa à Tulum. Le Tren Maya relie aussi l’aéroport de Cancún à Tulum en un peu moins de deux heures, mais avec peu de départs par jour et des gares à l’écart des centres.</p>
<h2 id="s2">Le comparatif</h2>
<div class="tbl"><table><thead><tr><th></th><th>Cancún</th><th>Playa del Carmen</th><th>Tulum</th></tr></thead><tbody>
<tr><th>Ambiance</th><td>Grands hôtels, vie nocturne</td><td>Station animée, tout à pied</td><td>Chère côté plage, plus simple au pueblo</td></tr>
<tr><th>Plage</th><td>Longue, large, eau turquoise</td><td>Plus étroite, en pleine ville</td><td>Superbe, à distance du pueblo</td></tr>
<tr><th>Sans voiture</th><td>Facile en bus</td><td>Très facile</td><td>Vélo ou taxi nécessaires</td></tr>
<tr><th>Budget</th><td>Large choix, le centre est abordable</td><td>Moyen</td><td>Élevé côté plage, moyen au pueblo</td></tr>
<tr><th>Idéal pour</th><td>Un séjour court ou en famille</td><td>Un premier voyage</td><td>Un couple, ou un second séjour</td></tr>
</tbody></table></div>
<h2 id="s3">Cancún</h2>
<p>L’aéroport est à une demi-heure de la plage. C’est là que se trouvent la plupart des hôtels tout compris. La zone hôtelière ressemble à beaucoup d’autres stations balnéaires : passez au moins une soirée au centre et une journée à <a href="#/ville/cancun">Isla Mujeres</a>.</p>
${HOT('cancun')}
<h2 id="s4">Playa del Carmen</h2>
<p>Le ferry de Cozumel part du centre et les minibus collectifs longent la côte toute la journée. On rentre dîner à pied. La plage est plus étroite qu’à Cancún, et la Quinta Avenida est très touristique.</p>
${HOT('playa')}
<h2 id="s5">Tulum</h2>
<p>Dormez-y pour arriver aux ruines et aux cénotes avant les groupes. Les hôtels du bord de mer sont chers, et la route de la plage est souvent embouteillée. Deux ou trois nuits suffisent.</p>
${HOT('tulum')}
<aside class="note"><h3>Vérifiez les sargasses avant de réserver « vue mer »</h3><p>Ces algues brunes touchent surtout la côte entre le printemps et la fin de l’été. Si vous partez à cette période, prenez un logement avec piscine.</p></aside>
<h2 id="s6">Pour dix jours</h2>
<p>Une nuit à Cancún si votre vol arrive tard, cinq à Playa, trois à Tulum. Vous ne changez d’hôtel que deux fois.</p>`,
 som:[['s1','Les distances'],['s2','Le comparatif'],['s3','Cancún'],['s4','Playa del Carmen'],['s5','Tulum'],['s6','Pour dix jours']]},
'monterrey-en-3-jours':{r:'Itinéraires',p:'2026-12-29',
 e:['Un jour pour le centre et Fundidora, un pour la montagne, un pour Santiago','Tout se fait en VTC, sauf si vous enchaînez Santiago et La Huasteca','À faire en mars, avril, octobre ou novembre'],
 t:'Que faire à Monterrey en 3 jours',s:'monterrey',v:['monterrey'],
 d:'Un jour en ville, un jour en montagne, un jour à la cascade Cola de Caballo.',
 h:()=>`
<p class="chapo">Peu d’itinéraires français vont au nord de Mexico. Trois jours suffisent pour voir Monterrey : un pour le centre, un pour la montagne, un pour Santiago.</p>
<h2 id="s1">Jour 1 : le centre et Fundidora</h2>
<p>Commencez par la Macroplaza, la grande esplanade du centre, et le MARCO, le musée d’art contemporain (il y a une colombe géante devant l’entrée). Rejoignez ensuite le Paseo Santa Lucía, un canal artificiel que l’on suit à pied ou en bateau.</p>
<p>Il débouche au parc Fundidora. Cette ancienne aciérie a gardé ses cheminées et son haut-fourneau, aujourd’hui un musée de l’acier. En fin de journée, on y voit bien le Cerro de la Silla, la montagne en forme de selle.</p>
<h2 id="s2">Jour 2 : la montagne</h2>
<p>Deux possibilités, toutes les deux accessibles en VTC :</p>
<ul><li><strong>Chipinque</strong>, au-dessus de San Pedro : forêt, sentiers balisés, points de vue sur l’agglomération.</li><li><strong>La Huasteca</strong>, à Santa Catarina : un canyon aux parois verticales. On peut s’y promener sans grimper.</li></ul>
<p>Le soir, commandez du cabrito, le chevreau grillé de la région, ou une carne asada. Dans le Barrio Antiguo, les bars s’animent surtout du jeudi au samedi.</p>
${RESA('monterrey')}
<h2 id="s3">Jour 3 : Santiago</h2>
<p>Santiago est un village classé « pueblo mágico », à moins d’une heure au sud. La cascade Cola de Caballo, haute d’environ 25 mètres, se trouve juste à côté, à 45 km de Monterrey. Le parc ouvre généralement tous les jours vers 9 h et ferme en fin d’après-midi.</p>
<p>Autre idée : les grottes de García, au nord-ouest de la ville. Vérifiez les horaires avant d’y aller.</p>
<aside class="note"><h3>Se déplacer</h3><p>Le métro dessert le centre et Fundidora. Pour les montagnes, le plus simple est une application de VTC à l’aller, en gardant du réseau pour le retour, ou une voiture de location si vous enchaînez Santiago et La Huasteca.</p></aside>
<h2 id="s4">Quand y aller</h2>
<p>En mars, avril, octobre ou novembre. L’été est très chaud. En janvier, il peut faire froid plusieurs jours de suite : prenez une veste.</p>
${CAL('monterrey')}`,
 som:[['s1','Jour 1 : le centre'],['s2','Jour 2 : la montagne'],['s3','Jour 3 : Santiago'],['s4','Quand y aller']]},
'quand-partir-au-mexique':{r:'Quand partir',p:'2026-12-29',
 e:['La saison sèche va de novembre à avril environ','Septembre et octobre sont les mois les plus risqués sur les côtes','Fin novembre : peu de pluie, et pas encore les prix de Noël'],
 t:'Quand partir au Mexique, ville par ville',s:'merida',v:['puerto','merida','lapaz'],
 d:'La saison sèche va de novembre à avril, avec de gros écarts d’une ville à l’autre. Le calendrier mois par mois.',
 h:()=>`
<p class="chapo">Le Mexique a une saison sèche, de novembre à avril environ, et une saison des pluies le reste de l’année. Les dates varient selon la région : à Mérida, avril est déjà trop chaud, alors qu’à La Paz c’est l’un des meilleurs mois.</p>
<h2 id="s1">Le calendrier complet</h2>
<p>Touchez une ville pour ouvrir son guide.</p>
${CALTOUT()}
<h2 id="s2">La saison des pluies</h2>
<p>En général, il fait beau le matin et il y a un orage en fin de journée. À Mexico, Oaxaca ou Guadalajara, il suffit de faire les visites le matin.</p>
<h2 id="s3">Les ouragans</h2>
<p>La saison court de juin à novembre, avec un risque plus marqué en septembre et octobre. Elle concerne les deux côtes. Si vous partez à cette période, prenez une assurance qui couvre les annulations liées à la météo.</p>
<h2 id="s4">Les semaines à réserver très tôt</h2>
<ul><li><strong>Noël et Nouvel An</strong> : prix les plus hauts de l’année sur les plages.</li><li><strong>La Semaine sainte</strong> : tout le pays part en vacances en même temps.</li><li><strong>Le Jour des morts</strong>, autour du 1<sup>er</sup> et du 2 novembre : Oaxaca et Mexico affichent complet.</li></ul>
<aside class="note"><h3>Un bon créneau : fin novembre</h3><p>Les pluies sont finies presque partout et les prix de Noël n’ont pas encore commencé.</p></aside>`,
 som:[['s1','Le calendrier complet'],['s2','La saison des pluies'],['s3','Les ouragans'],['s4','Les semaines chargées']]}
};
const PREP=[
['Faut-il un visa ?','Pour un séjour touristique de moins de 180 jours, les voyageurs français n’ont pas besoin de visa. Il faut un passeport valide. La durée exacte est accordée à l’arrivée : vérifiez ce qui est inscrit avant de quitter le comptoir.'],
['Est-ce que c’est sûr ?','Cela dépend de la région, et la situation change. Lisez les <a href="https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/mexique/" target="_blank" rel="noopener">conseils aux voyageurs du ministère des Affaires étrangères</a>, qui détaillent les zones déconseillées. Sur place, évitez de rouler de nuit entre les villes.'],
['Comment payer ?','En pesos. Si un terminal ou un distributeur propose de convertir en euros, refusez : le taux est presque toujours moins bon. Gardez des espèces pour les marchés, les minibus et les petits restaurants.'],
['Comment circuler entre les villes ?','L’avion pour les grandes distances, le bus pour le reste. Les compagnies de première classe sont confortables et desservent très bien le Sud et le Yucatán. La voiture devient utile en Basse-Californie et autour de Mérida.'],
['Peut-on boire l’eau du robinet ?','Non. Buvez de l’eau en bouteille ou filtrée ; beaucoup de logements mettent une bonbonne à disposition. Dans les restaurants, les glaçons proviennent en général d’eau purifiée.'],
['Comment avoir internet ?','Une eSIM achetée avant le départ évite de chercher une boutique à l’arrivée, si votre téléphone est compatible. Sinon, les cartes prépayées locales se trouvent partout.']
];

/* Gabarits : ce fichier ne touche pas à la page, il fabrique du HTML. Il sert au navigateur et à build.mjs. */
const NIV=['À éviter','Possible','Idéal'],cap=s=>s[0].toUpperCase()+s.slice(1),en=m=>'en '+MOIS[m];
const ext='target="_blank" rel="sponsored nofollow noopener"';
const bons=k=>{const m=[...V[k].m].map(Number),o=[],at=j=>m[(j+12)%12]===2;for(let s=0;s<12;s++)if(at(s)&&!at(s-1)){let e=s;while(at(e+1)&&e<s+11)e++;o.push(e===s?MOIS[s]:e===s+1?`${MOIS[s]} et ${MOIS[e%12]}`:`${MOIS[s]} à ${MOIS[e%12]}`)}return o.join(', ')};
/* Adresses. Dans les gabarits on écrit #/ville/x ou #/article/x ; L() met la vraie adresse. */
const CHEMIN=r=>{const[t,i]=r.split('/');return r===''?'./':t==='ville'?`villes/${i}/`:t==='article'?`articles/${i}/`:t==='articles'||t==='credits'?t+'/':'./#'+t};
const L=h=>h.replace(/href="#\/([^"]*)"/g,(_,r)=>`href="${SEUL?'#/'+r:CHEMIN(r)}" data-r="${r}"`);
/* Photos : vraie balise <img> avec src. grand = photo plein écran. Si un fichier échoue, on tente l’autre taille. */
const FOC={lapaz:'70% 50%',tulum:'80% 40%',vallarta:'66% 40%',mexico:'50% 60%',merida:'38% 50%',cancun:'58% 40%',puerto:'62% 60%',oaxaca:'8% 40%',monterrey:'66% 60%',veracruz:'52% 50%',playa:'42% 40%',wabi:'50% 50%',ruines:'50% 50%',baleine:'45% 40%',tacos:'45% 55%',route:'35% 50%',mole:'60% 50%',cochinita:'60% 30%',poisson:'40% 50%',ceviche:'45% 45%',lechero:'45% 50%'};
const IMG=(k,z='100vw',grand)=>{const p=P[k],[a,b]=SRC[k];return`<img src="${grand&&SEUL?a:b}"${SEUL?'':` srcset="${b} 760w, ${a} ${p.w}w" sizes="${z}"`} width="${p.w}" height="${p.h}" alt="${p.l}" style="object-position:${FOC[k]};--b:${p.c}"${grand||SEUL?'':' loading="lazy"'} data-i="${k}">`};
const LIG=n=>n==='La Paz'?[n]:n==='Playa del Carmen'?['Playa del','Carmen']:n.split(' ');
const flc='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16 16 4M6.500 4H16v9.500"/></svg>';
const lieu=k=>`left:${(OU[k][0]+20)/10.4}%;top:${(OU[k][1]+20)/6.9}%`;

/* ---------- Accueil ---------- */
const TOUR=['puerto','oaxaca','mexico','guadalajara','vallarta','lapaz','monterrey','veracruz','merida','cancun','playa','tulum'];
/* place du nom : o à gauche, n au-dessus. m… : variante au téléphone, mc = nom affiché une fois choisi */
const ANC={vallarta:'o',lapaz:'o me',merida:'n mo',cancun:'mn',playa:'mo mc',tulum:'mo mc',guadalajara:'n',mexico:'n',puerto:'mb'};
const pPoints=()=>TOUR.map((k,i)=>`<a href="#/ville/${k}" data-k="${k}" class="${ANC[k]||''}" style="${lieu(k)};--i:${i};${co(V[k].r)}"><i></i><span>${V[k].n}</span></a>`).join('');
const pFiches=()=>TOUR.map(k=>`<a class="fi" href="#/ville/${k}" data-k="${k}"><div class="cad" style="--b:${P[k].c}">${IMG(k,'(max-width:999px) 82vw, 430px')}</div><div><h3>${V[k].n}</h3><p>${V[k].t}</p><span class="li">Lire le guide</span></div></a>`).join('');
/* une couleur par région et par rubrique : [fond, texte] */
const COUL={'Caraïbes':['#0b7f80','#fff'],'Pacifique':['#cf2f68','#fff'],'Centre':['#e9a51f','#14181d'],'Nord':['#c24e2a','#fff'],'Où aller':['#0b7f80','#fff'],'Itinéraires':['#cf2f68','#fff'],'Quand partir':['#e9a51f','#14181d'],'Sur place':['#c24e2a','#fff']};
const co=n=>`--co:${COUL[n][0]};--ct:${COUL[n][1]}`;
const ORD=['lapaz','puerto','oaxaca','tulum','guadalajara','mexico','cancun','vallarta','merida','monterrey','veracruz','playa'];
const tuile=(k,m,z)=>`<a class="tu" href="#/ville/${k}" data-k="${k}" style="${co(V[k].r)}"><div class="cad" style="--b:${P[k].c}">${IMG(k,z)}</div><b>${V[k].n}</b><span>${m<0?cap(bons(k)):NIV[V[k].m[m]]+' '+en(m)}</span></a>`;
const pGal=()=>ORD.map(k=>tuile(k,-1,'(max-width:999px) 80vw, 40vw')).join('')+'<p class="vide" hidden></p>';
const pFaq=()=>PREP.map(([q,r],i)=>`<details name="faq" style="${co(RUB[i%4])}"${i?'':' open'}><summary><h3>${q}</h3></summary><p>${r}</p></details>`).join('');
const pMenu=()=>ORDRE.slice().sort((a,b)=>V[a].n.localeCompare(V[b].n,'fr')).map((k,i)=>`<a href="#/ville/${k}" style="--i:${i};${co(V[k].r)}">${V[k].n}</a>`).join('');

/* ---------- Le blog ---------- */
const ids=Object.keys(A),RUB=['Itinéraires','Où aller','Quand partir','Sur place'];
const duree=id=>Math.max(2,Math.round(A[id].h().replace(/<(aside class="resa"|table class="grille")[\s\S]*?<\/(aside|table)>/g,'').replace(/<[^>]+>/g,' ').split(/\s+/).length/200))+' min';
const dateFr=d=>{const[a,m,j]=d.split('-');return`${+j} ${MOIS[m-1]} ${a}`};
const carteA=(id,z,h='h3')=>`<a class="ar" href="#/article/${id}" data-rub="${A[id].r}" style="${co(A[id].r)}"><div class="cad" style="--b:${P[A[id].s].c}">${IMG(A[id].s,z)}</div><div><p class="meta"><span>${A[id].r}</span></p><${h}>${A[id].t}</${h}><p>${A[id].d}</p></div></a>`;
const pArts=()=>ids.slice(0,5).map((id,i)=>carteA(id,i?'(max-width:999px) 230px, 34vw':'(max-width:999px) 110vw, 58vw')).join('');
const pBlog=()=>`<div class="blog"><header><h1 tabindex="-1">Articles</h1><div class="rub" role="group" aria-label="Rubriques"><button type="button" aria-pressed="true" data-b="">Tout</button>${RUB.map(r=>`<button type="button" aria-pressed="false" data-b="${r}" style="${co(r)}">${r}</button>`).join('')}</div></header>
 <div class="liste">${ids.map((id,i)=>carteA(id,i?'(max-width:999px) 110vw, 48vw':'(max-width:999px) 130vw, 62vw','h2')).join('')}</div></div>`;
const FIG=k=>`<figure class="dedansfig">${IMG(k,'(max-width:999px) 130vw, 700px')}<figcaption>${P[k].l}. Photo ${P[k].a}, <a href="#/credits">${P[k].li}</a></figcaption></figure>`;

/* ---------- Blocs des guides ---------- */
const LOGO=(id,nom='')=>LOGOS[id]?`<i class="marque"><img src="${LOGOS[id]}" alt="${nom}"></i>`:nom;
const offres=n=>[[LIENS.hotel(n),'Hôtels','Booking.com','booking'],[LIENS.activite(n),'Excursions','GetYourGuide','getyourguide'],[LIENS.voiture(),'Voitures','Discover Cars','discovercars']];
const RESA=k=>`<aside class="resa" style="${co(V[k].r)}"><h3>Réserver à ${V[k].n}</h3>${offres(V[k].n).map(([u,a,b,l])=>`<a href="${u}" ${ext}><b>${a}</b><span>${LOGO(l,b)}</span>${flc}</a>`).join('')}<p>Liens affiliés : si vous réservez, nous touchons une commission. Vous payez le même prix.</p></aside>`;
const CAL=k=>`<ol class="cal" style="${co(V[k].r)}">${MOIS.map((m,i)=>`<li class="n${V[k].m[i]}" style="--i:${i}"><span>${MC[i]}</span><em>${NIV[V[k].m[i]]}</em></li>`).join('')}</ol>`;
const CALTOUT=()=>`<div class="tbl"><table class="grille"><thead><tr><th>Ville</th>${MC.map(m=>`<th>${m}</th>`).join('')}</tr></thead><tbody>${ORDRE.map(k=>`<tr style="${co(V[k].r)}"><th><a href="#/ville/${k}">${V[k].n}</a></th>${[...V[k].m].map((n,i)=>`<td class="n${n}" style="--i:${i}"><i></i><span class="vh">${NIV[n]}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="leg"><span class="n2"><i></i>Idéal</span><span class="n1"><i></i>Possible</span><span class="n0"><i></i>À éviter</span></p>`;
const COTE=()=>`<figure class="cote"><div><b>Cancún</b><i></i><span>68 km</span><i></i><b>Playa del Carmen</b><i></i><span>63 km</span><i></i><b>Tulum</b></div></figure>`;
/* un lieu : nom, adresse (vers la carte), description, lien */
const pin='<svg class="pin" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14.500S3 10 3 6.300a5 5 0 0 1 10 0C13 10 8 14.500 8 14.500Z"/><circle cx="8" cy="6.300" r="1.700"/></svg>';
const PLAN=(q,t)=>`<a class="plan" href="${LIENS.carte(q)}" target="_blank" rel="noopener">${pin}<span>${t}</span></a>`;
const HOT=k=>`<div class="lieux">${D[k].d.map(([n,o,t,f])=>`<div class="lieu"><h3>${n}</h3>${PLAN(n+', '+V[k].n,o)}<p>${t}</p><a class="res" href="${LIENS.fiche(n,f,V[k].n)}" ${ext}>${LOGO('booking')}Voir sur Booking${flc}</a></div>`).join('')}</div>`;
const TAB=k=>`<div class="lieux">${D[k].m.map(([n,o,t,b])=>`<div class="lieu"><h3>${n}</h3>${PLAN(n+', '+o.split(',')[0]+', '+V[k].n,o)}<p>${t}</p>${b?`<p class="dist">${b}</p>`:''}</div>`).join('')}</div>`;
const pTable=()=>TABLE.map(([p,n,k])=>`<a class="tu" href="#/ville/${k}" data-vers="manger" style="${co(V[k].r)}"><div class="cad" style="--b:${P[p].c}">${IMG(p,'(max-width:999px) 60vw, 22vw')}</div><b>${n}</b><span>${V[k].n}</span></a>`).join('');
const autres=L=>`<div class="autres" style="--q:${Math.max(2,L.length)}">${L.map(k=>tuile(k,-1,'(max-width:999px) 90vw, 45vw')).join('')}</div>`;
function pVille(k){const v=V[k],i=TOUR.indexOf(k),sv=[1,2,3].map(n=>TOUR[(i+n)%12]),ar=ids.filter(a=>A[a].v.includes(k)),L=LIG(v.n);
 return`<article class="ville" data-co style="${co(v.r)}"><header class="ouv" style="--b:${P[k].c}"><figure class="grande">${IMG(k,'(max-width:999px) 200vw, 100vw',1)}</figure><div class="ti"><h1 tabindex="-1" style="--n:${v.n.length};--l:${Math.max(...L.map(x=>x.length))}">${L.join(' <br>')}</h1><p>${v.t}</p></div></header>
 <div class="feuille"><div class="dedans"><dl class="faits"><div><dt>Durée</dt><dd>${v.j}</dd></div><div><dt>Quand</dt><dd>${cap(bons(k))}</dd></div><div><dt>Aéroport</dt><dd>${v.a}</dd></div></dl>
 <nav class="sauts" aria-label="Dans ce guide"><a href="#/ville/${k}#voir" data-s="voir">À faire</a><a href="#/ville/${k}#dormir" data-s="dormir">Dormir</a><a href="#/ville/${k}#manger" data-s="manger">Manger</a><a href="#/ville/${k}#mois" data-s="mois">Quand partir</a></nav>
 <div class="pres"><p class="chapo">${v.i}</p><div class="loc"><img src="${CARTE}" width="1040" height="690" alt="Position de ${v.n} sur la carte"><i style="${lieu(k)}"></i></div></div>
 <section class="faire" id="voir"><h2>À faire</h2><div>${v.f.map(([a,b],i)=>`<div><h3>${a}</h3><div><p>${b}</p>${PLAN(D[k].g[i],'Voir sur la carte')}</div></div>`).join('')}</div></section>
 <section id="dormir"><h2>Où dormir</h2>${HOT(k)}<p class="petit">Liens affiliés. Choix faits sur l’emplacement et les avis en ligne, sans séjour sur place de notre part.</p></section>
 <section id="manger"><h2>Où manger</h2><div class="plat${D[k].p?'':' sans'}">${D[k].p?`<figure><div class="cad" style="--b:${P[D[k].p].c}">${IMG(D[k].p,'(max-width:999px) 100vw, 45vw')}</div></figure>`:''}<div><h3>${D[k].q[0]}</h3><p>${D[k].q[1]}</p></div></div>${TAB(k)}</section>
 <section id="mois"><h2>Mois par mois</h2>${CAL(k)}<p class="savoir">${v.k}</p></section>
 ${RESA(k)}
 ${ar.length?`<section class="faire"><h2>À lire aussi</h2><div>${ar.map(a=>`<a href="#/article/${a}"><h3>${A[a].t}</h3><p>${A[a].d}</p></a>`).join('')}</div></section>`:''}
 <section class="suite"><h2>Ensuite</h2>${autres(sv)}</section><p class="credit">Photo : ${P[k].l}, ${P[k].a}, <a href="#/credits">${P[k].li}</a></p></div></div>
 <nav class="barre" aria-label="Réserver">${offres(v.n).map(([u,a])=>`<a href="${u}" ${ext}>${a}</a>`).join('')}</nav></article>`}
/* le sommaire vient des <h2> du texte */
function pArt(id){const a=A[id],som=[];let n=0;const txt=a.h().replace(/<h2(?: id="[^"]*")?>(.*?)<\/h2>/g,(_,t)=>{som.push(['s'+ ++n,t]);return`<h2 id="s${n}">${t}</h2>`}),i=ids.indexOf(id);
 const sv=[...ids.filter(x=>x!==id&&A[x].r===a.r),...[1,2,3,4,5].map(k=>ids[(i+k)%ids.length])].filter((x,j,t)=>x!==id&&t.indexOf(x)===j).slice(0,3),lis=som.map(([i,t])=>`<li><a href="#/article/${id}#${i}" data-s="${i}">${t}</a></li>`).join('');
 return`<article class="lire" data-co style="${co(a.r)}"><header><p class="fil"><a href="#/articles">Articles</a><a href="#/articles" data-b="${a.r}">${a.r}</a></p><h1 tabindex="-1">${a.t}</h1><p>${a.d}</p><p class="sig"><time datetime="${a.p}">${dateFr(a.p)}</time><span>${duree(id)} de lecture</span><button type="button" class="part">Partager</button></p></header>
 <figure class="grande">${IMG(a.s,'(max-width:999px) 130vw, 100vw',1)}<figcaption>${P[a.s].l}. Photo ${P[a.s].a}, <a href="#/credits">${P[a.s].li}</a></figcaption></figure>
 <div class="deux"><nav class="som" aria-label="Sommaire"><ol>${lis}</ol></nav><div class="corps"><section class="ess"><h3>L’essentiel</h3><ul>${a.e.map(x=>`<li>${x}</li>`).join('')}</ul></section><details class="somm"><summary><h3>Dans cet article</h3></summary><ol>${lis}</ol></details>${txt}
 <aside class="villes"><h3>${a.v.length>1?'Les guides des villes citées':'Le guide de la ville'}</h3>${a.v.map(k=>`<a href="#/ville/${k}"><div class="cad" style="--b:${P[k].c}">${IMG(k,'160px')}</div><b>${V[k].n}</b><span>${V[k].t}</span></a>`).join('')}</aside></div></div>
 <section class="suite"><h2>À lire ensuite</h2><div class="autres" style="--q:3">${sv.map(x=>carteA(x,'(max-width:999px) 90vw, 32vw')).join('')}</div><a class="tous" href="#/articles">Tous les articles</a></section></article>`}
const pCred=()=>`<article class="lire cred"><header><h1 tabindex="-1">Crédits photo</h1><p>Les photos viennent de Wikimedia Commons. Elles ont été recadrées et leurs couleurs retravaillées ; le volcan de l’accueil a été détouré et placé sur un ciel recomposé. Les versions modifiées des photos « BY-SA » restent sous la même licence.</p><p>Les logos Booking.com et GetYourGuide appartiennent à leurs propriétaires. Ils indiquent vers quel site mène un lien.</p></header><ul>${Object.values(P).map(p=>{const[,t,v]=p.li.match(/CC (BY(?:-SA)?) ([\d.]+)/);return`<li><b>${p.l}</b><span>${p.a}</span><span><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.f.replace(/ /g,'_'))}" target="_blank" rel="noopener">Original</a> <a href="https://creativecommons.org/licenses/${t.toLowerCase()}/${v}/deed.fr" target="_blank" rel="noopener">${p.li}</a></span></li>`}).join('')}</ul></article>`;


/* ---------- Une adresse → un titre, une description, une page ---------- */
const NOM='Ahorita Mexique';
function PAGE(r){const[t,id]=r.split('/');
 if(t==='ville'&&V[id])return{type:'ville',titre:`${V[id].n} : que faire, où dormir, où manger | ${NOM}`,desc:V[id].t+' À voir, meilleure période et conseils pratiques.',html:()=>pVille(id),photo:id};
 if(t==='article'&&A[id])return{type:'article',titre:`${A[id].t} | ${NOM}`,desc:A[id].d,html:()=>pArt(id),photo:A[id].s};
 if(t==='articles')return{type:'articles',titre:`Articles et itinéraires au Mexique | ${NOM}`,desc:'Itinéraires, comparatifs, saisons et conseils pratiques pour préparer un voyage au Mexique.',html:pBlog,photo:ids.length&&A[ids[0]].s};
 if(t==='credits')return{type:'credits',titre:`Crédits photo | ${NOM}`,desc:'Auteurs et licences des photos du site.',html:pCred};
 return null}
const ROUTES=()=>['articles',...ids.map(i=>'article/'+i),...ORDRE.map(k=>'ville/'+k),'credits'];
const FENTES={tables:pTable,points:pPoints,fiches:pFiches,arts:pArts,gal:pGal,faq:pFaq,wabi:()=>IMG('wabi','(max-width:999px) 110vw, 50vw')+`<figcaption>${P.wabi.l}</figcaption>`,fin:()=>IMG('veracruz','100vw')};

const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const CALME=matchMedia('(prefers-reduced-motion:reduce)').matches,MOB=matchMedia('(max-width:999px)'),SURVOL=matchMedia('(hover:hover)').matches;
const baseEl=$('base');if(baseEl)baseEl.href=document.baseURI;const RACINE=document.baseURI.split(/[?#]/)[0];
const acc=$('#accueil'),page=$('#page'),tete=$('#tete');let clic=null;
addEventListener('error',e=>{const i=e.target;if(i.tagName==='IMG'&&i.dataset.i&&!i.dataset.x){i.dataset.x=1;i.removeAttribute('srcset');i.src=SRC[i.dataset.i][0]}},true);
/* le HTML est déjà dans les pages publiées ; on ne remplit que ce qui est vide */
const remplir=(e,f)=>{if(e&&!e.firstElementChild)e.innerHTML=L(f())};

/* ---------- Défilement ---------- */
const mot=$('.mot');
const defile=()=>{const y=scrollY;if(acc&&!acc.hidden&&y<innerHeight&&!CALME)mot.style.transform=`translateY(${y*.42}px)`;if(acc)$('.mont').classList.toggle('dort',y>innerHeight*.9);const f=$('.feuille',acc&&!acc.hidden?acc:page);tete.classList.toggle('plein',!f||f.getBoundingClientRect().top<tete.offsetHeight*.6);
 if(!CALME&&acc&&!acc.hidden){const b=$('#fin').getBoundingClientRect();if(b.top<innerHeight)$('#fin img').style.transform=`translateY(${(Math.min(1,Math.max(0,(innerHeight-b.top)/(innerHeight+b.height)))*13-13).toFixed(2)}%)`}
 const c=$('.corps',page);if(c){const b=c.getBoundingClientRect();tete.style.setProperty('--lu',Math.min(1,Math.max(0,(innerHeight*.6-b.top)/b.height)).toFixed(4))}};
addEventListener('scroll',()=>requestAnimationFrame(defile),{passive:true});

/* ---------- Accueil ---------- */
const points=$('#points'),fiches=$('#fiches'),gal=$('#gal');let cour=null,auto=0;
if(acc){Object.keys(FENTES).forEach(k=>remplir($('#'+k),FENTES[k]));$('#fin img').style.objectPosition='';
var heure=()=>{const[h,m]=new Intl.DateTimeFormat('fr-FR',{timeZone:'America/Mexico_City',hour:'numeric',minute:'2-digit'}).format().split(':');$('#heure').innerHTML=`Il est ${+h} <i>h</i> ${m} à Mexico`};heure();setInterval(heure,15000);
}
const fi=k=>$(`.fi[data-k=${k}]`);
function choisir(k,glisse=true){if(k===cour)return;const av=cour;cour=k;
 $$('a',points).forEach(a=>a.classList.toggle('sel',a.dataset.k===k));
 $$('.fi').forEach(f=>{f.classList.toggle('sel',f.dataset.k===k);f.classList.toggle('sort',f.dataset.k===av);f.tabIndex=MOB.matches||f.dataset.k===k?0:-1});
 if(av)voler(av,k);const n=TOUR.indexOf(k);$('#rang span').textContent=n+1;$('#rang').style.setProperty('--x',n/11);
 if(MOB.matches&&glisse){auto=Date.now()+1500;const f=fi(k);fiches.scrollTo({left:f.offsetLeft-(fiches.clientWidth-f.offsetWidth)/2,behavior:CALME||!av?'auto':'smooth'})}}
/* un trait part de la ville quittée et rejoint la nouvelle */
function voler(a,b){if(CALME||!points.offsetParent)return;const[x,y]=OU[a],[u,v]=OU[b],d=Math.hypot(u-x,v-y),c=$('#vol');
 c.innerHTML=`<path pathLength="1" d="M${x+20} ${y+20}Q${(x+u)/2+20} ${(y+v)/2+20-d*.28} ${u+20} ${v+20}"/>`;
 c.firstChild.animate([{strokeDashoffset:1},{strokeDashoffset:0,offset:.5},{strokeDashoffset:0,offset:.6},{strokeDashoffset:-1}],{duration:1250,easing:'cubic-bezier(.4,0,.2,1)',fill:'both'})}
const proche=(e,max)=>{const r=$('#relief').getBoundingClientRect();let m=max,q=null;for(const k in OU){const d=Math.hypot((OU[k][0]+20)/1040*r.width+r.left-e.clientX,(OU[k][1]+20)/690*r.height+r.top-e.clientY);if(d<m){m=d;q=k}}return q};
let att;
if(acc){
['touchstart','scrollend'].forEach(t=>fiches.addEventListener(t,()=>auto=0,{passive:true}));
fiches.addEventListener('scroll',()=>{if(Date.now()<auto)return;const c=fiches.scrollLeft+fiches.clientWidth/2;let m=1e9,q;$$('.fi').forEach(f=>{const d=Math.abs(f.offsetLeft+f.offsetWidth/2-c);if(d<m){m=d;q=f.dataset.k}});choisir(q,false)},{passive:true});
if(SURVOL)$('#relief').addEventListener('mousemove',e=>{const q=e.target.closest('span')?.parentNode.dataset.k||proche(e,34);clearTimeout(att);if(q&&q!==cour)att=setTimeout(()=>choisir(q),70)});
points.addEventListener('focusin',e=>{const a=e.target.closest('a');if(a&&a.matches(':focus-visible'))choisir(a.dataset.k)});
/* un appui choisit la ville la plus proche du doigt, un second ouvre le guide */
$('#relief').addEventListener('click',e=>{if(!e.detail)return;const s=e.target.closest('span')?.parentNode.dataset.k,q=s||proche(e,46);if(!q)return;e.preventDefault();e.stopPropagation();if(q!==cour)choisir(q);else{clic=$('.cad',fi(q));aller('ville/'+q)}});
/* toutes les photos de la carte sont prêtes avant qu’on y arrive */
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){$$('.fi img').forEach(i=>i.loading='eager');o.disconnect()}},{rootMargin:'500px'}).observe(fiches);
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){$('#carte').classList.add('vu');o.disconnect()}},{threshold:.25}).observe($('#relief'));

}

/* ---------- Les villes ---------- */
/* le filtre déplace les vignettes existantes : les photos ne sont jamais rechargées */
function filtrer(){const m=+$('#q-mois').value,e=$('#q-envie').value,ok=k=>(!e||V[k].e.includes(e))&&(m<0||V[k].m[m]!=='0');
 const L=ORD.filter(ok);if(m>=0)L.sort((a,b)=>V[b].m[m]-V[a].m[m]);
 $$('.tu',gal).forEach(t=>{const k=t.dataset.k,i=L.indexOf(k);t.hidden=i<0;t.style.order=i;$('span',t).textContent=m<0?cap(bons(k)):NIV[V[k].m[m]]+' '+en(m)});
 $('.vide',gal).hidden=L.length>0;$('.vide',gal).textContent='Aucune ville ne convient. Essayez un autre mois ou une autre envie.';
 const q=$('#compte');if(!CALME&&q.textContent)q.animate([{transform:'translateY(8px)',opacity:0},{transform:'none',opacity:1}],{duration:380,easing:'cubic-bezier(.2,.75,.15,1)'});
 q.textContent=L.length===12&&m<0?'Et la meilleure période pour chacune.':L.length>1?`${L.length} villes conviennent.`:L.length?'Une ville convient.':''}
if(acc){
$('#q-mois').innerHTML='<option value="-1">N’importe quand</option>'+MOIS.map((m,i)=>`<option value="${i}">${cap(m)}</option>`).join('');
$('#q-envie').innerHTML='<option value="">Un peu de tout</option><option>Plage</option><option>Culture</option><option>Montagne</option>';
$('#choix').addEventListener('change',()=>{if(!document.startViewTransition||CALME)return filtrer();const T=$$('.tu',gal);T.forEach(t=>t.style.viewTransitionName='v-'+t.dataset.k);const tr=document.startViewTransition(filtrer);tr.ready.catch(()=>{});tr.finished.finally(()=>T.forEach(t=>t.style.viewTransitionName=''))});
}

/* ---------- Articles : rubriques et partage ---------- */
let rub='';
function trier(b){rub=b;$$('.rub button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.b===b));$$('.liste .ar').forEach(a=>a.hidden=!!b&&a.dataset.rub!==b)}
document.addEventListener('click',e=>{const b=e.target.closest('.rub button');if(b){if(!document.startViewTransition||CALME)return trier(b.dataset.b);const T=$$('.liste .ar');T.forEach((t,i)=>t.style.viewTransitionName='a-'+i);const tr=document.startViewTransition(()=>trier(b.dataset.b));tr.ready.catch(()=>{});tr.finished.finally(()=>T.forEach(t=>t.style.viewTransitionName=''));return}
 const p=e.target.closest('.part');if(!p)return;const u=location.href.split('#s')[0],dit=t=>{p.textContent=t;setTimeout(()=>p.textContent='Partager',2200)};
 if(navigator.share)navigator.share({title:$('h1',page).textContent,url:u}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(()=>dit('Lien copié'),()=>dit('Copie impossible'));else dit('Copie impossible')});

/* ---------- Menu ---------- */
const menu=$('#menu'),bm=$('#bm');remplir($('#menu .vs'),pMenu);
const ouvrir=o=>{menu.hidden=!o;bm.setAttribute('aria-expanded',o);bm.textContent=o?'Fermer':'Menu';document.body.classList.toggle('ouvert',o);document.body.style.overflow=o?'hidden':'';if(o&&!CALME)menu.animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0)'}],{duration:480,easing:'cubic-bezier(.2,.75,.15,1)'})};
bm.onclick=()=>ouvrir(menu.hidden);menu.addEventListener('click',e=>{if(e.target.closest('a'))ouvrir(false)});addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){ouvrir(false);bm.focus()}});

/* ---------- Navigation ---------- */
let viser='';const ANCRES=['carte','villes','preparer'],memo={};let ici=null;history.scrollRestoration='manual';
const vers=(e,doux)=>e.scrollIntoView({behavior:doux&&!CALME?'smooth':'auto'});
/* route courante : #/… dans l’aperçu, la vraie adresse sur le site */
const lireRoute=()=>{if(SEUL)return location.hash.slice(2);const c=location.href.startsWith(RACINE)?location.href.slice(RACINE.length).split(/[?#]/)[0].replace(/index\.html$/,'').replace(/\/$/,''):'';return c.replace(/^villes\//,'ville/').replace(/^articles\//,'article/')||location.hash.slice(1)};
function aller(r){memo[ici]=scrollY;if(r==='')memo['']=0;if(SEUL){if(location.hash==='#/'+r)rendre();else location.hash='#/'+r;return}const u=new URL(CHEMIN(r),RACINE);if(!PAGE(r)&&!acc){location.href=u;return}history.pushState(null,'',u);rendre()}
document.addEventListener('click',e=>{const s=e.target.closest('[data-s]');if(s){e.preventDefault();const d=s.closest('details');if(d){d.classList.add('net');d.open=false;d.offsetHeight;d.classList.remove('net')}vers(document.getElementById(s.dataset.s),1);return}
 const a=e.target.closest('a[data-r]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;const r=a.dataset.r;e.preventDefault();rub=a.dataset.b||'';viser=a.dataset.vers||'';clic=$('.cad',a);
 if(acc&&!acc.hidden&&(ANCRES.includes(r)||r==='')){history.replaceState(null,'',SEUL?'#/'+r:new URL(CHEMIN(r),RACINE));if(r)vers(document.getElementById(r),1);else scrollTo({top:0,behavior:CALME?'auto':'smooth'});return}
 aller(r)});
let so,bo;function suivre(){so&&so.disconnect();bo&&bo.disconnect();const l=$$('.som a',page);
 if(l.length){so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)l.forEach(a=>a.classList.toggle('ici',a.dataset.s===e.target.id))}),{rootMargin:'-15% 0px -70% 0px'});l.forEach(a=>so.observe(document.getElementById(a.dataset.s)))}
 const b=$('.barre',page);if(b){const vu=new Set;bo=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vu.add(e.target):vu.delete(e.target));b.classList.toggle('la',!vu.size)});[$('.faits',page),$('#dormir',page),$('.resa',page),$('.suite',page),$('footer')].forEach(e=>bo.observe(e))}}
function rendre(retour){const r=lireRoute(),p=PAGE(r);if(!p&&!acc){location.reload();return}
 const premier=ici===null,deja=premier&&p&&page.firstElementChild;
 const poser=()=>{document.body.dataset.p=p?p.type:'accueil';$$('#tete nav a').forEach(a=>a.toggleAttribute('aria-current',!!p&&a.dataset.r==='articles'&&/^article/.test(r)));
  document.title=p?p.titre:'Ahorita Mexique : le Mexique, ville par ville';
  if(!p){acc.hidden=false;page.hidden=true;page.innerHTML='';ici=r;if(ANCRES.includes(r)&&retour!==true)vers(document.getElementById(r));else scrollTo(0,memo['']||memo[r]||0);ici='';defile();return}
  if(!deja)page.innerHTML=L(p.html());animer(page);if(p.type==='articles'&&rub)trier(rub);
  page.classList.toggle('entre',!premier);if(acc)acc.hidden=true;page.hidden=false;ici=r;scrollTo(0,retour===true?memo[r]||0:0);if(viser&&document.getElementById(viser))vers(document.getElementById(viser));viser='';tete.style.setProperty('--lu',0);const cl=$('[data-co]',page);tete.style.setProperty('--co',cl?getComputedStyle(cl).getPropertyValue('--co'):'');suivre();defile();if(!premier)$('h1',page).focus({preventScroll:true})};
 const c=clic;clic=null;
 if(document.startViewTransition&&!CALME&&!premier){if(c)c.style.viewTransitionName='photo';
  const tr=document.startViewTransition(()=>{if(c)c.style.viewTransitionName='';poser();const g=!page.hidden&&$('.grande',page);if(g&&c)(g.closest('.lire')?$('img',g):g).style.viewTransitionName='photo'});tr.ready.catch(()=>{});tr.finished.finally(()=>$$('.grande,.grande img').forEach(g=>g.style.viewTransitionName=''))}
 else poser()}
/* ---------- Petites animations à l’arrivée. Les photos restent toujours visibles : seul leur cadrage bouge. ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vu');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
const animer=r=>$$('h2,.plat .cad,.tu .cad,.ar .cad,#wabi,.cal,.loc,.cote,.grille,.resa',r).forEach(e=>{if(e.tagName==='H2'&&!e.firstElementChild)e.innerHTML=`<span>${e.innerHTML}</span>`;CALME?e.classList.add('vu'):io.observe(e)});
document.addEventListener('touchstart',()=>{},{passive:true});
if(acc){choisir('puerto');filtrer();animer(acc)}
/* « Retour » : on revient là où on était */
if(SEUL){let nav=false;document.addEventListener('click',()=>{nav=true;setTimeout(()=>nav=false,60)},true);addEventListener('hashchange',()=>rendre(!nav))}else addEventListener('popstate',()=>rendre(true));
rendre();
