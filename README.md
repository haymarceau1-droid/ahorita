# ahorita

Site **Ahorita Mexique** : guides de voyage au Mexique, ville par ville, avec une carte interactive en relief.

## Mise en ligne

Site statique, sans étape de build : `index.html`, `favicon.svg`, `relief/` et `src/polices/` doivent être en ligne.
Sur Cloudflare Pages : aucune commande de build, dossier de sortie `/`.

## Modifier le site

Travailler dans `src/`, puis lancer `python3 build.py` pour régénérer `index.html`.
`python3 build.py apercu.html` produit en plus un aperçu autonome dans un seul fichier.

| Fichier | Contenu |
| --- | --- |
| `src/data.js` | Liens de réservation (`LIENS`), guides et coordonnées des 12 villes |
| `src/articles.js` | Articles et questions pratiques |
| `src/scenes.js` | Illustrations SVG des villes |
| `src/relief.js` | Rendu 3D du relief (WebGL2) |
| `src/carte.js` | Caméra, épingles et choix de ville |
| `src/app.js` | Navigation, recherche et pages |
| `src/style.css` | Styles |
| `relief/` | Altitudes, couleurs du terrain et image de secours |

## À faire avant l'ouverture au public

- Remplacer les adresses de `LIENS` par les liens affiliés.
- Relire les textes et les périodes conseillées.
- Passer à une vraie page par ville et par article pour le référencement.
- Ajouter les mentions légales et la politique de confidentialité.

## Crédits

Altitudes : jeu de données de pvlib (BSD). Couleurs et ombrage : NASA Blue Marble et Natural Earth, domaine public.
Contour du Mexique : Datamaps (MIT). Police : Host Grotesk (licence OFL, voir `src/polices/`).
