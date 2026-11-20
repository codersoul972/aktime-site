import MarkdownIt from 'markdown-it';
import { arrowIcon, checkIcon, chevronIcon, escapeHtml } from '../html.mjs';
import { renderPage } from '../layout.mjs';
import { routes, sectionAnchorPrefix, SITE_ORIGIN } from '../routes.mjs';

const documentStrings = {
  privacy: {
    fr: { eyebrow: 'Confidentialité', title: 'Politique de confidentialité' },
    en: { eyebrow: 'Privacy', title: 'Privacy Policy' },
  },
  terms: {
    fr: { eyebrow: 'Informations légales', title: "Conditions générales d'utilisation" },
    en: { eyebrow: 'Legal information', title: 'Terms of Use' },
  },
};

const sharedStrings = {
  fr: {
    contents: 'Sommaire',
    sectionCount: (count) => `${count} parties`,
    deleteCardTitle: 'Supprimer votre compte',
    deleteCardHint: 'toutes les étapes, pas à pas',
  },
  en: {
    contents: 'Contents',
    sectionCount: (count) => `${count} sections`,
    deleteCardTitle: 'Delete your account',
    deleteCardHint: 'step by step',
  },
};

const markdown = new MarkdownIt({ html: false, breaks: true, linkify: true });
// Seules les adresses e-mail deviennent des liens, pas « www.cnil.fr » ni « aktime.app ».
// L'extension `.app` est inconnue de markdown-it : sans elle, support@aktime.app reste du texte.
markdown.linkify.tlds('app', true).set({ fuzzyLink: false });

const renderLinkOpen = markdown.renderer.rules.link_open;
markdown.renderer.rules.link_open = (tokens, index, options, env, self) => {
  const token = tokens[index];
  const localizedHref = localizeSiteLink(token.attrGet('href'), env.lang);
  token.attrSet('href', localizedHref);
  if (renderLinkOpen) return renderLinkOpen(tokens, index, options, env, self);
  return self.renderToken(tokens, index, options);
};

// Les textes citent `https://aktime.app/privacy` : le lien doit rester dans la langue de la page.
function localizeSiteLink(href, lang) {
  if (!href.startsWith(SITE_ORIGIN)) return href;
  const path = href.slice(SITE_ORIGIN.length) || '/';
  const routeKey = Object.keys(routes).find((key) => routes[key].fr === path);
  if (!routeKey) throw new Error(`Lien vers une page inconnue du site : ${href}`);
  return routes[routeKey][lang];
}

// Forme attendue du haut du fichier : titre, date en gras, introduction, « En résumé : » + liste, puis `---`.
function readPreamble(tokens, env) {
  const topLevelParagraphs = tokens.filter(
    (token, index) => token.type === 'inline' && token.level === 1 && tokens[index - 1].type === 'paragraph_open',
  );
  const listItems = tokens.filter((token) => token.type === 'inline' && token.level === 3);

  if (topLevelParagraphs.length !== 3 || listItems.length === 0) {
    throw new Error('Le haut du texte légal doit contenir la date, une introduction, puis « En résumé : » et sa liste.');
  }

  const [updatedParagraph, leadParagraph, summaryLabelParagraph] = topLevelParagraphs;
  const updatedMatch = updatedParagraph.content.match(/^\*\*(.+)\*\*$/);
  if (!updatedMatch) throw new Error('La date de mise à jour doit être seule sur sa ligne, en gras.');

  return {
    updated: updatedMatch[1],
    leadText: leadParagraph.content,
    summaryLabel: summaryLabelParagraph.content.replace(/\s*:\s*$/, ''),
    summaryItems: listItems.map((item) => markdown.renderer.renderInline(item.children, markdown.options, env)),
  };
}

function readSections(tokens, env) {
  const sections = [];
  let index = 0;

  while (index < tokens.length) {
    const token = tokens[index];
    const isSectionHeading = token.type === 'heading_open' && token.tag === 'h2';

    if (isSectionHeading) {
      const headingText = tokens[index + 1].content;
      const headingMatch = headingText.match(/^(\d+)\.\s+(.+)$/);
      if (!headingMatch) throw new Error(`Titre de partie sans numéro : « ${headingText} »`);
      sections.push({ number: Number(headingMatch[1]), title: headingMatch[2], tokens: [] });
      index += 3;
      continue;
    }

    if (sections.length === 0) throw new Error('Du texte précède la première partie numérotée.');
    sections.at(-1).tokens.push(token);
    index += 1;
  }

  return sections.map((section) => ({
    number: section.number,
    title: section.title,
    html: markdown.renderer.render(section.tokens, markdown.options, env),
  }));
}

function twoDigits(number) {
  return String(number).padStart(2, '0');
}

export function renderLegalDocumentPage({ lang, routeKey, source, deleteCardAfterSection }) {
  const env = { lang };
  const text = documentStrings[routeKey][lang];
  const shared = sharedStrings[lang];
  const anchorPrefix = sectionAnchorPrefix[lang];

  const tokens = markdown.parse(source, env);
  const separatorIndex = tokens.findIndex((token) => token.type === 'hr');
  if (separatorIndex === -1) throw new Error('Le texte légal doit séparer le résumé des parties par une ligne `---`.');

  const preamble = readPreamble(tokens.slice(0, separatorIndex), env);
  const sections = readSections(tokens.slice(separatorIndex + 1), env);

  const summaryItemsHtml = preamble.summaryItems
    .map((itemHtml) => `<li>${checkIcon}<span>${itemHtml}</span></li>`)
    .join('\n          ');

  const contentsItemsHtml = sections
    .map(
      (section) =>
        `<li><a href="#${anchorPrefix}${section.number}"><span class="digits">${twoDigits(section.number)}</span><span>${escapeHtml(section.title)}</span></a></li>`,
    )
    .join('\n          ');

  const deleteCardHtml = `
        <a class="link-card" href="${routes.deleteAccount[lang]}"><span><strong>${shared.deleteCardTitle}</strong><span class="link-card__hint"> · ${shared.deleteCardHint}</span></span>${arrowIcon}</a>`;

  const sectionsHtml = sections
    .map(
      (section) => `
      <section class="section" id="${anchorPrefix}${section.number}">
        <div class="section__number digits">${twoDigits(section.number)}</div>
        <h2 class="section__title">${escapeHtml(section.title)}</h2>
        <div class="prose">
${section.html}        </div>${section.number === deleteCardAfterSection ? deleteCardHtml : ''}
      </section>`,
    )
    .join('');

  const content = `
<div class="page-intro">
  <div class="wrap">
    <div class="eyebrow">${text.eyebrow}</div>
    <h1 class="page-title">${text.title}</h1>
    <p class="page-lead">${escapeHtml(preamble.leadText)}</p>
    <div class="page-updated">${escapeHtml(preamble.updated)}</div>
    <div class="summary-card">
      <div class="card-label">${escapeHtml(preamble.summaryLabel)}</div>
      <ul class="summary-card__list">
          ${summaryItemsHtml}
      </ul>
    </div>
    <details class="contents-mobile">
      <summary><span>${shared.contents} <span class="contents-mobile__count">· ${shared.sectionCount(sections.length)}</span></span>${chevronIcon}</summary>
      <ol>
          ${contentsItemsHtml}
      </ol>
    </details>
  </div>
</div>
<div class="wrap legal-body">
  <nav class="contents" aria-label="${shared.contents}">
    <div class="card-label">${shared.contents}</div>
    <ol>
          ${contentsItemsHtml}
    </ol>
  </nav>
  <div class="legal-content">${sectionsHtml}
  </div>
</div>`;

  return renderPage({
    lang,
    routeKey,
    title: `${text.title} — Aktime`,
    description: preamble.leadText,
    content,
  });
}
