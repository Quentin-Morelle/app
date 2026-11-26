# Gem Monsters : jeu hors-ligne (PWA)

## 1. Mettre tes images
- Place tes images dans le dossier `images/`, nommées par numéro : `1.png`, `2.png`, `96.png`…
- Utilise uniquement des images que tu as le droit d’utiliser (tes dessins, images libres de droits).
- Idéal : fond transparent, personnage seul. Le jeu rogne l’image, la réduit en grille de 25×25 à 30×30
  selon sa taille et choisit jusqu’à 8 couleurs automatiquement.
- Lance ensuite UNE de ces commandes pour générer `images/list.json` :
  - `python make-list.py`
  - ou `node make-list.js`
- Sans image dans `images/`, le jeu utilise ses 151 monstres générés.

## 2. Tester sur ton ordinateur
`python -m http.server 8000` puis ouvre http://localhost:8000
(le double-clic sur index.html ne fonctionne pas : le navigateur bloque la lecture des images).

## 3. Mettre en ligne (GitHub Pages, gratuit)
1. Pousse tout le dossier sur un dépôt GitHub (images et list.json inclus).
2. Settings → Pages → Branch `main` / dossier `/ (root)` → Save.
3. Ton jeu est à l’adresse `https://TON-PSEUDO.github.io/NOM-DU-DEPOT/`.

## 4. Installer sur Android pour jouer sans connexion
1. Avec du réseau, ouvre l’adresse dans Chrome et laisse la page charger 1 à 2 minutes
   (toutes les images sont mises en cache).
2. Menu ⋮ → « Installer l’application » (ou « Ajouter à l’écran d’accueil »).
3. Teste : mode avion, lance l’icône : le jeu doit s’ouvrir.
La progression est sauvegardée sur le téléphone. Ne vide pas les données du site dans Chrome.

## Mise à jour
Si tu changes des images ou le jeu : relance make-list, pousse sur GitHub, puis augmente `V`
dans `sw.js` (`gm-v2`, `gm-v3`…). Le téléphone récupère la mise à jour au prochain lancement en ligne.
