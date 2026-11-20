import { renderPage } from '../layout.mjs';
import { CONTACT_EMAIL, routes, sectionAnchorPrefix, SUPPORT_EMAIL } from '../routes.mjs';

const strings = {
  fr: {
    eyebrow: 'Informations légales',
    title: 'Mentions légales',
    lead: "Les informations sur l'éditeur et l'hébergeur du site aktime.app, prévues par la loi pour la confiance dans l'économie numérique (LCEN).",
    updated: 'Dernière mise à jour : 20 novembre 2026',
    publisherTitle: "Éditeur du site et de l'application",
    publisherLabel: 'Éditeur',
    publisherValue: '<strong>Gabriel Armede</strong>, sous le nom « Aktime Studio »',
    statusLabel: 'Statut',
    statusValue: 'Personne physique',
    addressLabel: 'Adresse',
    emailLabel: 'E-mail',
    directorLabel: 'Directeur de la publication',
    hostingTitle: 'Hébergement du site',
    hostLabel: 'Hébergeur',
    hostAddress: '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis',
    phoneLabel: 'Téléphone',
    accountDataBefore: "Les données des comptes de l'application sont hébergées par Supabase : voir la ",
    privacyPolicy: 'Politique de confidentialité',
    accountDataAfter: ', partie 6.',
    propertyTitle: 'Propriété intellectuelle',
    propertyText:
      "Le nom Aktime, son logo, les textes, les visuels et le code du site et de l'application appartiennent à leur éditeur. AKTIME est une marque déposée à l'INPI. Toute reproduction ou réutilisation sans autorisation écrite est interdite.",
    personalDataTitle: 'Données personnelles',
    personalDataBefore:
      "Le site n'utilise ni cookie ni outil de mesure d'audience. Les données traitées par l'application, et vos droits sur elles, sont décrits dans la ",
    personalDataAfter: '.',
    contactTitle: 'Contact',
    contactSupport: "Pour toute question sur le site ou l'application : ",
    contactPress: 'Presse et partenariats : ',
  },
  en: {
    eyebrow: 'Legal information',
    title: 'Legal notice',
    lead: 'Information about the publisher and the host of aktime.app, as required by French law (LCEN, the law on confidence in the digital economy).',
    updated: 'Last updated: November 20, 2026',
    publisherTitle: 'Publisher of the website and the app',
    publisherLabel: 'Publisher',
    publisherValue: '<strong>Gabriel Armede</strong>, under the name “Aktime Studio”',
    statusLabel: 'Status',
    statusValue: 'Individual',
    addressLabel: 'Address',
    emailLabel: 'Email',
    directorLabel: 'Publication director',
    hostingTitle: 'Website hosting',
    hostLabel: 'Host',
    hostAddress: '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States',
    phoneLabel: 'Phone',
    accountDataBefore: 'App account data is hosted by Supabase: see the ',
    privacyPolicy: 'Privacy Policy',
    accountDataAfter: ', section 6.',
    propertyTitle: 'Intellectual property',
    propertyText:
      'The Aktime name, its logo, texts, visuals and the code of the website and the app belong to their publisher. AKTIME is a trademark filed with the INPI (the French intellectual property office). Any reproduction or reuse without written permission is prohibited.',
    personalDataTitle: 'Personal data',
    personalDataBefore:
      'The website uses no cookies and no analytics tools. The data processed by the app, and your rights over it, are described in the ',
    personalDataAfter: '.',
    contactTitle: 'Contact',
    contactSupport: 'For any question about the website or the app: ',
    contactPress: 'Press and partnerships: ',
  },
};

export function renderLegalNoticePage({ lang }) {
  const text = strings[lang];
  const privacyPath = routes.privacy[lang];
  const hostingSectionAnchor = `${sectionAnchorPrefix[lang]}6`;

  const content = `
<div class="page-intro">
  <div class="wrap">
    <div class="eyebrow">${text.eyebrow}</div>
    <h1 class="page-title">${text.title}</h1>
    <p class="page-lead">${text.lead}</p>
    <div class="page-updated">${text.updated}</div>
  </div>
</div>
<div class="wrap page-body">
  <div class="narrow">
    <section class="section">
      <div class="section__number digits">01</div>
      <h2 class="section__title">${text.publisherTitle}</h2>
      <dl class="fact-table">
        <div class="fact-table__row"><dt>${text.publisherLabel}</dt><dd>${text.publisherValue}</dd></div>
        <div class="fact-table__row"><dt>${text.statusLabel}</dt><dd>${text.statusValue}</dd></div>
        <div class="fact-table__row"><dt>${text.addressLabel}</dt><dd>Reims, France</dd></div>
        <div class="fact-table__row"><dt>${text.emailLabel}</dt><dd><a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a></dd></div>
        <div class="fact-table__row"><dt>${text.directorLabel}</dt><dd>Gabriel Armede</dd></div>
      </dl>
    </section>
    <section class="section">
      <div class="section__number digits">02</div>
      <h2 class="section__title">${text.hostingTitle}</h2>
      <dl class="fact-table">
        <div class="fact-table__row"><dt>${text.hostLabel}</dt><dd><strong>GitHub, Inc.</strong> (GitHub Pages)</dd></div>
        <div class="fact-table__row"><dt>${text.addressLabel}</dt><dd>${text.hostAddress}</dd></div>
        <div class="fact-table__row"><dt>${text.phoneLabel}</dt><dd>+1 877 448 4820</dd></div>
      </dl>
      <div class="prose">
        <p>${text.accountDataBefore}<a class="strong-link" href="${privacyPath}#${hostingSectionAnchor}">${text.privacyPolicy}</a>${text.accountDataAfter}</p>
      </div>
    </section>
    <section class="section">
      <div class="section__number digits">03</div>
      <h2 class="section__title">${text.propertyTitle}</h2>
      <div class="prose">
        <p>${text.propertyText}</p>
      </div>
    </section>
    <section class="section">
      <div class="section__number digits">04</div>
      <h2 class="section__title">${text.personalDataTitle}</h2>
      <div class="prose">
        <p>${text.personalDataBefore}<a class="strong-link" href="${privacyPath}">${text.privacyPolicy}</a>${text.personalDataAfter}</p>
      </div>
    </section>
    <section class="section">
      <div class="section__number digits">05</div>
      <h2 class="section__title">${text.contactTitle}</h2>
      <div class="prose">
        <p>${text.contactSupport}<a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>.</p>
        <p class="is-close">${text.contactPress}<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.</p>
      </div>
    </section>
  </div>
</div>`;

  return renderPage({
    lang,
    routeKey: 'legal',
    title: `${text.title} — Aktime`,
    description: text.lead,
    content,
  });
}
