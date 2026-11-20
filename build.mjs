import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderDeleteAccountPage } from './src/pages/delete-account.mjs';
import { renderHomePage } from './src/pages/home.mjs';
import { renderLegalDocumentPage } from './src/pages/legal-document.mjs';
import { renderLegalNoticePage } from './src/pages/legal-notice.mjs';
import { renderNotFoundPage } from './src/pages/not-found.mjs';
import { LANGUAGES, outputFileFor, routes } from './src/routes.mjs';

const rootDir = dirname(fileURLToPath(import.meta.url));
const distDir = join(rootDir, 'dist');

function readLegalText(lang, name) {
  return readFileSync(join(rootDir, 'content', lang, `${name}.md`), 'utf8');
}

function writePage(relativeFile, html) {
  const file = join(distDir, relativeFile);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log(`  ${relativeFile}`);
}

console.log('Fabrication du site dans dist/');
mkdirSync(distDir, { recursive: true });
cpSync(join(rootDir, 'public'), distDir, { recursive: true });

for (const lang of LANGUAGES) {
  const homeHtml = renderHomePage({ lang });
  writePage(outputFileFor(routes.home[lang]), homeHtml);

  const privacyHtml = renderLegalDocumentPage({
    lang,
    routeKey: 'privacy',
    source: readLegalText(lang, 'privacy'),
    deleteCardAfterSection: 9,
  });
  writePage(outputFileFor(routes.privacy[lang]), privacyHtml);

  const termsHtml = renderLegalDocumentPage({
    lang,
    routeKey: 'terms',
    source: readLegalText(lang, 'terms'),
    deleteCardAfterSection: 4,
  });
  writePage(outputFileFor(routes.terms[lang]), termsHtml);

  const legalNoticeHtml = renderLegalNoticePage({ lang });
  writePage(outputFileFor(routes.legal[lang]), legalNoticeHtml);

  const deleteAccountHtml = renderDeleteAccountPage({ lang });
  writePage(outputFileFor(routes.deleteAccount[lang]), deleteAccountHtml);
}

writePage('404.html', renderNotFoundPage());
console.log('Terminé.');
