import { PORTFOLIO_DATA } from '../data/portfolio.data.js';

/**
 * @layer Presentation Layer - Desktop Writing & Journey Dedicated Views
 */
export function renderWritingView() {
  const { writing } = PORTFOLIO_DATA;

  const topicsHtml = writing.featuredCard.topics
    .map(
      (topic) => `
      <span class="px-3 py-1 text-xs font-display tracking-wider border border-amethyst/30 bg-obsidian/60 text-amethyst-light">
        ◆ ${topic}
      </span>
    `
    )
    .join('');

  return `
    <!-- III. YAZILAR BÖLÜMÜ -->
    <section id="writing" class="pt-28 pb-24 px-5 sm:px-8 max-w-6xl mx-auto min-h-[calc(100vh-140px)] flex flex-col justify-center">
      <div class="mb-10">
        <div class="flex items-center gap-4">
          <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
            ${writing.numeral}
          </span>
          <h2 class="font-gothic text-4xl sm:text-5xl text-amethyst-bright font-normal">
            ${writing.title}
          </h2>
          <div class="flex-1 h-[1px] bg-gradient-to-r from-amethyst-dark to-transparent"></div>
        </div>
        <p class="mt-3 font-serif italic text-lg sm:text-xl text-amethyst-muted">
          ${writing.subtitle}
        </p>
      </div>

      <!-- Medium Vitrin Kartı -->
      <div class="gothic-card p-8 sm:p-10 relative overflow-hidden">
        <span class="absolute -bottom-6 right-6 font-gothic text-[120px] text-amethyst/10 select-none pointer-events-none">
          M
        </span>

        <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-8 space-y-4">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded bg-amethyst/15 border border-amethyst/35 text-xs font-display tracking-widest uppercase text-amethyst-light">
              <span>✎ ${writing.featuredCard.badge}</span>
              <span class="text-amethyst-muted">|</span>
              <span class="font-sans normal-case">${writing.handle}</span>
            </div>

            <h3 class="font-display text-2xl sm:text-3xl text-amethyst-bright">
              ${writing.featuredCard.title}
            </h3>

            <p class="font-sans text-sm sm:text-base text-parchment/85 leading-relaxed max-w-2xl">
              ${writing.featuredCard.description}
            </p>

            <div class="pt-2 flex flex-wrap gap-2">
              ${topicsHtml}
            </div>
          </div>

          <div class="lg:col-span-4 flex lg:justify-end">
            <a
              href="${writing.profileUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="gothic-btn-primary w-full sm:w-auto text-center"
            >
              <span>${writing.featuredCard.ctaLabel}</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderJourneyView() {
  const { journey } = PORTFOLIO_DATA;

  const expHtml = journey.experience
    .map(
      (exp) => `
      <div class="relative pl-8 pb-4">
        <span class="absolute left-0 top-6 w-3.5 h-3.5 rotate-45 bg-obsidian border-2 border-amethyst shadow-glow"></span>
        <div class="gothic-card p-6 sm:p-7">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="font-display text-xs tracking-[0.18em] uppercase text-amethyst">
              ${exp.period}
            </span>
            <span class="px-2.5 py-0.5 rounded text-xs font-sans font-medium bg-amethyst/20 border border-amethyst/40 text-amethyst-bright">
              ${exp.badge}
            </span>
          </div>
          <h4 class="font-display text-lg sm:text-xl text-amethyst-bright mb-1">
            ${exp.role}
          </h4>
          <p class="font-serif italic text-base sm:text-lg text-amethyst-light mb-3">
            ${exp.organization}
          </p>
          <p class="font-sans text-sm text-parchment/80 leading-relaxed mb-4">
            ${exp.description}
          </p>
          <div class="flex flex-wrap gap-2">
            ${exp.skills
              .map(
                (s) =>
                  `<span class="px-2.5 py-0.5 text-[11px] font-sans bg-sanctum border border-amethyst/25 text-amethyst-muted">${s}</span>`
              )
              .join('')}
          </div>
        </div>
      </div>
    `
    )
    .join('');

  const eduHtml = journey.education
    .map(
      (edu) => `
      <div class="relative pl-8 pb-4">
        <span class="absolute left-0 top-6 w-3.5 h-3.5 rotate-45 bg-obsidian border-2 border-amethyst-light shadow-glow"></span>
        <div class="gothic-card p-6 sm:p-7">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="font-display text-xs tracking-[0.18em] uppercase text-amethyst">
              ${edu.period}
            </span>
            <span class="px-2.5 py-0.5 rounded text-xs font-sans font-medium bg-sanctum border border-amethyst/35 text-amethyst-light">
              ${edu.badge}
            </span>
          </div>
          <h4 class="font-display text-lg sm:text-xl text-amethyst-bright mb-1">
            ${edu.degree}
          </h4>
          <p class="font-serif italic text-base sm:text-lg text-amethyst-light mb-3">
            ${edu.institution}
          </p>
          <p class="font-sans text-sm text-parchment/80 leading-relaxed mb-4">
            ${edu.description}
          </p>
          <div class="flex flex-wrap gap-2">
            ${edu.skills
              .map(
                (s) =>
                  `<span class="px-2.5 py-0.5 text-[11px] font-sans bg-sanctum border border-amethyst/25 text-amethyst-muted">${s}</span>`
              )
              .join('')}
          </div>
        </div>
      </div>
    `
    )
    .join('');

  return `
    <!-- IV. DENEYİM & EĞİTİM ZAMAN ÇİZELGESİ -->
    <section id="journey" class="pt-28 pb-24 px-5 sm:px-8 max-w-6xl mx-auto min-h-[calc(100vh-140px)] flex flex-col justify-center">
      <div class="mb-12">
        <div class="flex items-center gap-4">
          <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
            ${journey.numeral}
          </span>
          <h2 class="font-gothic text-4xl sm:text-5xl text-amethyst-bright font-normal">
            ${journey.title}
          </h2>
          <div class="flex-1 h-[1px] bg-gradient-to-r from-amethyst-dark to-transparent"></div>
        </div>
        <p class="mt-3 font-serif italic text-lg sm:text-xl text-amethyst-muted">
          ${journey.subtitle}
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <!-- Deneyim Sütunu -->
        <div>
          <div class="flex items-center gap-3 mb-6">
            <span class="text-amethyst text-lg">✦</span>
            <h3 class="font-display text-base tracking-[0.2em] uppercase text-amethyst-light">
              Topluluk & Deneyim
            </h3>
          </div>
          <div class="relative before:content-[''] before:absolute before:left-[6px] before:top-6 before:bottom-4 before:w-[1px] before:bg-gradient-to-b before:from-amethyst before:to-transparent">
            ${expHtml}
          </div>
        </div>

        <!-- Eğitim Sütunu -->
        <div>
          <div class="flex items-center gap-3 mb-6">
            <span class="text-amethyst text-lg">❖</span>
            <h3 class="font-display text-base tracking-[0.2em] uppercase text-amethyst-light">
              Akademik Eğitim
            </h3>
          </div>
          <div class="relative before:content-[''] before:absolute before:left-[6px] before:top-6 before:bottom-4 before:w-[1px] before:bg-gradient-to-b before:from-amethyst-light before:to-transparent">
            ${eduHtml}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderWritingAndJourney() {
  return `
    ${renderWritingView()}
    ${renderJourneyView()}
  `;
}
