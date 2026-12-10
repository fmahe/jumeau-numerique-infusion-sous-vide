# Jumeau numérique de l’infusion sous vide

**Un simulateur pédagogique pour comprendre, pas à pas, la fabrication d’une pièce composite par infusion de résine sous vide.**

### [▶ Lancer l’application](https://fmahe.github.io/jumeau-numerique-infusion-sous-vide/)

Rien à installer : l’application s’ouvre dans le navigateur, sur ordinateur, tablette ou téléphone. Elle fonctionne aussi hors ligne : téléchargez le fichier [`index.html`](index.html) et ouvrez-le.

![Infusion en cours : le front de résine avance dans la grille drainante](docs/img/05-infusion.jpg)

---

## Pourquoi ce jumeau numérique ?

En atelier, l’infusion se joue sous une bâche, en quelques minutes, et la plupart des phénomènes restent invisibles : le champ de pression, le front de résine dans l’épaisseur, la chaleur dégagée par la réaction. Une erreur (évent fermé trop tôt, fuite, mauvais dosage) ne se découvre souvent qu’au démoulage.

Le jumeau numérique permet de :

- **refaire le procédé autant de fois que nécessaire**, sans consommer de résine ni de renfort ;
- **voir ce qu’on ne voit pas** : pression, remplissage, température, avancement de la réaction, taux de fibres, porosité ;
- **provoquer volontairement des erreurs** et observer leurs conséquences sur la pièce ;
- **relier les gestes d’atelier aux lois physiques** (Darcy, compaction, cinétique de réticulation, thermique).

Il s’adresse aux étudiants et enseignants des formations en matériaux composites, mécanique et procédés, et à toute personne qui découvre l’infusion.

## Le procédé en une image

![Coupe d’un montage d’infusion sous vide](docs/img/schema-infusion.svg)

La pompe crée le vide sous la bâche. La pression atmosphérique pousse alors la résine du pot vers la spirale d’injection. La résine se répand vite dans la grille drainante, très perméable, puis descend lentement dans l’épaisseur du renfort. Le tissu d’arrachage et le film microperforé séparent la pièce des consommables, retirés après cuisson.

## Le parcours en 8 étapes

L’application suit la chronologie de l’atelier. Chaque étape explique **ce que vous voyez** et **pourquoi** on le fait.

| | |
|---|---|
| ![Étape 1, préparer le moule](docs/img/01-moule.jpg) **1. Moule** : nettoyage et agent démoulant. | ![Étape 2, draper les plis](docs/img/02-drapage.jpg) **2. Drapage** : choix du renfort et de la séquence d’empilement. |
| ![Étape 3, poser les consommables](docs/img/03-consommables.jpg) **3. Consommables** : tissu d’arrachage, film microperforé, grille drainante, spirales. | ![Étape 4, tirer le vide](docs/img/04-vide.jpg) **4. Vide** : mastic, bâche, connecteurs, mise sous vide. |
| **5. Dosage** : pesée et mélange de la résine et du durcisseur. | **6. Infusion** : ouverture du robinet, suivi du front, fermeture de l’entrée. |
| **7. Cuisson** : cycle de température, exotherme, réticulation. | ![Étape 8, démouler et analyser](docs/img/07-demoulage.jpg) **8. Démoulage** : bilan qualité de la pièce. |

## Voir l’invisible

Le menu des champs, en bas à gauche de la vue 3D, colore la pièce selon la grandeur choisie : pression, isochrones de remplissage, température, exotherme, conversion α, taux de fibres, porosité, épaisseur, viscosité, saturation des mèches, dommage thermique.

![Champ de pression pendant l’infusion](docs/img/06-pression.jpg)

*Pendant l’infusion, la pression chute de l’entrée (pression atmosphérique) vers l’évent (vide). C’est ce gradient qui fait avancer la résine.*

L’onglet **Mesures** trace les courbes du procédé aux capteurs. L’onglet **Modèles** détaille, fiche par fiche, les équations utilisées et leurs limites.

## Bilan qualité et rapport de fabrication

Au démoulage, le jumeau classe la pièce (conforme, à réserves, à rebuter) et explique chaque défaut détecté : zones sèches, porosité, épaisseur irrégulière, cuisson incomplète, exotherme… Un **rapport de fabrication en PDF** reprend les réglages, les indicateurs, les courbes et la carte des défauts.

![Aperçu du rapport de fabrication](docs/img/08-rapport.jpg)

## Idées d’activités en cours

- **Pièce de référence** : suivre le parcours avec les réglages par défaut, puis commenter le rapport.
- **Erreurs volontaires** : fermer l’évent trop tôt, supprimer la grille drainante, sous-doser le durcisseur, cuire trop chaud une pièce épaisse… puis comparer les bilans.
- **Comparer des scénarios** : mémoriser un résultat, changer un seul paramètre, refaire la pièce ; les deux colonnes se comparent au démoulage.
- **Lier modèle et mesure** : relever le temps de remplissage et le comparer à l’estimation analytique de Darcy.
- **Quiz et défis** intégrés pour vérifier la compréhension.

L’application est aussi utilisable sur téléphone, pour un travail en autonomie :

<img src="docs/img/09-telephone.jpg" alt="L’application sur téléphone" width="260">

## Ce que le jumeau modélise

- Écoulement de Darcy dans un modèle 2,5D à deux couches (grille drainante et renfort), avec front explicite.
- Perméabilité (Kozeny–Carman, tenseur drapé), compaction du renfort et contrainte effective de Terzaghi.
- Air et vides : vides de front, poches emprisonnées, fuites, ébullition sous vide.
- Réaction : cinétique de Kamal–Sourour, vitrification (DiBenedetto), viscosité de Castro–Macosko, effet du dosage.
- Thermique : équation de la chaleur, exotherme, défauts associés.
- Pièce finale : épaisseur, taux de fibres, porosité, voilement (théorie classique des stratifiés).

Les fiches de l’onglet **Modèles** donnent les équations, les paramètres et les calages, ainsi que les limites connues du modèle.

## Licence

**© 2026 François MAHÉ, Arts et Métiers Institute of Technology, LAMPA (Angers).**

L’ensemble du dépôt (application, code, textes, quiz, illustrations) est sous licence **[Creative Commons Attribution – Pas d’utilisation commerciale – Pas de modification 4.0 International (CC BY-NC-ND 4.0)](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.fr)**. Voir le fichier [LICENSE](LICENSE).

**Ce que la licence permet**, sans demander d’autorisation :

- utiliser l’application en cours, en TP, en autoformation ;
- la partager telle quelle (lien, copie du fichier, mise en ligne sur un espace de cours) ;
- diffuser les rapports PDF et les captures produits avec l’outil.

**À une condition** : citer l’auteur et la licence, par exemple
*« Jumeau numérique de l’infusion sous vide, F. MAHÉ, Arts et Métiers – LAMPA, CC BY-NC-ND 4.0 »*.

**Ce que la licence ne permet pas** sans accord écrit de l’auteur :

- un usage commercial (vente, intégration dans une formation ou un produit payant) ;
- la diffusion d’une version modifiée ou adaptée de l’application.

Pour une demande d’autorisation, signaler un problème ou proposer une amélioration, ouvrez une *issue* sur ce dépôt.

Les composants intégrés gardent leur propre licence : three.js r147 (MIT) et les polices Barlow, Barlow Condensed et IBM Plex Mono (SIL Open Font License 1.1). Leurs textes sont dans [`licences-tiers/`](licences-tiers/).

## Pour les développeurs

| Chemin | Rôle |
| --- | --- |
| `index.html` | Application complète et autonome (servie par GitHub Pages) |
| `src/index.html` | Source à modifier (charge three.js r147 depuis le CDN jsDelivr) |
| `outils/bundle.py` | Produit `index.html` à partir de la source en y intégrant three.js et les polices |
| `outils/extraire-script.py` | Extrait un bloc `<script>` (le moteur de calcul, pour les tests Node) |
| `tests/` | Tests du moteur sous Node et tests d’interface Playwright |

Construire l’application autonome :

```sh
mkdir pkgs && cd pkgs
npm pack three@0.147.0 @fontsource/barlow@5.3.1 @fontsource/barlow-condensed@5.3.1 @fontsource/ibm-plex-mono@5.3.2
for f in *.tgz; do mkdir -p "x_${f%.tgz}" && tar xzf "$f" -C "x_${f%.tgz}"; done
cd ..
PKGS=pkgs python3 outils/bundle.py src/index.html index.html
```

Tests du moteur : `python3 outils/extraire-script.py index.html 3 tests/engine.js`, puis `node tests/eng1.js`, `node tests/sweep.js` ou `node tests/mass.js`. Tests d’interface (`npm i playwright`) : `node tests/ux.js`, `tests/ux2.js`, `tests/mob.js` ou `tests/e2e.js` ; la variable `LIVE` désigne une autre page que `index.html`, `CHROME` l’exécutable du navigateur.

## Avertissement

Ce jumeau numérique est un **outil pédagogique**. Ses résultats sont des ordres de grandeur issus de modèles simplifiés, dont les limites sont décrites dans l’onglet Modèles. Il illustre les tendances du procédé, mais **il ne remplace ni des essais réels, ni des simulations numériques dédiées** (logiciels de simulation d’injection et de cuisson calés sur vos matériaux). Il ne doit pas servir à dimensionner une pièce ni à valider une fabrication.
