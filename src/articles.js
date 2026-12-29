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
'jour-des-morts-oaxaca-mexico':{r:'Quand partir',p:'2026-12-29',
 e:['En 2027, les trois nuits vont du dimanche 31 octobre au mardi 2 novembre','La grande veillée est à Xoxocotlán, près d’Oaxaca, le soir du 31','Réservez votre logement plusieurs mois à l’avance'],
 t:'Le Jour des morts à Oaxaca et à Mexico',s:'mole',v:['oaxaca','mexico'],
 d:'Où aller chaque soir, comment se tenir dans un cimetière et ce que l’on mange pendant ces trois jours.',
 h:()=>`
<p class="chapo">Le Jour des morts n’est pas un carnaval. Les familles passent la nuit au cimetière avec leurs disparus, apportent leur plat préféré et font venir des musiciens. On peut y assister, à condition de se faire discret.</p>
<h2>Le calendrier</h2>
<div class="tbl"><table><thead><tr><th>Quand</th><th>Ce qui se passe</th><th>Où, près d’Oaxaca</th></tr></thead><tbody>
<tr><th>Fin octobre</th><td>Les marchés se couvrent d’œillets d’Inde orange, les autels apparaissent</td><td>Le centre et le marché de Abastos</td></tr>
<tr><th>31 octobre, la nuit</th><td>La plus grande veillée, et des cortèges costumés</td><td>Xoxocotlán, à une vingtaine de minutes</td></tr>
<tr><th>1<sup>er</sup> novembre</th><td>Le jour des enfants disparus, puis les fêtes de village</td><td>Atzompa, plus calme, et la vallée d’Etla</td></tr>
<tr><th>2 novembre</th><td>Le jour des adultes, en famille</td><td>Les cimetières de la ville</td></tr>
</tbody></table></div>
<h2>Les cortèges d’Oaxaca</h2>
<p>On les appelle « comparsas » : des fanfares et des groupes déguisés qui avancent dans les rues du centre. Beaucoup ne sont pas annoncés. Restez près de Santo Domingo en fin de journée et suivez la musique.</p>
<h2>Au cimetière</h2>
<ul><li>Demandez avant de photographier quelqu’un ou une tombe, et n’utilisez pas de flash.</li><li>Marchez dans les allées, jamais entre les bougies.</li><li>Achetez des fleurs ou du pain à l’entrée. Si l’on vous invite à vous asseoir, offrez-les.</li><li>Partez avant la fin : la nuit appartient aux familles.</li></ul>
<h2>Ce que l’on mange</h2>
<p>Le <strong>pan de muerto</strong>, un pain brioché, trempé dans du chocolat chaud. Et le <strong>mole negro</strong>, que les familles préparent pour l’autel autant que pour la table.</p>
${TAB('oaxaca')}
<h2>Et à Mexico ?</h2>
<p>La capitale a son grand défilé et des autels géants, plus spectaculaires et plus récents. Pour une veillée traditionnelle, allez à San Andrés Mixquic, un village au sud-est de la ville. On y va pour le 2 novembre, quand les familles décorent les tombes.</p>
<aside class="note"><h3>Réservez tôt</h3><p>Les hôtels du centre d’Oaxaca se remplissent des mois à l’avance. S’il n’y a plus rien, dormez à Mexico et passez deux nuits à Oaxaca avant la fête : les marchés sont déjà en fleurs.</p></aside>
${HOT('oaxaca')}`,
 so:[['Mexico Travel and Leisure','https://www.mexicotravelandleisure.com/blog/day-of-the-dead-oaxaca/'],['Travel Mexico Solo','https://travelmexicosolo.com/day-of-the-dead-oaxaca'],['Let’s Travel to Mexico','https://letstraveltomexico.com/oaxaca-day-of-the-dead-mexico-dia-de-muertos/'],['CNN, via KEYT','https://keyt.com/?p=1355674']]},
'budget-voyage-mexique':{r:'Sur place',p:'2026-12-29',
 e:['Environ 50 € par jour en voyageant simplement','Environ 105 € par jour et par personne avec un hôtel trois étoiles','La côte caraïbe coûte nettement plus cher que l’intérieur du pays'],
 t:'Quel budget pour un voyage au Mexique ?',s:'guadalajara',v:['oaxaca','merida','tulum'],
 d:'Vol, hôtel, repas, bus, sites et taxes : les ordres de grandeur relevés en 2026, et où économiser.',
 h:()=>`
<p class="chapo">Le Mexique n’est plus un pays très bon marché, surtout au bord de la mer. Mais l’écart entre un voyage simple et un voyage confortable reste grand, et c’est le logement qui le creuse.</p>
<h2>Par jour, sur place</h2>
<div class="tbl"><table><thead><tr><th>Style</th><th>Par personne</th><th>Ce que cela comprend</th></tr></thead><tbody>
<tr><th>Simple</th><td>Autour de 50 €</td><td>Auberge ou petit hôtel, repas de marché, bus</td></tr>
<tr><th>Confortable</th><td>Autour de 105 €</td><td>Hôtel trois étoiles, restaurants, visites</td></tr>
<tr><th>Haut de gamme</th><td>À partir de 440 €</td><td>Hôtels de luxe et excursions privées</td></tr>
</tbody></table></div>
<p>Le premier chiffre vient de voyageurs au long cours, qui voyagent lentement. Pour deux semaines de vacances avec plusieurs étapes, comptez plutôt entre les deux.</p>
<h2>Le vol</h2>
<p>Depuis Paris, un aller-retour coûte le plus souvent entre 700 et 1 050 €, vers Mexico comme vers Cancún. Les prix montent à Noël, en février et l’été.</p>
<h2>Les dépenses que l’on oublie</h2>
<ul><li><strong>La Visitax</strong> : 293 pesos par personne en 2026 dans l’État de Cancún, Playa et Tulum. Elle se paie en ligne, sur le site officiel.</li><li><strong>Les ruines</strong> : près de 700 pesos à Chichén Itzá et un peu moins de 600 à Uxmal en 2026.</li><li><strong>Le ferry d’Isla Mujeres</strong> : près de 800 pesos l’aller-retour avec Ultramar depuis la hausse de fin 2026.</li><li><strong>La voiture</strong> : de 40 à 90 € par jour, essence comprise. Vérifiez <a href="#/article/louer-une-voiture-au-mexique">l’assurance aux tiers</a>.</li><li><strong>Le pourboire</strong> : 10 à 15 % au restaurant.</li></ul>
<h2>Où économiser</h2>
<ul><li>Dormez en ville plutôt que sur la plage, surtout à Cancún et à Tulum.</li><li>Déjeunez au marché ou d’une « comida corrida », le menu du midi.</li><li>Prenez le bus : un Cancún–Mérida commence vers 475 pesos.</li><li>Partez fin novembre ou en début décembre, avant les prix de Noël.</li><li>Choisissez Oaxaca, Mérida ou Guadalajara plutôt que la côte caraïbe.</li></ul>
${RESA('merida')}
<aside class="note"><h3>Payez en pesos</h3><p>Quand un terminal propose de payer en euros, refusez. Le taux de la machine est presque toujours moins bon que celui de votre banque.</p></aside>`,
 so:[['Tourdumondiste, enquête de mars 2026','https://www.tourdumondiste.com/budget-voyage-mexique'],['Combien-coute.net','https://www.combien-coute.net/cout-de-la-vie/mexique/los-cabos/'],['Tourlane','https://www.tourlane.fr/amerique-du-nord/mexique/budget-voyage'],['Où et quand','https://www.ou-et-quand.net/budget/mexique/'],['Por Esto, tarifs des ferries','https://www.poresto.com/quintana-roo/2026/11/26/cuanto-cuesta-viajar-ferry-quintana-roo-son-tarifas-ultramar-xcaret.html'],['Gecko Routes','https://www.geckoroutes.com/fr/mexique/cancun-a-merida/']]},
'se-deplacer-au-mexique':{r:'Sur place',p:'2026-12-29',
 e:['Le bus de première classe pour tout ce qui prend moins de sept heures','L’avion pour changer de côte','Achetez vos billets la veille, plus tôt pendant les vacances mexicaines'],
 t:'Bus, avion, ferry : se déplacer au Mexique',s:'wabi',v:['mexico','playa','puerto'],
 d:'Les temps de trajet réels entre les villes du site, et le bon moyen de transport pour chacun.',
 h:()=>`
<p class="chapo">Le Mexique fait plus de trois fois la France, et c’est sur les distances que l’on se trompe le plus souvent. La méthode est simple : le bus à l’intérieur d’une région, l’avion entre deux régions.</p>
<h2>Les temps de trajet</h2>
<div class="tbl"><table><thead><tr><th>Trajet</th><th>Moyen</th><th>Durée</th></tr></thead><tbody>
<tr><th>Cancún – Playa del Carmen</th><td>Bus</td><td>Environ 1 h 10</td></tr>
<tr><th>Playa del Carmen – Tulum</th><td>Bus ou minibus</td><td>Environ 1 h 10</td></tr>
<tr><th>Cancún – Mérida</th><td>Bus</td><td>Environ 4 h 15</td></tr>
<tr><th>Mérida – Tulum</th><td>Bus</td><td>Environ 4 h 20</td></tr>
<tr><th>Mexico – Oaxaca</th><td>Bus</td><td>Environ 7 h</td></tr>
<tr><th>Oaxaca – Puerto Escondido</th><td>Bus</td><td>Environ 3 h</td></tr>
<tr><th>Mexico – Veracruz</th><td>Bus</td><td>De 5 h à 6 h</td></tr>
<tr><th>Guadalajara – Puerto Vallarta</th><td>Bus ou voiture</td><td>De 2 h 30 à 4 h</td></tr>
<tr><th>Puerto Escondido – Mexico</th><td>Avion</td><td>Environ 1 h 25</td></tr>
<tr><th>Mexico – Mérida</th><td>Avion</td><td>Environ 2 h</td></tr>
<tr><th>Mexico – Monterrey</th><td>Avion</td><td>Environ 1 h 30</td></tr>
</tbody></table></div>
<h2>Le bus</h2>
<p>Les bus de première classe ont des sièges inclinables, la climatisation et des toilettes. ADO couvre le Sud, le golfe et le Yucatán. On achète en ligne ou au guichet, et on choisit sa place. Prenez un pull : la climatisation est forte.</p>
<p>Mexico a plusieurs gares routières. Pour Oaxaca et Veracruz, c’est TAPO, à l’est. Vérifiez toujours le nom de la gare sur le billet.</p>
<h2>Le minibus collectif</h2>
<p>Entre Playa del Carmen et Tulum, des minibus blancs passent toute la journée. On les arrête d’un signe, on paie en espèces en descendant. C’est le plus simple pour les cénotes et Akumal.</p>
<h2>Les ferries</h2>
<ul><li><strong>Isla Mujeres</strong> : 15 à 20 minutes depuis Puerto Juárez, avec un départ environ toutes les demi-heures.</li><li><strong>Cozumel</strong> : 35 à 45 minutes depuis le centre de Playa del Carmen, à peu près toutes les heures.</li></ul>
<h2>L’avion</h2>
<p>Presque tout passe par Mexico. La ville a deux aéroports : MEX, près du centre, et NLU, bien plus loin. Regardez le code avant d’acheter une correspondance.</p>
<h2>La voiture</h2>
<p>Elle est utile à La Paz et autour de Mérida, inutile dans les grandes villes. Nos conseils sont dans <a href="#/article/louer-une-voiture-au-mexique">l’article sur la location</a>.</p>
<aside class="note"><h3>L’heure change en route</h3><p>Cancún, Playa et Tulum ont une heure d’avance sur Mérida et Mexico. Un bus parti de Tulum à 9 h arrive donc « plus tôt » que prévu.</p></aside>`,
 so:[['Busbud','https://www.busbud.com/en/bus-company/ado'],['Rome2Rio','https://www.rome2rio.com/s/M%C3%A9xico-Terminal-TAPO/Oaxaca-Station'],['Gecko Routes','https://www.geckoroutes.com/fr/mexique/mexico-city-a-puerto-escondido/'],['TV Azteca Jalisco','https://www.aztecajalisco.com/local/cuanto-cuesta-viajar-a-puerto-vallarta-por-la-autopista-en-2026/'],['Ferryhopper','https://www.ferryhopper.com/fr/ferries/mexico/isla-mujeres']]},
'sargasses-au-mexique':{r:'Quand partir',p:'2026-12-29',
 e:['La saison va d’avril à septembre environ, avec un pic de mai à août','Playa Norte et la côte ouest de Cozumel sont les plus épargnées','Le Pacifique n’est pas concerné'],
 t:'Sargasses au Mexique : quelles plages choisir ?',s:'cancun',v:['cancun','playa','puerto'],
 d:'Quand les algues arrivent, quelles plages sont protégées et comment ne pas gâcher son séjour.',
 h:()=>`
<p class="chapo">Les sargasses sont des algues brunes qui dérivent dans l’Atlantique et s’échouent sur la côte caraïbe. En pourrissant, elles sentent mauvais et colorent l’eau. Elles ne viennent pas tous les jours, ni sur toutes les plages.</p>
<h2>La saison</h2>
<p>D’avril à septembre environ, avec un maximum entre mai et août. De novembre à mars, les plages sont en général propres. Ce sont aussi les mois les plus secs et les plus chers.</p>
${CAL('cancun')}
<h2>Les plages les plus sûres</h2>
<div class="tbl"><table><thead><tr><th>Lieu</th><th>Risque</th><th>Pourquoi</th></tr></thead><tbody>
<tr><th>Playa Norte, Isla Mujeres</th><td>Faible</td><td>Elle est tournée vers le nord-ouest, à l’abri du courant</td></tr>
<tr><th>Cozumel, côte ouest</th><td>Faible</td><td>L’île fait barrage</td></tr>
<tr><th>Holbox</th><td>Faible</td><td>Au nord, face au golfe</td></tr>
<tr><th>Cancún, nord de la zone hôtelière</th><td>Moyen</td><td>En partie protégé par Isla Mujeres</td></tr>
<tr><th>Playa del Carmen</th><td>Fort</td><td>Côte ouverte vers l’est</td></tr>
<tr><th>Tulum</th><td>Fort</td><td>Souvent la plus touchée</td></tr>
</tbody></table></div>
<h2>Que faire si elles sont là</h2>
<ul><li>Allez nager dans un cénote : l’eau vient du sous-sol, il n’y a jamais d’algues.</li><li>Prenez le ferry pour Isla Mujeres ou Cozumel pour la journée.</li><li>Regardez les relevés du matin avant de choisir votre plage : cela change en une nuit.</li><li>Gardez la plage pour la fin et commencez par <a href="#/ville/merida">Mérida</a> et les ruines.</li></ul>
<h2>Changer de côte</h2>
<p>Si vous partez en juillet et voulez vous baigner tous les jours, regardez le Pacifique ou la mer de Cortés. Il y pleut davantage l’été, mais l’eau est sans algues à <a href="#/ville/puerto">Puerto Escondido</a> comme à <a href="#/ville/vallarta">Puerto Vallarta</a>.</p>
${RESA('puerto')}
<aside class="note"><h3>Avant de payer</h3><p>Méfiez-vous des photos d’hôtel : elles sont prises en hiver. Cherchez les avis publiés pendant le mois où vous partez.</p></aside>`,
 so:[['Journey Mexico','https://journeymexico.com/blog/update-on-sargassum-seaweed-affecting-mexicos-beaches/'],['Bouger Voyager','https://www.bouger-voyager.com/sargasses-riviera-maya-comprendre-phenomene-prevoir-saison-adapter-sejour/'],['Mexico Travel and Leisure','https://www.mexicotravelandleisure.com/blog/sargassum-mexico-2026/'],['Riviera Maya News','https://www.rivieramayanews.mx/record-sargassum-season-blankets-mexicos-caribbean-coast/']]},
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
${RESA('lapaz',1)}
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
['Faut-il un visa ?','Pour un séjour touristique de moins de 180 jours, les voyageurs français n’ont pas besoin de visa. Il faut un passeport valide. La durée exacte est accordée à l’arrivée : vérifiez ce qui est inscrit avant de quitter le comptoir. Avec un enfant, emportez de quoi prouver votre lien de parenté : depuis novembre 2026, les hôtels peuvent le demander.'],
['Y a-t-il des taxes à payer ?','L’État de Cancún, Playa del Carmen et Tulum demande une taxe aux visiteurs étrangers, la Visitax : 293 pesos par personne en 2026, à régler en ligne sur le site officiel. La taxe nationale de séjour est en général déjà comprise dans le billet d’avion.'],
['Est-ce que c’est sûr ?','Cela dépend de la région, et la situation change. Lisez les <a href="https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/mexique/" target="_blank" rel="noopener">conseils aux voyageurs du ministère des Affaires étrangères</a>, qui détaillent les zones déconseillées. Sur place, évitez de rouler de nuit entre les villes.'],
['Comment payer ?','En pesos. Si un terminal ou un distributeur propose de convertir en euros, refusez : le taux est presque toujours moins bon. Gardez des espèces pour les marchés, les minibus et les petits restaurants.'],
['Comment circuler entre les villes ?','L’avion pour les grandes distances, le bus pour le reste. Les compagnies de première classe sont confortables et desservent très bien le Sud et le Yucatán. La voiture devient utile en Basse-Californie et autour de Mérida. Les durées sont dans <a href="#/article/se-deplacer-au-mexique">l’article sur les transports</a>.'],
['Peut-on boire l’eau du robinet ?','Non. Buvez de l’eau en bouteille ou filtrée ; beaucoup de logements mettent une bonbonne à disposition. Dans les restaurants, les glaçons proviennent en général d’eau purifiée.'],
['Comment avoir internet ?','Une eSIM achetée avant le départ évite de chercher une boutique à l’arrivée, si votre téléphone est compatible. Sinon, les cartes prépayées locales se trouvent partout.']
];
