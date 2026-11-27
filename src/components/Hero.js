import { PORTFOLIO_DATA } from '../data/portfolio.data.js';

function renderCornerFiligreeSvg(positionClass) {
  return `
    <svg
      class="hero-corner-ornament ${positionClass}"
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <!-- Dış Gotik Sivri Kemer ve Kıvrımlı Filigran Dalı -->
      <path
        d="M2 74 V18 C2 8 8 2 18 2 H74"
        stroke="#783F97"
        stroke-width="1.6"
        stroke-linecap="round"
      />
      <!-- İç İnce Çift Çizgi Kemer -->
      <path
        d="M9 58 V22 C9 14 14 9 22 9 H58"
        stroke="rgba(216, 180, 254, 0.55)"
        stroke-width="1"
        stroke-linecap="round"
      />
      <!-- Köşe Victoria/Gotik Sarmal Kıvrımları (Scrollwork Tendrils) -->
      <path
        d="M2 38 C14 38 22 30 22 20 C22 13 16 10 12 14 C8 18 12 25 19 25 C29 25 36 16 38 2"
        stroke="rgba(216, 180, 254, 0.72)"
        stroke-width="1.25"
        stroke-linecap="round"
      />
      <path
        d="M20 9 C26 19 35 23 45 20 C51 18 52 12 47 10 C42 8 38 13 41 18"
        stroke="#783F97"
        stroke-width="1.15"
        stroke-linecap="round"
      />
      <path
        d="M9 20 C19 26 23 35 20 45 C18 51 12 52 10 47 C8 42 13 38 18 41"
        stroke="#783F97"
        stroke-width="1.15"
        stroke-linecap="round"
      />
      <!-- Köşe Elmas & Yaprak Rozeti -->
      <path
        d="M6 6 L14 9 L11 11 L9 14 Z"
        fill="rgba(216, 180, 254, 0.8)"
      />
      <circle cx="29" cy="29" r="1.8" fill="rgba(216, 180, 254, 0.65)" />
      <circle cx="52" cy="9" r="1.4" fill="#783F97" />
      <circle cx="9" cy="52" r="1.4" fill="#783F97" />
    </svg>
  `;
}

function renderEdgeCrestSvg(positionClass) {
  return `
    <svg
      class="hero-edge-crest ${positionClass}"
      viewBox="0 0 220 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4 14 H68 C80 14 86 5 94 5 C100 5 103 11 98 14 C94 16 89 12 92 8"
        stroke="#783F97"
        stroke-width="1.2"
        stroke-linecap="round"
      />
      <path
        d="M216 14 H152 C140 14 134 5 126 5 C120 5 117 11 122 14 C126 16 131 12 128 8"
        stroke="#783F97"
        stroke-width="1.2"
        stroke-linecap="round"
      />
      <path
        d="M74 14 C86 14 92 22 101 20 C106 19 108 15 110 14 C112 15 114 19 119 20 C128 22 134 14 146 14"
        stroke="rgba(216, 180, 254, 0.6)"
        stroke-width="1.1"
        stroke-linecap="round"
      />
      <path
        d="M110 3 L115 14 L110 25 L105 14 Z"
        fill="#783F97"
        stroke="rgba(216, 180, 254, 0.85)"
        stroke-width="1"
      />
      <circle cx="110" cy="14" r="2" fill="#f5eef8" />
      <circle cx="56" cy="14" r="1.6" fill="rgba(216, 180, 254, 0.65)" />
      <circle cx="164" cy="14" r="1.6" fill="rgba(216, 180, 254, 0.65)" />
    </svg>
  `;
}

/**
 * @layer Presentation Layer - Hero Section (Karşılama Katmanı)
 */
export function renderHero() {
  const { hero } = PORTFOLIO_DATA;

  return `
    <section
      id="home"
      class="relative min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-24 pb-16 overflow-hidden"
    >
      <!-- Paralaks Ay ve Genişletilmiş Arka Plan Gotik Kemer -->
      <div id="moon" class="gothic-moon absolute top-[11vh] pointer-events-none"></div>
      <div class="gothic-arch absolute bottom-0 pointer-events-none"></div>

      <!-- Genişletilmiş Gotik Filigran İşlemeli Ana Çerçeve -->
      <div class="hero-gothic-frame relative z-10 flex flex-col items-center">
        <!-- 4 Köşe Gotik Filigran Kıvrımları (Pointer-Events None) -->
        ${renderCornerFiligreeSvg('hero-corner-tl')}
        ${renderCornerFiligreeSvg('hero-corner-tr')}
        ${renderCornerFiligreeSvg('hero-corner-bl')}
        ${renderCornerFiligreeSvg('hero-corner-br')}

        <!-- Üst ve Alt Kenar Orta Gotik Arma Kıvrımları -->
        ${renderEdgeCrestSvg('hero-crest-top')}
        ${renderEdgeCrestSvg('hero-crest-bottom')}

        <!-- Üst Başlık -->
        <p class="font-display text-xs sm:text-sm text-amethyst-light tracking-[0.45em] uppercase mb-2">
          ${hero.subtitle}
        </p>

        <!-- Ana Gotik Başlık -->
        <h1
          class="font-gothic text-7xl sm:text-8xl md:text-9xl text-amethyst-bright leading-none my-2 select-none"
          style="text-shadow: 0 3px 0 #4a255f, 0 0 45px rgba(120, 63, 151, 0.45);"
        >
          ${hero.title}
        </h1>

        <!-- Gotik Süsleme -->
        <div class="flex items-center justify-center gap-4 text-amethyst my-5" aria-hidden="true">
          <span class="w-20 sm:w-28 h-[1px] bg-gradient-to-r from-transparent to-amethyst"></span>
          <span class="text-sm tracking-[0.4em] text-amethyst-light">✦ ❖ ✦</span>
          <span class="w-20 sm:w-28 h-[1px] bg-gradient-to-l from-transparent to-amethyst"></span>
        </div>

        <!-- Slogan -->
        <p class="font-serif italic text-xl sm:text-2xl text-parchment/95 max-w-2xl leading-relaxed">
          “${hero.tagline}”
        </p>

        <!-- Aksiyon Butonları -->
        <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a href="${hero.primaryCta.href}" data-nav-link="projects" class="gothic-btn-primary">
            <span>${hero.primaryCta.label}</span>
            <span aria-hidden="true">→</span>
          </a>
          <a href="${hero.secondaryCta.href}" data-nav-link="contact" class="gothic-btn-secondary">
            <span>${hero.secondaryCta.label}</span>
          </a>
        </div>

        <!-- Kutusuz, Zarif Akademik & Topluluk Alt Başlığı (Geniş Çerçeve İçinde Tek/Dengeli Satır) -->
        <p class="mt-9 pt-6 w-full max-w-3xl border-t border-amethyst/25 font-display text-xs sm:text-[13px] tracking-[0.18em] uppercase text-amethyst-light/95 leading-relaxed">
          ${hero.badge}
        </p>

        <!-- Yükseltilmiş Gotik "Keşfet" CTA Butonu (Hakkımda Görünümüne Doğrudan Geçiş) -->
        <div class="mt-7">
          <a
            href="#about"
            data-nav-link="about"
            class="group inline-flex items-center justify-center gap-3.5 px-10 py-4 rounded-sm bg-gradient-to-r from-sanctum/95 via-amethyst/25 to-sanctum/95 hover:from-amethyst/25 hover:via-amethyst/40 hover:to-amethyst/25 border border-amethyst hover:border-amethyst-bright text-amethyst-bright font-display text-sm sm:text-base tracking-[0.28em] uppercase shadow-glow hover:shadow-glow-lg transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.99]"
          >
            <span class="text-amethyst-light group-hover:rotate-45 transition-transform duration-300">✦</span>
            <span>Keşfet</span>
            <span class="text-amethyst-light group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
        </div>
      </div>
    </section>
  `;
}
