import { renderPage } from '../layout.mjs';
import { routes } from '../routes.mjs';

// GitHub Pages sert ce fichier unique pour toute adresse inconnue : il porte donc les deux langues.
export function renderNotFoundPage() {
  const content = `
<div class="page-intro">
  <div class="wrap">
    <div class="eyebrow">Erreur 404</div>
    <h1 class="page-title">Page introuvable</h1>
    <p class="page-lead">Cette adresse ne mène à aucune page. <a class="text-link" href="${routes.home.fr}">Retour à l'accueil</a></p>
    <p class="page-lead" lang="en">This address does not lead to any page. <a class="text-link" href="${routes.home.en}">Back to the home page</a></p>
  </div>
</div>`;

  return renderPage({
    lang: 'fr',
    routeKey: 'home',
    title: 'Page introuvable — Aktime',
    description: 'Cette adresse ne mène à aucune page.',
    isIndexable: false,
    content,
  });
}
