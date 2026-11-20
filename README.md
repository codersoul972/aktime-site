# Site aktime.app

Site de présentation d'Aktime et pages légales, en français et en anglais.
Site statique : HTML et CSS écrits à la main, assemblés par un petit script Node. Aucun JavaScript dans les pages.

## Commandes

```
npm install     une fois
npm run build   fabrique le site dans dist/
npm run dev     fabrique le site puis l'ouvre sur http://localhost:4173
```

## Où modifier quoi

| Quoi | Où |
|---|---|
| Politique de confidentialité, conditions d'utilisation | `content/fr/*.md` et `content/en/*.md` (seule source de ces textes) |
| Accueil, mentions légales, suppression de compte | `src/pages/*.mjs` (textes des deux langues en haut de chaque fichier) |
| En-tête, pied de page, balises `<head>` | `src/layout.mjs` |
| Adresses des pages | `src/routes.mjs` |
| Styles | `public/assets/site.css` |
| Polices, images | `public/assets/` (copiés tels quels) |

## Forme attendue d'un texte légal

Le script lit la structure du Markdown et s'arrête avec un message si elle change :

1. un titre `#`, la date de mise à jour seule sur sa ligne et en gras, un paragraphe d'introduction ;
2. une ligne « En résumé : » suivie d'une liste ;
3. une ligne `---` ;
4. des parties `## 1. Titre`, `## 2. Titre`…

Un lien `https://aktime.app/privacy` écrit dans un texte pointe automatiquement vers la page de la même langue.

## Vie privée

La politique de confidentialité affirme que le site n'utilise ni cookie ni outil de mesure d'audience.
Le site ne charge donc rien depuis un autre domaine : polices et images sont dans `public/assets/`,
et chaque page porte une règle `Content-Security-Policy` qui bloque toute ressource extérieure.
