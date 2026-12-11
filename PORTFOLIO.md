# Point portfolio — SAÉ 105

Jules VERLEYEN · Gr A1 · kit n° 22 « Les Semelles du Lomont × Éditorial sobre »

## Me positionner sur les apprentissages critiques

| Apprentissage critique | Mon niveau | Ma preuve |
|---|---|---|
| AC14.01 · Exploiter de manière autonome un environnement de développement efficace et productif | fait avec aide | Je travaille dans VS Code avec Live Server et je versionne avec git : 19 commits du 09/12 au 11/12 (de `f38f849` « création des pages » à `f9f782c` « changement de mention legal »). J'ai vérifié mes pages avec le validateur W3C (commit `1d15f30` « verfication w3c »). L'IA m'a aidé, c'est déclaré dans `NOTES.md`, section « L'IA ». |
| AC14.02 · Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace | fait avec aide | 7 pages et la 404, 0 erreur au W3C. Balisage sémantique : `cretes-du-lomont.html` ligne 46 (fil d'Ariane dans un `nav`), ligne 67 (`dl` pour les infos de la sortie), `index.html` ligne 66 (`article` pour chaque carte). Pages fluides : `css/style.css` ligne 78 (`--gouttiere` avec `max()`), images avec `srcset` dans `index.html` ligne 57. |
| AC14.03 · Générer des pages Web ou vues à partir de données structurées incluant des interactions simples | fait avec aide | Carrousel de l'accueil : `js/carrousel.js` ligne 19 (`scrollBy`). Visionneuse des photos (ticket #3) : `src/js/visionneuse.js` ligne 23 (délégation avec `data-full-img`) et ligne 26 (`showModal()`), commit `30a0906`. |
| AC14.04 · Mettre en ligne une application Web en utilisant une solution d'hébergement standard | fait seul | Site sur Netlify avec mon propre nom de domaine : https://sae-105.verleyen-jules.fr (`README.md` ligne 15). J'ai ajouté un CNAME `sae-105` vers `jovial-custard-4d9cb2.netlify.app` dans la zone DNS chez Infomaniak, et le HTTPS est actif. Hébergeur indiqué dans `mentions-legales.html` ligne 60, commit `f9f782c`. |

## Ma trace : la visionneuse des photos (ticket #3)

Le moment le plus marquant de ma semaine, c'est le ticket #3 du client : Romain Bobillier voulait voir les photos des fiches en grand, avec précédent, suivant, fermer, et la légende.

Honnêtement, c'était assez compliqué à coder. Je suis reparti de mon TP5 Lightbox (`<dialog>`, `showModal()`, `data-full-img`), mais le TP ne faisait qu'ouvrir une seule image. Ici il fallait :

- garder en mémoire quelle photo est ouverte pour passer à la suivante ou à la précédente, et revenir à la première après la dernière ;
- aller chercher la légende dans la `figure` de la photo, et la cacher quand il n'y en a pas ;
- que tout marche aussi au clavier, et qu'en fermant on revienne au même endroit de la fiche.

J'ai bloqué plusieurs fois. Au premier essai, le focus partait sur « Photo précédente » au lieu de « Fermer » : je l'ai réglé avec `autofocus`. J'ai aussi dû mettre chaque photo dans un `<button>`, sinon on ne pouvait pas l'ouvrir au clavier. Je me suis fait aider par l'IA pour comprendre ces erreurs (c'est noté dans `NOTES.md`).

Le JavaScript est la partie où je me sens le moins à l'aise. Mais j'ai compris comment marchent la délégation d'événement et le `<dialog>`. 

Preuves : `src/js/visionneuse.js`, `NOTES.md` lignes 70 et 71, commit `30a0906`, et l'écran « cretes-du-lomont — photo agrandie » dans la maquette Figma.
