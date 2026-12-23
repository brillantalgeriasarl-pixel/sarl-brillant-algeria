# SARL Brillant Algérie — Site web

Site vitrine statique (aucun serveur, aucune base de données) pour **Brillant Algeria**,
fabrication de tapis et moquettes.

- `index.html` — page unique : accueil, catalogue, savoir-faire, processus, contacts, devis, FAQ
- `styles.css` — styles du site
- `script.js` — menu mobile, filtres du catalogue, statut d'ouverture (fuseau d'Alger), formulaire → WhatsApp
- `assets/images/` — photos des tapis (salon, chambre, cuisine, couloir, prière, salle de bain)

## Voir le site en local

```bash
# Python
python3 -m http.server 8080
# puis ouvrez http://localhost:8080
```

## Héberger sur GitHub Pages

1. Poussez ce dépôt sur GitHub (branche `main`).
2. Dans le dépôt : **Settings → Pages → Build and deployment**.
3. Source : **GitHub Actions** (ou *Deploy from a branch* → branche `main`, dossier `/ (root)`).
4. Le site sera disponible sur `https://brillantalgeriasarl-pixel.github.io/sarl-brillant-algeria/`.

## Héberger sur Cloudflare Pages

1. Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
2. Choisissez ce dépôt.
3. Paramètres du build : **aucune commande de build** (`/`) — fichiers statiques.
   - Framework preset : *None*
   - Build command : *(vide)*
   - Build output directory : `/` (ou `.`)
4. **Save and Deploy**. Cloudflare redéploie automatiquement à chaque push.

## Personnaliser

- Contacts et numéros : recherchez les numéros (ex. `0560137621`) dans `index.html`.
- Photos : remplacez les fichiers de `assets/images/` par vos propres photos (mêmes noms).
- Couleurs : modifiez les variables `:root` dans `styles.css`.
