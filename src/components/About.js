import { PORTFOLIO_DATA } from '../data/portfolio.data.js';

/**
 * @layer Presentation Layer - About & Skills Section (Hakkımda ve Yetkinlik Matrisi Katmanı)
 */
export function renderAbout(state) {
  const { about, skills } = PORTFOLIO_DATA;

  const filteredSkills =
    state.skillCategory === 'all'
      ? skills.items
      : skills.items.filter((item) => item.category === state.skillCategory);

  const paragraphsHtml = about.paragraphs
    .map(
      (p) => `
      <p class="text-parchment/90 font-sans text-base sm:text-[17px] leading-relaxed">
        ${p}
      </p>
    `
    )
    .join('');

  const highlightsHtml = about.highlights
    .map(
      (h) => `
      <div class="p-3.5 rounded bg-sanctum/70 border border-amethyst/20 flex flex-col justify-between">
        <span class="font-display text-[10px] tracking-[0.18em] uppercase text-amethyst">${h.label}</span>
        <span class="mt-1 font-sans text-xs sm:text-sm font-medium text-amethyst-bright">${h.value}</span>
      </div>
    `
    )
    .join('');

  const statsHtml = about.stats
    .map(
      (st) => `
      <div class="gothic-card p-5 text-center">
        <b class="block font-display text-2xl sm:text-3xl text-amethyst-light">${st.value}</b>
        <span class="mt-1 block font-display text-[11px] tracking-[0.16em] uppercase text-amethyst-bright">
          ${st.label}
        </span>
        <span class="mt-1 block font-sans text-xs text-amethyst-muted">${st.detail}</span>
      </div>
    `
    )
    .join('');

  const filterButtonsHtml = skills.categories
    .map((cat) => {
      const active = state.skillCategory === cat.id;
      return `
        <button
          type="button"
          data-skill-filter="${cat.id}"
          class="filter-pill ${active ? 'filter-pill-active' : 'filter-pill-idle'}"
        >
          ${cat.label}
        </button>
      `;
    })
    .join('');

  const skillsGridHtml = filteredSkills
    .map(
      (sk) => `
      <div class="gothic-card p-5 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-2 mb-2">
            <h4 class="font-display text-sm tracking-[0.1em] uppercase text-amethyst-bright flex items-center gap-2">
              <span class="text-amethyst text-xs">◆</span>
              ${sk.name}
            </h4>
            <span class="px-2.5 py-0.5 text-[11px] font-sans rounded bg-amethyst/15 border border-amethyst/30 text-amethyst-light">
              ${sk.tag}
            </span>
          </div>
          <p class="font-sans text-xs sm:text-sm text-parchment/75 leading-relaxed mb-4">
            ${sk.description}
          </p>
        </div>
        <div>
          <div class="flex items-center justify-between text-[11px] font-sans text-amethyst-muted mb-1.5">
            <span>Yetkinlik Odağı</span>
            <span class="text-amethyst-light font-medium">%${sk.level}</span>
          </div>
          <div class="h-1.5 w-full bg-sanctum rounded-full overflow-hidden border border-amethyst/15">
            <div
              class="h-full bg-gradient-to-r from-amethyst-dark via-amethyst to-amethyst-light rounded-full transition-all duration-1000"
              style="width: ${sk.level}%"
            ></div>
          </div>
        </div>
      </div>
    `
    )
    .join('');

  return `
    <section id="about" class="py-24 px-5 sm:px-8 max-w-6xl mx-auto">
      <!-- Bölüm Başlığı -->
      <div class="rv in mb-12">
        <div class="flex items-center gap-4">
          <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
            ${about.numeral}
          </span>
          <h2 class="font-gothic text-4xl sm:text-5xl text-amethyst-bright font-normal">
            ${about.title}
          </h2>
          <div class="flex-1 h-[1px] bg-gradient-to-r from-amethyst-dark to-transparent"></div>
        </div>
        <p class="mt-3 font-serif italic text-lg sm:text-xl text-amethyst-muted">
          ${about.subtitle}
        </p>
      </div>

      <!-- Biyografi & Portre Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
        <!-- Portre Çerçevesi -->
        <div class="lg:col-span-4 flex flex-col items-center">
          <div class="portrait-frame relative w-60 h-80 sm:w-64 sm:h-84 border border-amethyst bg-gradient-to-b from-sanctum to-obsidian overflow-hidden shadow-glow group">
            <img
              src="${about.avatar}"
              alt="${about.avatarAlt}"
              class="w-full h-full object-cover object-[47%_30%] saturate-[0.92] contrast-[1.04] group-hover:scale-105 transition-transform duration-700"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';"
            />
            <div class="hidden w-full h-full place-items-center font-gothic text-7xl text-amethyst">
              S
            </div>
          </div>
          <div class="mt-3 text-center">
            <span class="font-display text-xs tracking-[0.22em] uppercase text-amethyst-light">
              Simurg · İrem Naz Aytar
            </span>
          </div>
        </div>

        <!-- Hikaye ve Öne Çıkanlar -->
        <div class="lg:col-span-8 space-y-6">
          <div class="gothic-card p-6 sm:p-8 space-y-4">
            ${paragraphsHtml}
            <div class="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-amethyst/15">
              ${highlightsHtml}
            </div>
          </div>

          <!-- İstatistik Kartları -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
            ${statsHtml}
          </div>
        </div>
      </div>

      <!-- Yetkinlikler & Beceriler Matrisi -->
      <div class="mt-16 pt-10 border-t border-amethyst/15">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h3 class="font-display text-lg tracking-[0.15em] uppercase text-amethyst-bright">
              Yetkinlik & Teknoloji Matrisi
            </h3>
            <p class="font-sans text-xs sm:text-sm text-amethyst-muted mt-1">
              Sosyal liderlik becerileri ile yazılım mühendisliği araçlarının dengeli birleşimi.
            </p>
          </div>
          <div class="flex flex-wrap gap-2">
            ${filterButtonsHtml}
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          ${skillsGridHtml}
        </div>
      </div>
    </section>
  `;
}
