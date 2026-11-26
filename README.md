# Code Route Sénégal

Plateforme d'apprentissage du code de la route (d'après le cours de M. NIASSE).
Site 100 % statique : HTML, CSS et JavaScript, sans étape de build.

## Fichiers

- `index.html` : la page
- `styles.css` : le design (thème sombre futuriste, couleurs du Sénégal)
- `app.js` : navigation, panneaux SVG, simulateurs, examen blanc
- `data.js` : **tout le contenu** (chapitres, panneaux, questions). Pour ajouter une question, ajoutez une ligne dans `QUESTIONS`.

## Tester en local

```bash
python3 -m http.server 5173
```

Puis ouvrir http://localhost:5173

## Déployer sur Vercel

**Via GitHub (recommandé)**
1. Créer un dépôt GitHub et y pousser ce dossier.
2. Sur https://vercel.com/new, importer le dépôt.
3. Framework Preset : **Other**. Laisser Build Command et Output Directory vides.
4. Cliquer sur **Deploy**.

**Via la ligne de commande** (nécessite Node.js)

```bash
npx vercel --prod
```
