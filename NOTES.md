# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

- 09/12 : j'ai changé la variable `Couleurs/bordure` de la charte de `#d6d0c4` à `#8a8478`, dans Figma et dans le CSS (`--couleur-bordure`). L'ancienne bordure n'avait que 1,4:1 de contraste sur le fond ; la nouvelle a 3,44:1 sur le fond et 3,04:1 sur le fond beige. J'ai gardé le même gris chaud, juste plus foncé, et je n'ai pas ajouté de couleur.
- 10/12 : sur l'accueil, les trois cartes des prochaines sorties étaient empilées. Je les ai rangées dans un cadre « carrousel » horizontal qui défile (débordement horizontal dans le prototype), avec des cartes de 265 px pour qu'on voie le début de la suivante, comme sur le site.
- 10/12 : j'en ai ensuite fait un vrai carrousel de prototype : un composant « Carrousel des sorties » à 3 positions, où les flèches font glisser la rangée d'une carte (Smart Animate). Le flux « Accueil — carrousel » permet de le tester.
- 10/12 : l'adresse du brief (12 rue des Forges, 25150 Pont-de-Roide-Vermondans) n'existe pas : la seule rue des Forges de ce code postal est à Bourguignon, et Google y plaçait le repère. Je garde l'adresse du brief dans le texte, mais le plan est centré sur Pont-de-Roide sans repère, pour ne pas montrer un faux emplacement.

- 10/12 : demande du client (ticket #2) : expliquer les trois niveaux sur la page des sorties. J'ai d'abord fait un composant « Carte niveau » dans Figma (étiquette du niveau, distance, dénivelé et durée côte à côte, puis le public), placé dans un bloc « Nos niveaux » entre le chapô et les filtres. Les chiffres sont sur une ligne pour être lus d'un coup d'œil, comme le demande le client. J'ai mis des espaces insécables entre les nombres et les unités pour qu'un « m » ne se retrouve pas seul sur une ligne.

- 10/12 : dans la maquette, l'écran sorties n'avait que 3 cartes alors que la page en a 6 (CONTENU.md). J'ai ajouté les 3 dernières (belvédère de la Roche, balade nocturne, gorges du Doubs) avec leurs photos.
- 11/12 : ticket #3, écran « cretes-du-lomont — photo agrandie » (état ouvert de la visionneuse) fait avec les composants existants (boutons du carrousel, Bouton, couleurs et espacements en variables), relié en prototype à la photo de la fiche.

## Le HTML

- J'ai écrit les 7 pages et la 404 avec le même `<head>` (langue `fr`, titre et description propres à chaque page, favicon, lien vers `style.css`) et le même en-tête et pied de page.
- J'ai suivi le TP2 : un seul `h1` par page, des titres dans l'ordre, des `section` avec un titre, `article` pour chaque sortie, `figure` + `figcaption` pour les photos et la citation, `dl` pour les infos pratiques d'une fiche, `address` pour les coordonnées, `time` avec `datetime` pour les dates.
- Fil d'Ariane dans un `nav` avec `aria-current="page"` sur la page en cours. Le menu est un `popover` (TP3), lui aussi avec `aria-current`.
- Formulaires : chaque champ a son `label`, l'aide du courriel est reliée par `aria-describedby`, la recherche de la 404 a `role="search"`.
- Difficulté : le validateur W3C a refusé un `required` sur le menu déroulant « Objet » du contact (sa première option ne peut pas être vide). Je l'ai retiré. Les 8 pages passent maintenant sans erreur.
- Nos niveaux (ticket #2) : une `section` avec un `h2`, une liste `ul` de trois niveaux, et pour chacun un `h3` (le nom du niveau) et un `dl` (distance, dénivelé, durée, public). Le `dl` est la bonne balise pour des paires « terme : valeur ». Je réutilise les classes `etiquette`, `infos__ligne` et `infos__terme` des fiches ; les colonnes passent sur une seule à 200 % de zoom (`grid` avec `auto-fit`).
- Il reste des avertissements « role list unnecessary » : je garde `role="list"` exprès, car Safari ne lit plus une liste comme une liste quand on enlève les puces en CSS.

## Le CSS

- Le fichier est rangé en 4 parties : variables, bases, blocs, utilitaires. Toutes les valeurs viennent des variables de la charte Figma (`--couleur-*`, `--espace-*`, `--typo-*`), sans valeur en dur, sans `!important` et sans sélecteur d'id.
- Les noms de classes suivent BEM (`carte`, `carte__image`, `bouton--contour`).
- J'ai réutilisé les mêmes blocs sur plusieurs pages : la carte de l'accueil sert sur la liste des sorties et sur les fiches. La deuxième fiche (crêtes du Lomont) n'a demandé aucune ligne de CSS en plus, seulement les classes dans le HTML.
- Quand une classe a servi ailleurs que prévu, je l'ai renommée : `fiche__section` est devenue `bloc`, parce qu'elle sert aussi sur le club et les mentions légales.
- Menu : fondu à l'ouverture avec `@starting-style` et `allow-discrete`, `display: flex` seulement dans `:popover-open` (piège du TP5), hamburger qui se transforme en croix, page bloquée derrière le menu ouvert.
- Les animations de mouvement passent à 0 s avec `prefers-reduced-motion`.
- Difficulté : à 200 % de zoom, certains boutons débordaient de l'écran à cause de `white-space: nowrap`. Je ne l'applique plus qu'à partir de 22,5em de large.
- Grand écran : je garde la même page que sur mobile, sans media query pour l'ordinateur. Le contenu prend toute la largeur avec une marge de 24 px de chaque côté.

## Le défi de ma charte

Typographie fine : lettrine, titres équilibrés, césure.

- Lettrine : `.chapo::first-letter` avec `initial-letter: 2`, en rouge accent et en Newsreader extra-gras. Elle est sur le chapô de 7 pages (la 404 n'a pas de chapô).
- Titres équilibrés : `text-wrap: balance` sur `h1`, `h2` et `h3`, pour éviter un mot seul sur la dernière ligne.
- Césure : `hyphens: auto` sur le texte (il faut `lang="fr"` sur la page pour que le navigateur coupe en français). Sur les titres et la citation du club, je l'enlève (`hyphens: manual`), parce qu'un mot coupé dans un grand titre se lit mal.
- Limite : `initial-letter` ne marche pas dans Firefox, et Safari demande `-webkit-initial-letter`. Dans ces navigateurs, la lettrine reste rouge et grasse mais n'est pas agrandie.

## L’accessibilité

- Contraste des bordures : la bordure des cartes et le trait sous l'en-tête passent de 1,4:1 à plus de 3:1 (minimum demandé pour les bordures).
- 11/12 : les liens du pied de page ne faisaient que 21 px de haut, sous les 44 px demandés pour les cibles tactiles. Je leur ai donné la hauteur de `--cible` (48 px) et j'ai enlevé l'écart entre eux, sur le site et dans le composant « Pied de page » de Figma.

## Le poids des pages

- Toutes les photos sont en WebP, à 2 fois leur taille d'affichage (640 px de large pour les grandes, 304 × 304 pour la galerie recadrée). La plus lourde fait 77 Ko, toutes sont sous 150 Ko.
- Chaque image a `width` et `height` (pas de saut de mise en page) et `loading="lazy"`, sauf la première de la page.
- Les polices sont en local, en woff2, et seulement les 4 graisses utilisées (77 Ko). Les deux de l'accueil sont préchargées.
- Poids mesuré (HTML + CSS + polices + images) : accueil 301 Ko, sorties 373 Ko, fiches 233 et 243 Ko, club, contact, mentions et 404 environ 105 Ko.
- Images sur grand écran : comme la page garde toute la largeur sur ordinateur, les photos de 640 px devenaient floues. J'ai réexporté les originaux du kit en 1280 px (`-1280.webp`) et les photos de galerie en 640 px (`-640.webp`), et ajouté `srcset` et `sizes` : le téléphone charge toujours la petite version, l'ordinateur la grande. Chaque fichier reste sous 150 Ko. Difficulté : la photo des étangs est très détaillée et pesait encore 196 Ko en 1280 px, je l'ai donc faite en 1024 px (138 Ko).
- Vidéo du club : la vidéo Pexels faisait 160 Mo en 4K. Je l'ai convertie en 480 × 272 (elle est affichée sur 312 px) : elle pèse 2,2 Mo pour 34 s, sans son, avec `preload="metadata"` pour ne pas la charger avant le clic. Une première version en 640 × 360 pesait 15 Mo pour une image identique à l'écran.
- Difficulté : une photo de la galerie faisait encore 159 Ko même compressée. Je l'ai recadrée en carré 304 × 304 comme dans la maquette, et elle est passée sous 30 Ko.

## Le JavaScript

- Un seul script, `js/carrousel.js`, pour le carrousel des prochaines sorties de l'accueil. Je suis reparti de mon TP3 de R112 : les cartes défilent en CSS (`overflow-x: auto` et `scroll-snap-type: x mandatory`), et les deux boutons appellent `scrollBy()`.
- Dans le TP, j'avais écrit le pas en dur (`260`). Ici, le script mesure la largeur d'une carte (`clientWidth`) et ajoute l'écart lu dans le CSS : le pas reste juste quelle que soit la taille de l'écran ou le zoom.
- Sans JavaScript, le carrousel marche quand même au doigt ou à la molette. Les boutons ont donc `hidden` dans le HTML, et c'est le script qui les affiche : on ne montre pas des boutons qui ne feraient rien.
- Accessibilité : la liste a `tabindex="0"` et le nom de son titre, pour qu'on puisse la faire défiler au clavier avec les flèches. Les boutons ont un `aria-label` et `aria-controls`. Avec `prefers-reduced-motion`, le défilement n'est plus animé.
- Le script est chargé avec `defer`, seulement sur l'accueil.
- Difficulté : mon premier test disait que le bouton « précédent » ne marchait pas. En fait, je lisais la position avant la fin du défilement doux ; en attendant la fin de l'animation, les deux boutons fonctionnent.
- Ticket #3, visionneuse des photos (`src/js/visionneuse.js`, sur les deux fiches) : j'ai repris le TP5 Lightbox (`<dialog>`, `showModal()`, délégation d'événement avec `data-full-img`) et j'ai ajouté les boutons précédent, suivant et fermer, plus la légende quand la photo en a une. Chaque photo est dans un `<button>` pour s'ouvrir aussi au clavier. Le `<dialog>` gère seul la touche Échap et redonne le focus à la photo à la fermeture, donc on revient au même endroit de la fiche. La grande image a `loading="lazy"` pour n'être chargée qu'à l'ouverture.
- Difficulté : au premier essai le focus allait sur « Photo précédente » ; j'ai mis `autofocus` sur « Fermer ».

## L’IA
|date| | ce que j'ai demandé | ce qu'il a donnée | ce que j'ai corriger |
| 09/12 | j'ai fait la premiere page index.hmtl pour eviter de perdre tu temps je lui est demandé de faire les autres avec le lien css | 
| 09/12| je lui est demande de me trouve les lien de mes typo et qu'il les mettent en wo2ff dans le vscode | il a donné les typo et appliquer les typo |
| 09/12 | je lui est donner un outil de convertion de jpeg a webp et j'ai demander de les telecharger et je l'ai est mise moi meme dans vs | les images en webp
| 09/12 | foncer la bordure à 3:1 et la mettre à jour dans Figma | la couleur `#8a8478` calculée pour passer 3:1 sur les deux fonds, la variable mise à jour dans le CSS et dans Figma | |
| 09/12 | J’ai demandé à l’IA comment bien nommer mes classes dans mon fichier HTML pour les utiliser dans mon fichier CSS.
| 09/12 | ma aider pour les commande du fil d'ariane il a aussi verifier si j'avais bien mis les images dans les bonnes tailles
| 09/12 | je lui est demander de trouve sur pexel une videéo en rapport avec mon theme 
| 10/12 | j'ai repris le js du carrousel du tp je lui est demander de l'appliquer pour ma page il ma donné le code j'ai verifié derriere lui 
| 10/12 | Pour la demande client il ma donner le code que j'ai verifier par la suite et corriger car il avait halluciner sur les 3 niveaux de difficulté 
| 10/12 | je lui est demander de re exporter les images car elle etait de mauvaise qualités 
