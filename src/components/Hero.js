import { PORTFOLIO_DATA } from '../data/portfolio.data.js';

/**
 * @layer Presentation Layer - Hero Section (Karşılama Katmanı)
 */
export function renderHero() {
  const { hero } = PORTFOLIO_DATA;

  return `
    <section
      id="home"
      class="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-16 overflow-hidden"
    >
      <!-- Paralaks Ay ve Gotik Kemer -->
      <div id="moon" class="gothic-moon absolute top-[13vh] pointer-events-none"></div>
      <div class="gothic-arch absolute bottom-0 pointer-events-none"></div>

      <!-- İçerik Katmanı -->
      <div class="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
        <!-- Durum Rozeti -->
        <div class="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-sanctum/80 border border-amethyst/30 backdrop-blur-md">
          <span class="w-1.5 h-1.5 rounded-full bg-amethyst-light animate-ping"></span>
          <span class="text-xs font-sans text-parchment/90 tracking-wide">${hero.badge}</span>
        </div>

        <!-- Üst Başlık -->
        <p class="font-display text-xs sm:text-sm text-amethyst tracking-[0.45em] uppercase mb-2">
          ${hero.subtitle}
        </p>

        <!-- Ana Gotik Başlık -->
        <h1
          class="font-gothic text-7xl sm:text-8xl md:text-9xl text-amethyst-bright leading-none my-2 select-none"
          style="text-shadow: 0 3px 0 #4a3a68, 0 0 45px rgba(157, 134, 194, 0.35);"
        >
          ${hero.title}
        </h1>

        <!-- Gotik Süsleme -->
        <div class="flex items-center justify-center gap-4 text-amethyst my-5" aria-hidden="true">
          <span class="w-20 sm:w-28 h-[1px] bg-gradient-to-r from-transparent to-amethyst"></span>
          <span class="text-sm tracking-[0.4em]">✦ ❖ ✦</span>
          <span class="w-20 sm:w-28 h-[1px] bg-gradient-to-l from-transparent to-amethyst"></span>
        </div>

        <!-- Slogan -->
        <p class="font-serif italic text-xl sm:text-2xl text-parchment/90 max-w-xl leading-relaxed">
          “${hero.tagline}”
        </p>

        <!-- Aksiyon Butonları -->
        <div class="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a href="${hero.primaryCta.href}" data-nav-link="projects" class="gothic-btn-primary">
            <span>${hero.primaryCta.label}</span>
            <span aria-hidden="true">→</span>
          </a>
          <a href="${hero.secondaryCta.href}" data-nav-link="contact" class="gothic-btn-secondary">
            <span>${hero.secondaryCta.label}</span>
          </a>
        </div>

        <!-- Hızlı Erişim Etiketleri -->
        <div class="mt-12 grid grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-amethyst/15 text-center">
          <div>
            <span class="block font-display text-xs text-amethyst-light tracking-widest uppercase">Mimari</span>
            <span class="text-xs text-amethyst-muted">Katmanlı Yapı & Tailwind</span>
          </div>
          <div>
            <span class="block font-display text-xs text-amethyst-light tracking-widest uppercase">Topluluk</span>
            <span class="text-xs text-amethyst-muted">HSD Core Team Üyesi</span>
          </div>
          <div>
            <span class="block font-display text-xs text-amethyst-light tracking-widest uppercase">Başarı</span>
            <span class="text-xs text-amethyst-muted">National Quality Label</span>
          </div>
        </div>
      </div>

      <!-- Kaydırma İpucu -->
      <a
        href="#about"
        class="absolute bottom-6 font-display text-[11px] text-amethyst tracking-[0.3em] uppercase animate-float-slow hover:text-amethyst-bright transition-colors"
      >
        Keşfet ▾
      </a>
    </section>
  `;
}
