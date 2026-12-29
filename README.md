# ahorita

Site **Ahorita Mexique** : guides de voyage au Mexique, ville par ville.

## Mise en ligne

Site statique, sans étape de build : `index.html`, `favicon.svg`, `photos/` et `src/polices/` doivent être en ligne.
Sur Cloudflare Pages : aucune commande de build, dossier de sortie `/`.

## Modifier le site

Travailler dans `src/`, puis lancer `python3 build.py` pour régénérer `index.html`.
`python3 build.py apercu.html` produit en plus un aperçu autonome dans un seul fichier.

| Fichier | Contenu |
| --- | --- |
| `src/data.js` | Liens de réservation (`LIENS`) et guides des 12 villes |
| `src/articles.js` | Articles et questions pratiques |
| `src/photos.js` | Couleur, légende, auteur et licence de chaque photo |
| `src/carte.js` | Contours des États et position des villes |
| `src/app.js` | Carte, galerie, navigation et pages |
| `src/style.css` | Styles |
| `photos/` | Photos, en grand (`ville.jpg`) et en 860 px (`ville-m.jpg`) |

### Remplacer une photo

Déposer `photos/ville.jpg` et `photos/ville-m.jpg`, puis mettre à jour l'entrée dans `src/photos.js` : couleur (`c`), couleur du texte (`t`), légende (`l`), dimensions (`w`, `h`), auteur et licence.

## À faire avant l'ouverture au public

- Remplacer les adresses de `LIENS` par les liens affiliés.
- Relire les textes et les périodes conseillées.
- Passer à une vraie page par ville et par article pour le référencement.
- Ajouter les mentions légales et la politique de confidentialité.

## Crédits

Photos : Wikimedia Commons, licences CC BY et CC BY-SA. Auteurs et liens sur la page « Crédits photo » du site, à conserver.
Contour du Mexique : Datamaps (MIT). Polices : Archivo et Source Serif 4 (licence OFL, voir `src/polices/`).
