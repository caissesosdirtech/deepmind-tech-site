# Deep Mind Technologie — Site vitrine (Angular)

Site vitrine one-page de Deep Mind Technologie : *Innover · Développer · Transformer*.

## Démarrer

Prérequis : Node.js 20.19+ ou 22+.

```bash
npm install
npm start          # http://localhost:4200
npm run build      # build de production dans dist/deepmind-tech/browser
```

## Langues (FR / EN)

Le site est bilingue : le visiteur choisit FR ou EN dans le menu (son choix est mémorisé).
- Textes français : `src/app/i18n/fr.ts`
- Textes anglais : `src/app/i18n/en.ts` (même structure que fr.ts)
- Liens, icônes, couleurs, logos : `src/app/data/site-data.ts`
Les pages légales restent en français (version faisant foi), avec une note en anglais.

## Témoignages clients

Les 3 témoignages (Declic-Innov, Parcelles Véto, Fast & Delicious) sont des **propositions de texte**
à faire valider par chaque client. Ils n'apparaissent sur le site en ligne qu'une fois validés :
dans `src/app/data/site-data.ts` (liste `TESTIMONIALS`), passez `validated: true` et, si vous le
souhaitez, indiquez `author` (nom) et `role` (fonction). En local, les brouillons restent visibles
avec la mention « Brouillon ». Textes à modifier dans `i18n/fr.ts` et `i18n/en.ts` (testimonials.items).

## Modifier les contenus

Textes : **`src/app/i18n/fr.ts`** et **`src/app/i18n/en.ts`** (dont la FAQ : rubrique `faq`).
Coordonnées, liens, logos et chiffres : **`src/app/data/site-data.ts`**.

Couleurs et polices : variables CSS en haut de **`src/styles.scss`** (`--orange`, `--blue-500`, `--navy-900`…).

## Structure

```
src/app/
├── data/site-data.ts        ← contenus du site
├── shared/                  ← logo, icônes SVG, animation d'apparition
└── sections/                ← navbar (+ barre de contact), hero (+ formulaire rendez-vous), about, services (+ méthode),
                               callout (appel + chiffres clés), work (formations + réalisations), clients, footer
```

## Logos « Ils nous ont fait confiance »

Déposez les logos de vos clients dans `public/logos/`, puis renseignez le champ `logo`
de chaque client dans la liste `CLIENTS` de `src/app/data/site-data.ts`
(ex. `logo: 'logos/fast-delicious.png'`). Sans fichier, un logo typographique est affiché.

## Formulaire « Prenez rendez-vous » (Netlify Forms)

Les demandes sont envoyées à **Netlify Forms** : elles s'affichent dans le tableau de bord Netlify
et peuvent être reçues par e-mail. Le modèle du formulaire est dans `public/__forms.html`
(ne pas le supprimer ; garder les mêmes noms de champs que `src/app/shared/quote-form.ts`).

À faire **une seule fois** sur Netlify, dans le site de l'entreprise :
1. Menu **Forms** → **Enable form detection**, puis redéployez le site.
2. **Forms → Form submission notifications → Add notification → Email notification** :
   indiquez votre adresse e-mail et choisissez le formulaire « rendez-vous ».

En local (`npm start`), l'envoi échoue forcément : le site propose alors d'envoyer
le même message par WhatsApp ou par e-mail. C'est normal.

## Aperçu de partage (WhatsApp, Facebook, LinkedIn)

L'image `public/og-image.png` (1200 × 630) s'affiche quand on partage le lien du site.
Adresse du site : https://deepmindtech.netlify.app (balises `og:url`, `og:image`, `twitter:image`
et `canonical` dans `src/index.html`, plus `public/sitemap.xml` et `public/robots.txt`).
Si vous changez d'adresse ou branchez un nom de domaine, remplacez-la dans ces 3 fichiers.

## Mise en ligne automatique (GitHub + Netlify)

Le fichier `netlify.toml` contient déjà les réglages : commande `npm run build`,
dossier publié `dist/deepmind-tech/browser`, Node 22.

Première fois :
1. Créez un dépôt **vide** sur github.com (ex. `deepmind-tech-site`).
2. Dans le dossier du projet :
   ```
   git init
   git add .
   git commit -m "Site vitrine Deep Mind Technologie"
   git branch -M main
   git remote add origin https://github.com/VOTRE-COMPTE/deepmind-tech-site.git
   git push -u origin main
   ```
3. Sur Netlify : **Add new site → Import an existing project → GitHub** → choisissez le dépôt → **Deploy**.
4. Renommez le site, activez **Forms → Enable form detection**, ajoutez la notification e-mail.

Ensuite, pour chaque modification :
```
git add .
git commit -m "Description de la modification"
git push
```
Netlify reconstruit et republie le site automatiquement en 1 à 2 minutes.

## Programmes de formation

Chaque formation a sa page programme, ouverte par le bouton « Voir le programme » :
`#formation-tic`, `#formation-maintenance`, `#formation-bureautique`, `#formation-web`.

- Textes (FR / EN) : `src/app/i18n/fr.ts` et `en.ts`, bloc `training` (`ui` + `items`, même ordre que les cartes).
- Durée et tarif : `src/app/data/site-data.ts`, tableau `COURSES`. Une valeur vide `''` masque la ligne.
