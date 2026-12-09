# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

- 09/12 : j'ai changé la variable `Couleurs/bordure` de la charte de `#d6d0c4` à `#8a8478`, dans Figma et dans le CSS (`--couleur-bordure`). L'ancienne bordure n'avait que 1,4:1 de contraste sur le fond ; la nouvelle a 3,44:1 sur le fond et 3,04:1 sur le fond beige. J'ai gardé le même gris chaud, juste plus foncé, et je n'ai pas ajouté de couleur.

## Le HTML

- J'ai écrit les 7 pages et la 404 avec le même `<head>` (langue `fr`, titre et description propres à chaque page, favicon, lien vers `style.css`) et le même en-tête et pied de page.
- J'ai suivi le TP2 : un seul `h1` par page, des titres dans l'ordre, des `section` avec un titre, `article` pour chaque sortie, `figure` + `figcaption` pour les photos et la citation, `dl` pour les infos pratiques d'une fiche, `address` pour les coordonnées, `time` avec `datetime` pour les dates.
- Fil d'Ariane dans un `nav` avec `aria-current="page"` sur la page en cours. Le menu est un `popover` (TP3), lui aussi avec `aria-current`.
- Formulaires : chaque champ a son `label`, l'aide du courriel est reliée par `aria-describedby`, la recherche de la 404 a `role="search"`.
- Difficulté : le validateur W3C a refusé un `required` sur le menu déroulant « Objet » du contact (sa première option ne peut pas être vide). Je l'ai retiré. Les 8 pages passent maintenant sans erreur.
- Il reste des avertissements « role list unnecessary » : je garde `role="list"` exprès, car Safari ne lit plus une liste comme une liste quand on enlève les puces en CSS.

## Le CSS

- Le fichier est rangé en 4 parties : variables, bases, blocs, utilitaires. Toutes les valeurs viennent des variables de la charte Figma (`--couleur-*`, `--espace-*`, `--typo-*`), sans valeur en dur, sans `!important` et sans sélecteur d'id.
- Les noms de classes suivent BEM (`carte`, `carte__image`, `bouton--contour`).
- J'ai réutilisé les mêmes blocs sur plusieurs pages : la carte de l'accueil sert sur la liste des sorties et sur les fiches. La deuxième fiche (crêtes du Lomont) n'a demandé aucune ligne de CSS en plus, seulement les classes dans le HTML.
- Quand une classe a servi ailleurs que prévu, je l'ai renommée : `fiche__section` est devenue `bloc`, parce qu'elle sert aussi sur le club et les mentions légales.
- Menu : fondu à l'ouverture avec `@starting-style` et `allow-discrete`, `display: flex` seulement dans `:popover-open` (piège du TP5), hamburger qui se transforme en croix, page bloquée derrière le menu ouvert.
- Les animations de mouvement passent à 0 s avec `prefers-reduced-motion`.
- Difficulté : à 200 % de zoom, certains boutons débordaient de l'écran à cause de `white-space: nowrap`. Je ne l'applique plus qu'à partir de 22,5em de large.

## Le défi de ma charte

Typographie fine : lettrine, titres équilibrés, césure.

- Lettrine : `.chapo::first-letter` avec `initial-letter: 2`, en rouge accent et en Newsreader extra-gras. Elle est sur le chapô de 7 pages (la 404 n'a pas de chapô).
- Titres équilibrés : `text-wrap: balance` sur `h1`, `h2` et `h3`, pour éviter un mot seul sur la dernière ligne.
- Césure : `hyphens: auto` sur le texte (il faut `lang="fr"` sur la page pour que le navigateur coupe en français). Sur les titres et la citation du club, je l'enlève (`hyphens: manual`), parce qu'un mot coupé dans un grand titre se lit mal.
- Limite : `initial-letter` ne marche pas dans Firefox, et Safari demande `-webkit-initial-letter`. Dans ces navigateurs, la lettrine reste rouge et grasse mais n'est pas agrandie.

## L’accessibilité

- Contraste des bordures : la bordure des cartes et le trait sous l'en-tête passent de 1,4:1 à plus de 3:1 (minimum demandé pour les bordures).

## Le poids des pages

- Toutes les photos sont en WebP, à 2 fois leur taille d'affichage (640 px de large pour les grandes, 304 × 304 pour la galerie recadrée). La plus lourde fait 77 Ko, toutes sont sous 150 Ko.
- Chaque image a `width` et `height` (pas de saut de mise en page) et `loading="lazy"`, sauf la première de la page.
- Les polices sont en local, en woff2, et seulement les 4 graisses utilisées (77 Ko). Les deux de l'accueil sont préchargées.
- Poids mesuré (HTML + CSS + polices + images) : accueil 301 Ko, sorties 373 Ko, fiches 233 et 243 Ko, club, contact, mentions et 404 environ 105 Ko.
- Difficulté : une photo de la galerie faisait encore 159 Ko même compressée. Je l'ai recadrée en carré 304 × 304 comme dans la maquette, et elle est passée sous 30 Ko.

## Le JavaScript



## L’IA
|date| | ce que j'ai demandé | ce qu'il a donnée | ce que j'ai corriger |
| 09/12 | j'ai fait la premiere page index.hmtl pour eviter de perdre tu temps je lui est demandé de faire les autres avec le lien css | 
| 09/12| je lui est demande de me trouve les lien de mes typo et qu'il les mettent en wo2ff dans le vscode | il a donné les typo et appliquer les typo |
| 09/12 | je lui est donner un outil de convertion de jpeg a webp et j'ai demander de les telecharger et je l'ai est mise moi meme dans vs | les images en webp
| 09/12 | foncer la bordure à 3:1 et la mettre à jour dans Figma | la couleur `#8a8478` calculée pour passer 3:1 sur les deux fonds, la variable mise à jour dans le CSS et dans Figma | |
| 09/12 | J’ai demandé à l’IA comment bien nommer mes classes dans mon fichier HTML pour les utiliser dans mon fichier CSS.
| 09/12 | ma aider pour les commande du fil d'ariane il a aussi verifier si j'avais bien mis les images dans les bonnes tailles
| 09/12 | je lui est demander de trouve sur pexel une videéo en rapport avec mon theme 