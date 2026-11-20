import { pianoIconPath, readingIconPath, studyingIconPath, workIconPath } from '../activity-icons.mjs';
import { checkIcon } from '../html.mjs';
import { renderPage } from '../layout.mjs';
import { SUPPORT_EMAIL } from '../routes.mjs';

const strings = {
  fr: {
    pageTitle: 'Aktime — Deviens meilleur chaque jour',
    comingSoon: 'Bientôt sur iPhone et Android',
    heroTitle: 'Deviens meilleur chaque jour',
    heroLead: 'Dédie du temps aux activités qui comptent pour toi. Mesure ta régularité et observe ta progression.',
    storeSoon: 'bientôt',
    deviceSession: 'SESSION 2 SUR 4',
    deviceTodayOn: "Aujourd'hui sur",
    modesEyebrow: "SANS TEMPS DÉDIÉ, L'ATTENTION SE FRAGMENTE",
    modesTitle: 'Concentre-toi sur ce qui compte',
    modes: [
      {
        label: 'POMODORO',
        time: '25:00',
        name: 'Pomodoro',
        text: 'Des sessions entrecoupées de pauses courtes pour rester concentré plus longtemps.',
      },
      {
        label: 'TIMER',
        time: '45:00',
        name: 'Timer',
        text: "Tu définis une durée, tu lances ton timer et tu te concentres sur ton activité jusqu'à la fin.",
      },
      {
        label: 'CHRONOMÈTRE',
        time: '1:12:08',
        name: 'Chronomètre',
        text: "Le mode sans limite, tu t'arrêtes quand tu veux. Pas de pause que du focus !",
      },
    ],
    habitsEyebrow: 'SANS RÉGULARITÉ, PAS DE PROGRÈS DURABLE',
    habitsTitle: 'Transforme tes activités en habitudes',
    habitsLead: "Crée tes activités personnalisées et ajoute un objectif à chacune d'entre elles.",
    thisWeek: 'CETTE SEMAINE',
    activityCount: '4 activités',
    activities: [
      { iconPath: workIconPath, name: 'Travail', time: '9h20', progress: 100, goal: 'Objectif atteint', isReached: true },
      { iconPath: studyingIconPath, name: 'Révisions', time: '4h40', progress: 78, goal: 'sur 6h', isReached: false },
      { iconPath: readingIconPath, name: 'Lecture', time: '1h30', progress: 60, goal: 'sur 2h30', isReached: false },
      { iconPath: pianoIconPath, name: 'Piano', time: '20m', progress: 67, goal: 'sur 30m', isReached: false },
    ],
    statsEyebrow: "SANS TRACE, LES EFFORTS S'OUBLIENT",
    statsTitle: 'Analyse le fruit de tes efforts',
    statsLead:
      "Des statistiques détaillées par activité et par période pour t'améliorer davantage et ne jamais oublier ce que tu as accompli.",
    totalFocus: 'FOCUS TOTAL · CETTE ANNÉE',
    byMonth: 'PAR MOIS',
    months: ['Jan', 'Fév', 'Mars', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'],
    activeDays: 'JOURS ACTIFS',
    activeDaysOutOf: ' sur 365',
    promises: [
      { title: 'Sans publicité', text: "Aucune pub, aucun traceur, aucune mesure d'audience." },
      { title: 'Mode hors ligne', text: 'Tout fonctionne hors ligne. Tes données restent sur ton téléphone.' },
      {
        title: 'Synchronisation des données',
        text: 'Crée un compte pour protéger tes données et les récupérer sur un nouvel appareil.',
      },
    ],
    questionMeanwhile: 'Une question en attendant ?',
  },
  en: {
    pageTitle: 'Aktime — Get better every day',
    comingSoon: 'Coming soon to iPhone and Android',
    heroTitle: 'Get better every day',
    heroLead: 'Make time for the activities that matter to you. Track your consistency and watch your progress.',
    storeSoon: 'soon',
    deviceSession: 'SESSION 2 OF 4',
    deviceTodayOn: 'Today on',
    modesEyebrow: 'WITHOUT DEDICATED TIME, FOCUS FALLS APART',
    modesTitle: 'Focus on what matters',
    modes: [
      {
        label: 'POMODORO',
        time: '25:00',
        name: 'Pomodoro',
        text: 'Sessions broken up by short breaks to stay focused for longer.',
      },
      {
        label: 'TIMER',
        time: '45:00',
        name: 'Timer',
        text: 'Set a duration, start your timer and focus on your activity until the end.',
      },
      {
        label: 'STOPWATCH',
        time: '1:12:08',
        name: 'Stopwatch',
        text: 'The no-limit mode: stop whenever you want. No breaks, just focus!',
      },
    ],
    habitsEyebrow: 'WITHOUT CONSISTENCY, NO LASTING PROGRESS',
    habitsTitle: 'Turn your activities into habits',
    habitsLead: 'Create your own activities and set a goal for each one.',
    thisWeek: 'THIS WEEK',
    activityCount: '4 activities',
    activities: [
      { iconPath: workIconPath, name: 'Work', time: '9h20', progress: 100, goal: 'Goal reached', isReached: true },
      { iconPath: studyingIconPath, name: 'Studying', time: '4h40', progress: 78, goal: 'of 6h', isReached: false },
      { iconPath: readingIconPath, name: 'Reading', time: '1h30', progress: 60, goal: 'of 2h30', isReached: false },
      { iconPath: pianoIconPath, name: 'Piano', time: '20m', progress: 67, goal: 'of 30m', isReached: false },
    ],
    statsEyebrow: 'WITHOUT A RECORD, EFFORT IS FORGOTTEN',
    statsTitle: 'See what your effort adds up to',
    statsLead:
      "Detailed statistics by activity and by period, to keep improving and never forget what you've achieved.",
    totalFocus: 'TOTAL FOCUS · THIS YEAR',
    byMonth: 'BY MONTH',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    activeDays: 'ACTIVE DAYS',
    activeDaysOutOf: ' of 365',
    promises: [
      { title: 'No ads', text: 'No ads, no trackers, no analytics.' },
      { title: 'Works offline', text: 'Everything works offline. Your data stays on your phone.' },
      { title: 'Data sync', text: 'Create an account to protect your data and get it back on a new device.' },
    ],
    questionMeanwhile: 'Any questions in the meantime?',
  },
};

// Barre de traits du minuteur : a = passé, w = instant présent, o = à venir ; majuscule = trait haut.
const timerTicks = 'aaaaAaawoOooooOooooOooooO';

// Hauteur en pixels de chaque mois sur la maquette PC (le téléphone les réduit en CSS).
const monthBarHeights = [108, 92, 133, 126, 86, 87, 72, 84, 63, 115, 84, 111];

// Une case par jour de l'année, colonne par colonne (7 jours) : _ = avant le 1er janvier, 1 = jour actif.
const yearDays =
  '___01001111100111110011110111101000111011011110011011100101111111110101111100111110011111101101111111111011011101111111101110111111000111100111100100111001100100101101011101100110110100010010110001111100101100111000001100100111110001010001100111101101001010000111001101110010011010011100111110111011001011100110111000111011011000011111001100001111101001110111101001111';

function renderActivityIcon(iconPath, size) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${iconPath}"></path></svg>`;
}

function renderTimerTicks() {
  return [...timerTicks]
    .map((tick) => {
      const classes = [];
      if (tick === tick.toUpperCase()) classes.push('is-tall');
      if (tick.toLowerCase() === 'a') classes.push('is-done');
      if (tick === 'w') classes.push('is-now');
      return classes.length > 0 ? `<span class="${classes.join(' ')}"></span>` : '<span></span>';
    })
    .join('');
}

function renderYearDays() {
  return [...yearDays]
    .map((day) => {
      if (day === '_') return '<span class="is-outside"></span>';
      if (day === '1') return '<span class="is-active"></span>';
      return '<span></span>';
    })
    .join('');
}

export function renderHomePage({ lang }) {
  const text = strings[lang];
  const featuredActivity = text.activities[0];
  const lastMonthIndex = text.months.length - 1;

  const modesHtml = text.modes
    .map(
      (mode) => `
      <div class="mode-card">
        <div class="card-label">${mode.label}</div>
        <div class="mode-card__time digits">${mode.time}</div>
        <div class="mode-card__name">${mode.name}</div>
        <div class="mode-card__text">${mode.text}</div>
      </div>`,
    )
    .join('');

  const activitiesHtml = text.activities
    .map(
      (activity) => `
        <div class="activity">
          <span class="icon-tile icon-tile--large">${renderActivityIcon(activity.iconPath, 20)}</span>
          <span class="activity__body">
            <span class="activity__line"><span class="activity__name">${activity.name}</span><span class="digits">${activity.time}</span></span>
            <span class="activity__progress"><span class="progress"><span style="--value: ${activity.progress}%"></span></span><span class="activity__goal${activity.isReached ? ' is-reached' : ''}">${activity.goal}</span></span>
          </span>
        </div>`,
    )
    .join('');

  const monthBarsHtml = text.months
    .map(
      (month, index) =>
        `<div class="bar${index === lastMonthIndex ? ' is-current' : ''}"><span class="bar__fill" style="--height: ${monthBarHeights[index]}"></span><span class="bar__label">${month}</span></div>`,
    )
    .join('');

  const promisesHtml = text.promises
    .map(
      (promise) =>
        `<div class="info-card">${checkIcon}<div><div class="info-card__title">${promise.title}</div><div class="info-card__text">${promise.text}</div></div></div>`,
    )
    .join('\n      ');

  const content = `
<section class="hero">
  <div class="hero__media" aria-hidden="true">
    <img src="/assets/img/hero.webp" srcset="/assets/img/hero-900.webp 900w, /assets/img/hero.webp 1536w" sizes="(min-width: 1024px) 70vw, 100vw" width="1536" height="1024" alt="">
  </div>
  <div class="wrap hero__inner">
    <div class="hero__text">
      <span class="badge">${text.comingSoon}</span>
      <h1 class="hero__title">${text.heroTitle}</h1>
      <p class="hero__lead">${text.heroLead}</p>
      <div class="stores">
        <span class="store-pill">App Store<small>${text.storeSoon}</small></span>
        <span class="store-pill">Google Play<small>${text.storeSoon}</small></span>
      </div>
    </div>
    <div class="hero__device" aria-hidden="true">
      <div class="device-frame">
        <div class="device">
          <div class="device__screen">
            <span class="device__notch"></span>
            <div class="device__activity"><span class="icon-tile">${renderActivityIcon(featuredActivity.iconPath, 15)}</span><span>${featuredActivity.name}</span></div>
            <div class="device__timer">
              <div class="device__session">${text.deviceSession}</div>
              <div class="device__time digits">18:42</div>
              <div class="ticks">${renderTimerTicks()}</div>
              <div class="device__today">${text.deviceTodayOn} <strong>${featuredActivity.name}</strong> · <span class="digits">1h20</span></div>
            </div>
            <div class="device__controls">
              <span class="device__pause"><svg width="22" height="22" viewBox="0 0 24 24" fill="#FFFFFF"><rect x="6" y="4.5" width="4.2" height="15" rx="1"></rect><rect x="13.8" y="4.5" width="4.2" height="15" rx="1"></rect></svg></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="home-section home-section--first" id="features">
  <div class="wrap">
    <div class="eyebrow">${text.modesEyebrow}</div>
    <h2 class="section-title">${text.modesTitle}</h2>
    <div class="mode-grid">${modesHtml}
    </div>
  </div>
</section>

<section class="home-section">
  <div class="wrap split">
    <div class="split__text">
      <div class="eyebrow">${text.habitsEyebrow}</div>
      <h2 class="section-title">${text.habitsTitle}</h2>
      <p class="section-lead">${text.habitsLead}</p>
    </div>
    <div class="split__visual" aria-hidden="true">
      <div class="panel">
        <div class="activity-list__head"><span class="card-label">${text.thisWeek}</span><span>${text.activityCount}</span></div>${activitiesHtml}
      </div>
    </div>
  </div>
</section>

<section class="home-section">
  <div class="wrap split split--reverse">
    <div class="split__text">
      <div class="eyebrow">${text.statsEyebrow}</div>
      <h2 class="section-title">${text.statsTitle}</h2>
      <p class="section-lead">${text.statsLead}</p>
    </div>
    <div class="split__visual" aria-hidden="true">
      <div class="panel stats-card">
        <div class="card-label">${text.totalFocus}</div>
        <div class="stats-card__total digits">395h 21m</div>
        <div class="card-label stats-card__by-month">${text.byMonth}</div>
        <div class="bars">${monthBarsHtml}</div>
        <div class="active-days">
          <div class="active-days__head"><span class="active-days__title">${text.activeDays}</span><span><span class="active-days__count digits">226</span><span class="active-days__total">${text.activeDaysOutOf}</span></span></div>
          <div class="year-grid">${renderYearDays()}</div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="home-section home-section--promises">
  <div class="wrap">
    <div class="info-grid info-grid--three">
      ${promisesHtml}
    </div>
  </div>
</section>

<section class="cta">
  <div class="wrap">
    <div class="cta__card">
      <img src="/assets/img/icon-144.png" width="72" height="72" alt="">
      <h2>${text.comingSoon}</h2>
      <p>${text.questionMeanwhile} <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a></p>
    </div>
  </div>
</section>`;

  return renderPage({
    lang,
    routeKey: 'home',
    title: text.pageTitle,
    description: text.heroLead,
    isHome: true,
    content,
  });
}
