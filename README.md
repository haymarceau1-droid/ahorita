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
| `src/photos.js` | Teinte d'attente, légende, auteur et licence de chaque photo |
| `src/carte.js` | Position des villes sur la carte |
| `src/app.js` | Carte, galerie, navigation et pages |
| `src/style.css` | Styles |
| `photos/` | Photos WebP, en grand (`ville.webp`) et en 760 px (`ville-m.webp`), carte en relief et volcan de l'accueil |

### Remplacer une photo

Déposer `photos/ville.webp` et `photos/ville-m.webp`, puis mettre à jour l'entrée dans `src/photos.js` : teinte (`c`), légende (`l`), dimensions (`w`, `h`), fichier d'origine (`f`), auteur (`a`) et licence (`li`). Le cadrage se règle dans `FOC`, au début de `src/app.js`.
Toutes les photos partagent le même étalonnage (lumière basse, ombres froides, couleurs retenues) : garder ce rendu pour les nouvelles.

## À faire avant l'ouverture au public

- Remplacer les adresses de `LIENS` par les liens affiliés.
- Relire les textes et les périodes conseillées.
- Passer à une vraie page par ville et par article pour le référencement.
- Ajouter les mentions légales et la politique de confidentialité.

## Crédits

Photos : Wikimedia Commons, licences CC BY et CC BY-SA. Auteurs et liens sur la page « Crédits photo » du site, à conserver.
Relief de la carte : Natural Earth, domaine public. Contour du Mexique : Datamaps (MIT). Police : Hanken Grotesk (licence OFL, voir `src/polices/`).
