# Jumeau numérique de l’infusion sous vide

Simulateur pédagogique de la fabrication d’une plaque composite par infusion de résine sous vide. On prépare le moule, on drape les plis, on pose les consommables, on tire le vide, on infuse puis on cuit, pas à pas dans une vue 3D. Le jumeau calcule en temps réel l’écoulement (Darcy), la compaction, la thermique et la réticulation, puis dresse un bilan qualité et un rapport de fabrication en PDF.

## Utilisation

Ouvrir `index.html` dans un navigateur récent (Chrome, Edge, Firefox, Safari), sur ordinateur, tablette ou téléphone. Le fichier est autonome : three.js et les polices y sont intégrés, il fonctionne hors ligne et sans installation.

## Contenu du dépôt

| Chemin | Rôle |
| --- | --- |
| `index.html` | Application complète, autonome, à ouvrir directement |
| `src/index.html` | Source à modifier (charge three.js r147 depuis le CDN jsDelivr) |
| `outils/bundle.py` | Produit `index.html` à partir de la source en y intégrant three.js et les polices |
| `outils/extraire-script.py` | Extrait un bloc `<script>` (le moteur de calcul pour les tests Node) |
| `tests/` | Tests du moteur sous Node et tests d’interface Playwright |

## Construire l’application autonome

```sh
mkdir pkgs && cd pkgs
npm pack three@0.147.0 @fontsource/barlow@5.3.1 @fontsource/barlow-condensed@5.3.1 @fontsource/ibm-plex-mono@5.3.2
for f in *.tgz; do mkdir -p "x_${f%.tgz}" && tar xzf "$f" -C "x_${f%.tgz}"; done
cd ..
PKGS=pkgs python3 outils/bundle.py src/index.html index.html
```

## Tests

Moteur de calcul (Node) :

```sh
python3 outils/extraire-script.py index.html 3 tests/engine.js
node tests/eng1.js      # parcours complet avec les réglages par défaut
node tests/sweep.js     # balayage de configurations
node tests/mass.js      # bilan de masse de la résine
```

Interface (Playwright, `npm i playwright`) : `node tests/ux.js`, `tests/ux2.js`, `tests/mob.js` ou `tests/e2e.js`. La page testée est `index.html` par défaut (variable `LIVE` pour une autre), et `CHROME` peut désigner l’exécutable du navigateur.

## Auteur et licence

François MAHÉ, Arts et Métiers Institute of Technology, LAMPA (Angers).

Application sous licence [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.fr). Composants intégrés : three.js r147 (licence MIT), polices Barlow, Barlow Condensed et IBM Plex Mono (SIL Open Font License 1.1).

Les résultats proviennent d’un modèle pédagogique : ils illustrent les tendances du procédé et ne remplacent pas des essais.
