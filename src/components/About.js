import { PORTFOLIO_DATA } from '../data/portfolio.data.js';

/**
 * @layer Presentation Layer - Desktop About & Skills Views
 * - renderAboutSection: Başlangıç (Home) görünümünde Hero'nun hemen altında yer alan Hakkımda (Biyografi, Portre & İstatistikler) bölümü.
 * - renderSkillsView: Üst menüden "Yetkinlikler" seçildiğinde bağımsız sayfa görünümü olarak açılan Yetkinlik & Teknoloji Matrisi.
 */
function renderPortraitFiligree() {
  return `
    <!-- Üst Kemer Tacı Gotik Filigran İşlemesi -->
    <svg
      class="portrait-filigree portrait-filigree-crown"
      viewBox="0 0 260 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        class="filigree-stroke-primary"
        d="M12 134 C12 62 64 14 130 14 C196 14 248 62 248 134"
        stroke="currentColor"
        stroke-width="1.4"
        stroke-linecap="round"
      />
      <path
        class="filigree-stroke-secondary"
        d="M84 18 C98 6 114 4 130 14 C146 4 162 6 176 18"
        stroke="currentColor"
        stroke-width="1.35"
        stroke-linecap="round"
      />
      <path
        class="filigree-stroke-secondary"
        d="M52 40 C42 28 52 16 64 22 C72 26 68 36 60 35"
        stroke="currentColor"
        stroke-width="1.2"
        stroke-linecap="round"
      />
      <path
        class="filigree-stroke-secondary"
        d="M208 40 C218 28 208 16 196 22 C188 26 192 36 200 35"
        stroke="currentColor"
        stroke-width="1.2"
        stroke-linecap="round"
      />
      <path
        class="filigree-fill-accent"
        d="M130 1 L135 12 L130 22 L125 12 Z"
        fill="currentColor"
      />
      <circle class="filigree-fill-accent" cx="102" cy="15" r="1.8" fill="currentColor" />
      <circle class="filigree-fill-accent" cx="158" cy="15" r="1.8" fill="currentColor" />
    </svg>

    <!-- Sol Alt Köşe Gotik Filigran Kıvrımı -->
    <svg
      class="portrait-filigree portrait-filigree-bl"
      viewBox="0 0 72 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        class="filigree-stroke-primary"
        d="M4 10 V54 C4 63 9 68 18 68 H62"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <path
        class="filigree-stroke-secondary"
        d="M4 34 C14 34 20 42 20 50 C20 56 14 58 11 54 C8 50 12 44 18 45 C26 46 32 54 34 68"
        stroke="currentColor"
        stroke-width="1.25"
        stroke-linecap="round"
      />
      <circle class="filigree-fill-accent" cx="24" cy="48" r="1.7" fill="currentColor" />
    </svg>

    <!-- Sağ Alt Köşe Gotik Filigran Kıvrımı -->
    <svg
      class="portrait-filigree portrait-filigree-br"
      viewBox="0 0 72 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        class="filigree-stroke-primary"
        d="M4 10 V54 C4 63 9 68 18 68 H62"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <path
        class="filigree-stroke-secondary"
        d="M4 34 C14 34 20 42 20 50 C20 56 14 58 11 54 C8 50 12 44 18 45 C26 46 32 54 34 68"
        stroke="currentColor"
        stroke-width="1.25"
        stroke-linecap="round"
      />
      <circle class="filigree-fill-accent" cx="24" cy="48" r="1.7" fill="currentColor" />
    </svg>
  `;
}

export function renderAboutSection() {
  const { about } = PORTFOLIO_DATA;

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

  return `
    <section id="about" class="pt-28 pb-24 px-5 sm:px-8 max-w-6xl mx-auto min-h-[calc(100vh-140px)] flex flex-col justify-center">
      <!-- Bölüm Başlığı -->
      <div class="mb-12">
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
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <!-- Portre Çerçevesi ve Gotik Filigran Hover Parlaması -->
        <div class="lg:col-span-4 flex flex-col items-center">
          <div class="portrait-wrapper relative p-2.5 flex items-center justify-center group">
            ${renderPortraitFiligree()}
            <div class="portrait-frame relative w-60 h-80 sm:w-64 sm:h-84 bg-gradient-to-b from-sanctum to-obsidian overflow-hidden">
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
    </section>
  `;
}

export function renderSkillsView(state) {
  const { skills } = PORTFOLIO_DATA;

  const filteredSkills =
    state.skillCategory === 'all'
      ? skills.items
      : skills.items.filter((item) => item.category === state.skillCategory);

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
      <div class="gothic-card p-5 flex items-center justify-between gap-3">
        <h4 class="font-display text-sm tracking-[0.1em] uppercase text-amethyst-bright flex items-center gap-2.5">
          <span class="text-amethyst text-xs">◆</span>
          <span>${sk.name}</span>
        </h4>
        <span class="px-3 py-1 text-[11px] font-sans rounded bg-amethyst/15 border border-amethyst/30 text-amethyst-light shrink-0">
          ${sk.tag}
        </span>
      </div>
    `
    )
    .join('');

  return `
    <section id="skills" class="pt-28 pb-24 px-5 sm:px-8 max-w-6xl mx-auto min-h-[calc(100vh-140px)] flex flex-col justify-center">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div class="flex-1">
          <div class="flex items-center gap-4">
            <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
              II
            </span>
            <h2 class="font-gothic text-4xl sm:text-5xl text-amethyst-bright font-normal">
              Yetkinlik & Teknoloji Matrisi
            </h2>
            <div class="flex-1 h-[1px] bg-gradient-to-r from-amethyst-dark to-transparent"></div>
          </div>
          <p class="mt-3 font-serif italic text-lg sm:text-xl text-amethyst-muted">
            Sosyal liderlik becerileri ile mühendislik odağının dengeli birleşimi.
          </p>
        </div>

        <div class="flex flex-wrap gap-2">
          ${filterButtonsHtml}
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${skillsGridHtml}
      </div>
    </section>
  `;
}

export function renderAbout(state) {
  return `
    ${renderAboutSection(state)}
    ${renderSkillsView(state)}
  `;
}
