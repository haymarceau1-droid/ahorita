# ahorita

Site **Ahorita Mexique** : guides de voyage au Mexique, ville par ville.

## Mise en ligne

Site statique, sans étape de build sur le serveur. Doivent être en ligne : `index.html`, `404.html`, `articles/`, `villes/`, `voyages/`, `carnet/`, `a-propos/`, `credits/`, `site.css`, `site.js`, `favicon.svg`, `robots.txt`, `llms.txt`, `llms-full.txt`, `license.xml`, `_headers`, `sitemap.xml`, `logos/`, `photos/` et `src/polices/`.
Sur Cloudflare Pages : aucune commande de build, dossier de sortie `/`.

## Modifier le site

Travailler dans `src/`, puis lancer `node build.mjs` : toutes les pages sont régénérées. Ne pas modifier les pages produites à la main.
`node build.mjs apercu.html` produit en plus un aperçu autonome dans un seul fichier.

Une fois le domaine en ligne, le renseigner dans `SITE`, en haut de `build.mjs` : le plan du site (`sitemap.xml`), `robots.txt` et les adresses canoniques seront créés.

### Ajouter un article

Ajouter une entrée dans `src/articles.js`, sur le modèle des autres. Sa page, son sommaire, son temps de lecture et sa place dans la liste sont créés automatiquement. Le premier article du fichier est mis en avant.

| Champ | Contenu |
| --- | --- |
| clé | l'adresse de la page : `articles/ma-cle/` |
| `r` | rubrique : Itinéraires, Où aller, Quand partir ou Sur place |
| `p` | date de publication (AAAA-MM-JJ) |
| `t`, `d` | titre, résumé |
| `e` | l'essentiel, en trois points |
| `s` | photo (une clé de `src/photos.js`) |
| `v` | villes citées |
| `so` | sources, facultatif : `[['nom','adresse']]`, affichées en bas de l'article |
| `h` | texte ; `RESA('ville')` insère le bloc de réservation (`RESA('ville',1)` met la voiture en premier), `FIG('photo')` une photo, `HOT('ville')` les hôtels et `TAB('ville')` les restaurants d'une ville |

### Fichiers

| Fichier | Contenu |
| --- | --- |
| `src/data.js` | Identifiants d'affiliation (`AFF`), liens de réservation (`LIENS`) et guides des 12 villes |
| `src/adresses.js` | Hôtels, restaurants et lieux à montrer sur la carte, ville par ville |
| `src/questions.js` | Questions fréquentes de chaque ville |
| `src/voyages.js` | Itinéraires : étapes, nuits, trajets, conseils |
| `src/articles.js` | Articles et questions pratiques |
| `src/pages.js` | Gabarits des pages, couleurs des régions et rubriques (`COUL`) |
| `src/photos.js` | Teinte d'attente, légende, auteur et licence de chaque photo |
| `src/carte.js` | Position des villes sur la carte |
| `src/app.js` | Carte, filtres, animations et navigation |
| `src/fiesta.js` | Clins d'œil : drapeaux, visiteurs du pied de page, mots secrets de la recherche (« taco », « fiesta », « viva mexico », « mezcal ») |
| `src/style.css` | Styles |
| `logos/` | Logos des partenaires : `booking.svg`, `getyourguide.svg`. Déposer `discovercars.svg` suffit pour l'afficher |
| `photos/` | Photos WebP, en grand (`photo.webp`) et en 760 px (`photo-m.webp`), carte en relief, et pour l'ouverture `silla` (Cerro de la Silla détouré) et `nuages` |

### Remplacer une photo

Déposer `photos/nom.webp` et `photos/nom-m.webp`, puis mettre à jour l'entrée dans `src/photos.js` : teinte (`c`), légende (`l`), dimensions (`w`, `h`), fichier d'origine (`f`), auteur (`a`) et licence (`li`). Le cadrage se règle dans `FOC`, au début de `src/pages.js`.
Toutes les photos partagent le même étalonnage (lumière basse, ombres froides, couleurs retenues) : garder ce rendu pour les nouvelles.

## Référencement et robots

`build.mjs` fabrique tout à partir des textes : titres, descriptions, données structurées, `robots.txt`, `llms.txt`, `llms-full.txt`, `license.xml`, `_headers` et `sitemap.xml`. Ne pas les modifier à la main.
Les conditions de réutilisation (citer la source, garder les liens affiliés tels quels) sont dans `LICENCE` (`build.mjs`) et sur la page « Réutiliser ce site » (`pCond`, `src/pages.js`) : garder les deux d'accord.
Quand un article est mis à jour, ajouter `m:'AAAA-MM-JJ'` à côté de `p` : la date passe dans les données structurées et le plan du site.
Les images de partage sont dans `photos/partage/` (1200 × 630, JPG), une par photo.

## Ajouter un voyage

Copier une entrée de `src/voyages.js` : la carte, les dates conseillées, le budget et la page sont calculés à partir des étapes. La fabrication s'arrête si le total des nuits ne correspond pas à la durée.

## Le carnet

Les adresses gardées sont enregistrées dans le navigateur (`localStorage`). L'identifiant vient du nom du lieu : renommer un lieu dans `src/data.js` ou `src/adresses.js` le retire des carnets existants.

## À faire avant l'ouverture au public

- Remplir `AFF` en haut de `src/data.js` avec tes identifiants Booking.com, GetYourGuide et Discover Cars : tous les liens du site suivent.
- Vérifier que chaque adresse de `src/adresses.js` est toujours ouverte.
- Une fois accepté dans chaque programme, remplacer les fichiers de `logos/` par ceux du kit officiel. Discover Cars exige un accord écrit pour son logo.
- Relire les textes et les périodes conseillées.
- **Renseigner `SITE` dans `build.mjs`** (le domaine, sans `/` à la fin), puis relancer `node build.mjs`. Sans lui, il n'y a ni `sitemap.xml`, ni adresse canonique, ni image de partage.
- Chez Cloudflare, dans les réglages de trafic des robots IA : laisser passer Search, Agent et Training, et ne pas activer le `robots.txt` géré par Cloudflare, qui contredirait le nôtre.
- Déclarer le site dans Google Search Console et Bing Webmaster Tools, et y envoyer `sitemap.xml`.
- Ajouter les mentions légales et la politique de confidentialité.

## Crédits

Photos : Wikimedia Commons, licences CC BY et CC BY-SA. Auteurs et liens sur la page « Crédits photo » du site, à conserver.
Relief de la carte : Natural Earth, domaine public. Contour du Mexique : Datamaps (MIT). Police : Hanken Grotesk (licence OFL, voir `src/polices/`).

## Liens internes

- `src/liens.js` relie les textes entre eux : la première fois qu'une page parle d'un sujet traité ailleurs, le mot devient un lien. Un sujet n'est lié qu'une fois par page. Pour en ajouter un : une ligne dans `SUJETS`.
- « Où aller ensuite » reprend les trajets des voyages (`src/voyages.js`), avec leur durée.
- `villes/` regroupe les villes, les voyages et les articles par région. Les textes des régions sont dans `REGIONS`.
- Un nouvel article ou un nouveau voyage apparaît tout seul dans ces listes, selon ses villes.

## Avec une IA

- La fenêtre (`src/ia.js`) s'ouvre une fois, à la première visite, après la réponse sur les cookies. « Avec une IA », dans le pied de page, la rouvre.
- Le message est écrit dans `messageIA()`. Claude et ChatGPT le reçoivent par l'adresse ; Gemini ne le permet pas, il faut le coller. Il est copié dans tous les cas.

## Fiches des plats

- `src/fiche.js` ouvre la fiche d'un plat. Son adresse est `cuisine/#plat-<nom>`, à partager telle quelle.
- Photo d'un plat : déposer `photos/plat-<nom>.webp` (1200 px de large) et `photos/plat-<nom>-m.webp` (760 px), puis la décrire dans `src/photos.js` avec auteur et licence. Sans photo, la fiche prend la couleur de la région.
- Les vignettes de la liste apparaissent dès que plus de la moitié des plats ont une photo.

## Partager et lire avec une IA

- `OUTILS()` dans `src/pages.js` affiche la barre. Le message envoyé à l'assistant est dans `messagePage()`, dans `src/ia.js`.

## Pied de page

- `src/pied.js` allume la carte selon le mois, d'après les notes de saison de `src/data.js`. Le mois en cours est choisi à l'ouverture.

## Motif de fond

- Les grecques sont dans `src/style.css`, sous « Fond ». `stroke-opacity` règle leur force.

## Cookies

- La pyramide (`src/cookies.js`) demande l'accord du visiteur. Le choix est gardé six mois ; « Cookies », dans le pied de page, la rouvre.
- Aucun outil de mesure n'est installé. Pour en ajouter un : son adresse dans `MESURE`, `VERSION` + 1, et son nom dans « Vos données » (page À propos). Il ne se charge qu'après « Accepter ».

## Sécurité

- Les avis sont dans `src/securite.js` : un bloc par État, avec le niveau et la précision de chaque pays. Ils changent souvent : à relire au moins une fois par mois.
- Après relecture, changer `RELEVE` et les dates de `SOURCES`. Au bout de 60 jours sans mise à jour, la page prévient d'elle-même les visiteurs.
- `SECUV` donne la phrase affichée dans chaque guide de ville. Un niveau 3 ou plus ajoute un avertissement en haut du guide et des voyages concernés.

## Cuisine

- Les plats sont dans `src/plats.js` : nom, description, villes, étiquettes. Un plat ajouté apparaît sur la page Cuisine, dans le guide de ses villes et dans la recherche.

## Méga menu

- Le contenu est dans `MEGA` (`src/pages2.js`), le comportement dans `src/mega.js`. Il n'existe que sur les écrans de 1000 px et plus.
