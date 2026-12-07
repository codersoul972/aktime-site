import { infoIcon } from '../html.mjs';
import { renderPage } from '../layout.mjs';
import { routes, sectionAnchorPrefix, SUPPORT_EMAIL } from '../routes.mjs';

const supportLink = `<a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>`;

const strings = {
  fr: {
    eyebrow: 'Compte Aktime',
    title: 'Supprimer votre compte',
    lead: "Vous pouvez supprimer votre compte Aktime et toutes les données qui y sont liées, à tout moment, sans avoir à réinstaller l'application.",
    waysTitle: 'Deux façons de demander la suppression',
    inAppLabel: "Depuis l'application",
    inAppDelay: 'Immédiat',
    inAppTitle: 'En trois gestes',
    inAppSteps: [
      'Ouvrez Aktime, allez dans <strong>Paramètres</strong> et touchez votre compte dans la section <strong>Compte</strong>.',
      'Dans <strong>Gestion du compte</strong>, touchez <strong>Supprimer le compte</strong>.',
      'Écrivez <strong>Supprimer</strong> pour confirmer, puis touchez <strong>Supprimer le compte</strong>.',
    ],
    inAppNote: 'La suppression demande une connexion Internet.',
    emailLabel: 'Par e-mail',
    emailDelay: 'Sous un mois',
    emailTitle: "Sans ouvrir l'application",
    emailText: `Écrivez à ${supportLink} avec pour objet <strong>« Suppression de compte »</strong>. Nous vous enverrons un e-mail à l'adresse liée à votre compte : la suppression est faite dès votre réponse, puis nous vous la confirmons.`,
    emailNote:
      "Si votre adresse est masquée par Apple, indiquez dans votre message celle qu'affiche Aktime dans Paramètres › Compte, ou les réglages de votre iPhone dans Se connecter avec Apple › Aktime : la demande de confirmation vous parviendra par le relais d'Apple.",
    deletedTitle: 'Ce qui est supprimé',
    deletedIntro: 'Sur nos serveurs et sur le téléphone utilisé :',
    deletedItems: [
      'votre <strong>compte</strong> : identifiant, adresse e-mail et nom ;',
      'vos <strong>activités</strong> et leurs <strong>objectifs</strong> ;',
      'vos <strong>sessions de concentration</strong> ;',
      'vos <strong>réglages du minuteur</strong> et vos <strong>préférences</strong>.',
    ],
    deletedUsageStats:
      "Nous demandons aussi à PostHog, notre outil de statistiques d'usage, de supprimer les <strong>statistiques d'usage</strong> rattachées à votre compte. PostHog les efface dans les jours qui suivent ; des copies peuvent subsister dans ses sauvegardes techniques jusqu'à leur effacement automatique.",
    deletedOutro: 'La suppression est <strong>définitive</strong> : ces données ne peuvent pas être récupérées.',
    keptTitle: 'Ce qui peut rester, et combien de temps',
    keptItems: [
      'des copies dans les <strong>sauvegardes techniques</strong> de notre hébergeur, effacées automatiquement en <strong>30 jours</strong> au plus ;',
      "les <strong>rapports d'erreur</strong> déjà envoyés par l'application : ils ne sont pas rattachés à votre compte et restent consultables <strong>90 jours</strong> au plus ;",
      'les <strong>journaux techniques</strong> des serveurs (adresse IP, date de connexion), gardés peu de temps pour la sécurité du service.',
    ],
    subscriptionTitle: 'Abonnement Aktime Premium',
    subscriptionText:
      "La suppression du compte <strong>n'annule pas l'abonnement</strong>. Il se gère dans les réglages de l'App Store ou de Google Play.",
    guestTitle: 'Vous utilisez Aktime sans compte ?',
    guestText:
      "Vos activités, vos sessions et vos réglages restent sur votre téléphone : ils ne sont pas enregistrés sur nos serveurs. Désinstaller l'application les supprime.",
    detailsBefore: 'Tous les détails sont dans la ',
    privacyPolicy: 'Politique de confidentialité',
    detailsAfter: ', partie 9.',
  },
  en: {
    eyebrow: 'Aktime account',
    title: 'Delete your account',
    lead: 'You can delete your Aktime account and all the data linked to it at any time, without having to reinstall the app.',
    waysTitle: 'Two ways to request deletion',
    inAppLabel: 'From the app',
    inAppDelay: 'Immediate',
    inAppTitle: 'In three steps',
    inAppSteps: [
      'Open Aktime, go to <strong>Settings</strong> and tap your account in the <strong>Account</strong> section.',
      'In <strong>Account management</strong>, tap <strong>Delete account</strong>.',
      'Type <strong>Delete</strong> to confirm, then tap <strong>Delete account</strong>.',
    ],
    inAppNote: 'Deletion requires an internet connection.',
    emailLabel: 'By email',
    emailDelay: 'Within a month',
    emailTitle: 'Without opening the app',
    emailText: `Email ${supportLink} with the subject <strong>"Account deletion"</strong>. We will send an email to the address linked to your account: the account is deleted as soon as you reply, and we confirm it to you.`,
    emailNote:
      "If your email is hidden by Apple, include in your message the address shown in Aktime under Settings › Account, or in your iPhone settings under Sign in with Apple › Aktime: the confirmation request will reach you through Apple's relay.",
    deletedTitle: 'What is deleted',
    deletedIntro: 'From our servers and from the phone used:',
    deletedItems: [
      'your <strong>account</strong>: identifier, email address and name;',
      'your <strong>activities</strong> and their <strong>goals</strong>;',
      'your <strong>focus sessions</strong>;',
      'your <strong>timer settings</strong> and <strong>preferences</strong>.',
    ],
    deletedUsageStats:
      'We also ask PostHog, our usage statistics tool, to delete the <strong>usage statistics</strong> attached to your account. PostHog erases them in the following days; copies may remain in its technical backups until they are automatically erased.',
    deletedOutro: 'Deletion is <strong>permanent</strong>: this data cannot be recovered.',
    keptTitle: 'What may remain, and for how long',
    keptItems: [
      "copies in our host's <strong>technical backups</strong>, automatically erased within <strong>30 days</strong> at most;",
      '<strong>error reports</strong> already sent by the app: they are not linked to your account and can be viewed for up to <strong>90 days</strong>;',
      'server <strong>technical logs</strong> (IP address, connection date), kept for a short time for the security of the service.',
    ],
    subscriptionTitle: 'Aktime Premium subscription',
    subscriptionText:
      'Deleting your account <strong>does not cancel your subscription</strong>. It is managed in your App Store or Google Play settings.',
    guestTitle: 'Using Aktime without an account?',
    guestText:
      'Your activities, sessions and settings stay on your phone: they are not stored on our servers. Uninstalling the app deletes them.',
    detailsBefore: 'Full details are in the ',
    privacyPolicy: 'Privacy Policy',
    detailsAfter: ', section 9.',
  },
};

function renderListItems(items) {
  return items.map((item) => `<li>${item}</li>`).join('\n          ');
}

export function renderDeleteAccountPage({ lang }) {
  const text = strings[lang];
  const deletionSectionAnchor = `${sectionAnchorPrefix[lang]}9`;
  const stepsHtml = text.inAppSteps.map((step) => `<li><span>${step}</span></li>`).join('\n            ');

  const content = `
<div class="page-intro">
  <div class="wrap">
    <div class="eyebrow">${text.eyebrow}</div>
    <h1 class="page-title">${text.title}</h1>
    <p class="page-lead">${text.lead}</p>
  </div>
</div>
<div class="wrap page-body page-body--spaced">
  <section class="section">
    <div class="section__number digits">01</div>
    <h2 class="section__title">${text.waysTitle}</h2>
    <div class="method-grid">
      <div class="method-card">
        <div class="method-card__head"><div class="card-label">${text.inAppLabel}</div><span class="pill">${text.inAppDelay}</span></div>
        <h3>${text.inAppTitle}</h3>
        <ol class="steps">
            ${stepsHtml}
        </ol>
        <p class="method-card__note">${text.inAppNote}</p>
      </div>
      <div class="method-card">
        <div class="method-card__head"><div class="card-label">${text.emailLabel}</div><span class="pill">${text.emailDelay}</span></div>
        <h3>${text.emailTitle}</h3>
        <p>${text.emailText}</p>
        <p class="method-card__note">${text.emailNote}</p>
      </div>
    </div>
  </section>
  <section class="section narrow">
    <div class="section__number digits">02</div>
    <h2 class="section__title">${text.deletedTitle}</h2>
    <div class="prose">
      <p>${text.deletedIntro}</p>
      <ul>
          ${renderListItems(text.deletedItems)}
      </ul>
      <p>${text.deletedUsageStats}</p>
      <p>${text.deletedOutro}</p>
    </div>
  </section>
  <section class="section narrow">
    <div class="section__number digits">03</div>
    <h2 class="section__title">${text.keptTitle}</h2>
    <div class="prose">
      <ul>
          ${renderListItems(text.keptItems)}
      </ul>
    </div>
  </section>
  <section class="section">
    <div class="info-grid info-grid--two">
      <div class="info-card">${infoIcon}<div><div class="info-card__title">${text.subscriptionTitle}</div><div class="info-card__text">${text.subscriptionText}</div></div></div>
      <div class="info-card">${infoIcon}<div><div class="info-card__title">${text.guestTitle}</div><div class="info-card__text">${text.guestText}</div></div></div>
    </div>
    <div class="prose">
      <p class="is-spaced">${text.detailsBefore}<a class="strong-link" href="${routes.privacy[lang]}#${deletionSectionAnchor}">${text.privacyPolicy}</a>${text.detailsAfter}</p>
    </div>
  </section>
</div>`;

  return renderPage({
    lang,
    routeKey: 'deleteAccount',
    title: `${text.title} — Aktime`,
    description: text.lead,
    content,
  });
}
