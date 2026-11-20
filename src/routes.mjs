export const SITE_ORIGIN = 'https://aktime.app';
export const SUPPORT_EMAIL = 'support@aktime.app';
export const CONTACT_EMAIL = 'contact@aktime.app';

export const LANGUAGES = ['fr', 'en'];

export const routes = {
  home: { fr: '/', en: '/en/' },
  privacy: { fr: '/privacy', en: '/en/privacy' },
  terms: { fr: '/terms', en: '/en/terms' },
  legal: { fr: '/legal', en: '/en/legal' },
  deleteAccount: { fr: '/delete-account', en: '/en/delete-account' },
};

export const sectionAnchorPrefix = { fr: 'partie-', en: 'section-' };

// GitHub Pages sert `privacy.html` à l'adresse `/privacy`, sans redirection.
export function outputFileFor(path) {
  const withoutLeadingSlash = path.slice(1);
  if (path.endsWith('/')) return `${withoutLeadingSlash}index.html`;
  return `${withoutLeadingSlash}.html`;
}
