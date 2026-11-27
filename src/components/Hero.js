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
        <!-- Üst Başlık -->
        <p class="font-display text-xs sm:text-sm text-amethyst tracking-[0.45em] uppercase mb-2">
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

        <!-- Kutusuz, Zarif Akademik & Topluluk Alt Başlığı -->
        <p class="mt-10 pt-6 border-t border-amethyst/20 font-display text-xs sm:text-[13px] tracking-[0.2em] uppercase text-amethyst-light/90 leading-relaxed max-w-2xl">
          ${hero.badge}
        </p>

        <!-- Yükseltilmiş Gotik "Keşfet" CTA Butonu (Hakkımda Görünümüne Doğrudan Geçiş) -->
        <div class="mt-8">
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
