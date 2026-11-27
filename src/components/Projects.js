import { PORTFOLIO_DATA } from '../data/portfolio.data.js';

/**
 * @layer Presentation Layer - Projects Section (Projeler ve Filtreleme Katmanı)
 */
export function renderProjects(state) {
  const { projects } = PORTFOLIO_DATA;

  const filteredProjects =
    state.projectCategory === 'all'
      ? projects.items
      : projects.items.filter((item) => item.category === state.projectCategory);

  const categoryButtonsHtml = projects.categories
    .map((cat) => {
      const active = state.projectCategory === cat.id;
      return `
        <button
          type="button"
          data-project-filter="${cat.id}"
          class="filter-pill ${active ? 'filter-pill-active' : 'filter-pill-idle'}"
        >
          ${cat.label}
        </button>
      `;
    })
    .join('');

  const cardsHtml = filteredProjects
    .map((proj) => {
      const tagsHtml = proj.tags
        .map(
          (tag) => `
          <span class="px-2.5 py-1 text-[11px] font-display tracking-wider border border-amethyst/30 bg-sanctum/70 text-amethyst-light">
            ${tag}
          </span>
        `
        )
        .join('');

      const achievementsHtml = (proj.achievements || [])
        .map(
          (ach) => `
          <li class="flex items-start gap-2 text-xs sm:text-sm text-parchment/80 font-sans">
            <span class="text-amethyst mt-0.5">✦</span>
            <span>${ach}</span>
          </li>
        `
        )
        .join('');

      return `
        <article class="gothic-card p-7 flex flex-col justify-between group">
          <!-- Arka Plan Romen Rakamı -->
          <span class="absolute top-4 right-6 font-gothic text-5xl text-amethyst/15 group-hover:text-amethyst/30 transition-colors select-none">
            ${proj.numeral}
          </span>

          <div>
            <!-- Üst Kategori & Ödül Rozeti -->
            <div class="flex flex-wrap items-center gap-2 mb-3 pr-10">
              <span class="font-display text-[10px] tracking-[0.18em] uppercase text-amethyst-muted">
                ${proj.categoryLabel}
              </span>
              ${
                proj.badge
                  ? `
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-sans font-medium bg-amethyst/20 border border-amethyst/45 text-amethyst-bright">
                  ★ ${proj.badge}
                </span>
              `
                  : ''
              }
            </div>

            <!-- Proje Başlığı -->
            <h3 class="font-display text-xl sm:text-2xl text-amethyst-bright tracking-wide mb-3 group-hover:text-amethyst-light transition-colors">
              ${proj.title}
            </h3>

            <!-- Özet -->
            <p class="font-sans text-sm sm:text-[15px] text-parchment/85 leading-relaxed mb-4">
              ${proj.summary}
            </p>

            <!-- Kazanımlar Listesi -->
            <ul class="space-y-1.5 mb-6 border-l-2 border-amethyst/30 pl-3.5">
              ${achievementsHtml}
            </ul>
          </div>

          <div>
            <!-- Etiketler -->
            <div class="flex flex-wrap gap-2 mb-6">
              ${tagsHtml}
            </div>

            <!-- Aksiyon Çubuğu -->
            <div class="pt-4 border-t border-amethyst/15 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                data-open-project="${proj.id}"
                class="font-display text-xs tracking-[0.18em] uppercase text-amethyst-light hover:text-amethyst-bright inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Detayları İncele</span>
                <span>✦</span>
              </button>

              ${
                proj.link
                  ? `
                <a
                  href="${proj.link}"
                  ${proj.link.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}
                  class="px-3.5 py-1.5 bg-amethyst/15 hover:bg-amethyst/30 border border-amethyst/40 text-amethyst-bright font-display text-[11px] tracking-[0.16em] uppercase transition-all"
                >
                  ${proj.linkLabel || 'Projeyi Gör'} →
                </a>
              `
                  : ''
              }
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  return `
    <section id="projects" class="py-24 px-5 sm:px-8 max-w-6xl mx-auto">
      <!-- Başlık ve Filtreler -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div class="flex-1">
          <div class="flex items-center gap-4">
            <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
              ${projects.numeral}
            </span>
            <h2 class="font-gothic text-4xl sm:text-5xl text-amethyst-bright font-normal">
              ${projects.title}
            </h2>
            <div class="flex-1 h-[1px] bg-gradient-to-r from-amethyst-dark to-transparent"></div>
          </div>
          <p class="mt-3 font-serif italic text-lg sm:text-xl text-amethyst-muted">
            ${projects.subtitle}
          </p>
        </div>

        <!-- Kategori Sekmeleri -->
        <div class="flex flex-wrap gap-2">
          ${categoryButtonsHtml}
        </div>
      </div>

      <!-- Proje Kartları Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-7">
        ${cardsHtml}
      </div>
    </section>
  `;
}
