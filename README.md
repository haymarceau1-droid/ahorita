# ahorita

Site **Ahorita Mexique** : guides de voyage au Mexique, ville par ville, avec une carte interactive en relief.

## Mise en ligne

Site statique. `index.html` et `favicon.svg` suffisent, sans étape de build.
Sur Cloudflare Pages : aucune commande de build, dossier de sortie `/`.

## Modifier le site

Travailler dans `src/`, puis lancer `python3 build.py` pour régénérer `index.html`.

| Fichier | Contenu |
| --- | --- |
| `src/data.js` | Liens de réservation (`LIENS`) et guides des 12 villes |
| `src/articles.js` | Articles et questions pratiques |
| `src/scenes.js` | Illustrations SVG des villes |
| `src/map.js` | Carte en relief |
| `src/app.js` | Navigation et pages |
| `src/style.css` | Styles |

## À faire avant l'ouverture au public

- Remplacer les adresses de `LIENS` par les liens affiliés.
- Relire les textes et les périodes conseillées.
- Passer à une vraie page par ville et par article pour le référencement.
- Ajouter les mentions légales et la politique de confidentialité.

## Crédits

Contours des États : Datamaps (MIT). Polices : Anybody et Atkinson Hyperlegible Next (licence OFL, voir `src/polices/`).
