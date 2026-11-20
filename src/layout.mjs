import { escapeHtml } from './html.mjs';
import { routes, SITE_ORIGIN, SUPPORT_EMAIL } from './routes.mjs';

const strings = {
  fr: {
    mainNavigation: 'Navigation principale',
    footerNavigation: 'Liens légaux',
    features: 'Fonctionnalités',
    privacy: 'Confidentialité',
    contact: 'Contact',
    terms: "Conditions d'utilisation",
    legal: 'Mentions légales',
    otherLanguageName: 'English',
  },
  en: {
    mainNavigation: 'Main navigation',
    footerNavigation: 'Legal links',
    features: 'Features',
    privacy: 'Privacy',
    contact: 'Contact',
    terms: 'Terms of Use',
    legal: 'Legal notice',
    otherLanguageName: 'Français',
  },
};

// Aucune ressource d'un autre domaine : la politique de confidentialité l'affirme.
const contentSecurityPolicy =
  "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; base-uri 'self'; form-action 'none'";

function currentClass(isCurrent) {
  return isCurrent ? ' class="is-current" aria-current="page"' : '';
}

export function renderPage({ lang, routeKey, title, description, isHome = false, isIndexable = true, content }) {
  const text = strings[lang];
  const otherLang = lang === 'fr' ? 'en' : 'fr';
  const homePath = routes.home[lang];
  const currentYear = new Date().getFullYear();

  const indexingTags = isIndexable
    ? `<link rel="canonical" href="${SITE_ORIGIN}${routes[routeKey][lang]}">
<link rel="alternate" hreflang="fr" href="${SITE_ORIGIN}${routes[routeKey].fr}">
<link rel="alternate" hreflang="en" href="${SITE_ORIGIN}${routes[routeKey].en}">
<link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}${routes[routeKey].fr}">`
    : '<meta name="robots" content="noindex">';

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${contentSecurityPolicy}">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}">
${indexingTags}
<meta name="theme-color" content="#161619">
<meta name="color-scheme" content="dark">
<link rel="icon" type="image/png" href="/assets/img/icon-64.png">
<link rel="apple-touch-icon" href="/assets/img/icon-180.png">
<link rel="preload" href="/assets/fonts/hanken-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
</head>
<body${isHome ? ' class="page-home"' : ''}>
<header class="site-header${isHome ? ' site-header--overlay' : ''}">
  <div class="wrap site-header__inner">
    <a class="brand" href="${homePath}"><img src="/assets/img/icon-64.png" width="32" height="32" alt=""><span>Aktime</span></a>
    <nav class="site-nav" aria-label="${text.mainNavigation}">
      <a href="${homePath}#features">${text.features}</a>
      <a href="${routes.privacy[lang]}"${currentClass(routeKey === 'privacy')}>${text.privacy}</a>
      <a href="mailto:${SUPPORT_EMAIL}">${text.contact}</a>
    </nav>
    <a class="lang-switch" href="${routes[routeKey][otherLang]}" lang="${otherLang}" hreflang="${otherLang}">${text.otherLanguageName}</a>
  </div>
</header>
<main>
${content}
</main>
<footer class="site-footer">
  <div class="wrap site-footer__inner">
    <span class="site-footer__copyright">© ${currentYear} Aktime Studio</span>
    <nav class="site-footer__nav" aria-label="${text.footerNavigation}">
      <a href="${routes.privacy[lang]}"${currentClass(routeKey === 'privacy')}>${text.privacy}</a>
      <a href="${routes.terms[lang]}"${currentClass(routeKey === 'terms')}>${text.terms}</a>
      <a href="${routes.legal[lang]}"${currentClass(routeKey === 'legal')}>${text.legal}</a>
      <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>
    </nav>
  </div>
</footer>
</body>
</html>
`;
}
