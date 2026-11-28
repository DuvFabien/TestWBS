# Women Beyond Summits — site vitrine

Site statique de l'association Women Beyond Summits (montagne, endurance et aventure au féminin).
Arborescence et textes : « WBS_Arborescence_Detaillee_V2 » et « WBS_Textes_Site_Web_Final ».

## Organisation

| Fichier | Rôle |
|---|---|
| `site/content.mjs` | **Tous les textes**, le menu, le pied de page et la liste des partenaires |
| `site/build.mjs` | Générateur : transforme `content.mjs` en pages HTML dans `public/` |
| `public/agenda.js` | **Agenda** : les rendez-vous (sorties, stages, projections…). Les dates passées disparaissent seules |
| `public/config.js` | Réglages : service du formulaire de contact, e-mail, liens HelloAsso |
| `public/styles.css` | Styles et couleurs (identité tirée du dossard) |
| `public/main.js` | Menus, affichage de l'agenda, formulaire de contact |

Photos : originaux dans `site/photos-src/` (non versionnés), liste et textes alternatifs dans `site/photos.py`. `python3 site/photos.py` crée les versions web (WebP + JPEG, sans métadonnées) dans `public/img/photos/`.

Les fichiers `public/**/index.html` sont **générés** : ne pas les modifier à la main.
Après un changement de texte : `node site/build.mjs`, puis commit/push.

## Déploiement — Cloudflare

Le dossier `public/` est servi tel quel, sans commande de build.

- Workers : Deploy command `npx wrangler deploy` (config dans `wrangler.jsonc`, nom `testwbs`)
- Pages : Build command vide, Output directory `public`

Chaque push sur `main` redéploie le site.

## Palette

| Nom | Hex |
|---|---|
| Vert forêt | `#17291B` |
| Crème | `#EFE9DE` |
| Terracotta | `#B05A3C` |
| Olive | `#6D6C4D` |
| Ocre | `#D29B2A` |
