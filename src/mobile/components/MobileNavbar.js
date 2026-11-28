import { THEME_CONFIG } from '../../config/theme.config.js';

/**
 * @layer Mobile Presentation Layer - Navbar (Mobil Üst Navigasyon Katmanı)
 * Atmosfer ve Mimari butonları olmadan, dikey kaydırma (scrollIntoView) uyumlu mobil menü.
 */
export function renderNavbar(state) {
  const mobileLinks = THEME_CONFIG.navigation
    .map((item) => {
      const isActive = state.activeSection === item.id;
      return `
        <a
          href="#${item.id}"
          data-mobile-nav="${item.id}"
          class="flex items-center justify-between px-4 py-3 rounded border transition-all ${
            isActive
              ? 'bg-amethyst/20 border-amethyst/60 text-amethyst-bright'
              : 'bg-nocturne/60 border-amethyst/15 text-parchment/80 hover:border-amethyst/40'
          }"
        >
          <span class="font-display text-xs tracking-[0.2em] uppercase">${item.label}</span>
          <span class="font-gothic text-lg text-amethyst">${item.numeral}</span>
        </a>
      `;
    })
    .join('');

  return `
    <!-- Okuma İlerleme Çubuğu -->
    <div class="fixed top-0 left-0 right-0 h-[2.5px] bg-obsidian/50 z-50">
      <div
        id="scroll-progress-bar"
        class="h-full bg-gradient-to-r from-amethyst-dark via-amethyst to-amethyst-light shadow-glow transition-[width] duration-75"
        style="width: ${state.scrollProgress}%"
      ></div>
    </div>

    <!-- Üst Navigasyon -->
    <header class="fixed top-0 inset-x-0 z-40 bg-obsidian/85 backdrop-blur-md border-b border-amethyst/20">
      <div class="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
        <!-- Marka -->
        <div class="flex items-center gap-3">
          <a href="#home" data-nav-link="home" class="group flex items-center gap-2.5 focus:outline-none">
            <span class="font-gothic text-3xl text-amethyst-light group-hover:text-amethyst-bright transition-colors">
              ${THEME_CONFIG.brand.name}
            </span>
            <span class="inline-block text-[10px] font-display tracking-[0.16em] uppercase text-amethyst-muted border-l border-amethyst/25 pl-2.5">
              İrem Naz Aytar
            </span>
          </a>
        </div>

        <!-- Mobil Menü Butonu -->
        <div class="flex items-center">
          <button
            type="button"
            data-action="toggle-mobile-menu"
            aria-label="Menüyü Aç/Kapat"
            class="inline-flex items-center justify-center w-9 h-9 rounded border border-amethyst/30 bg-nocturne text-amethyst-light hover:border-amethyst"
          >
            ${
              state.mobileMenuOpen
                ? `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M6 18L18 6M6 6l12 12"/></svg>`
                : `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 7h16M4 12h16M4 17h16"/></svg>`
            }
          </button>
        </div>
      </div>

      <!-- Mobil Çekmece Menü -->
      ${
        state.mobileMenuOpen
          ? `
        <div class="bg-obsidian/95 backdrop-blur-xl border-b border-amethyst/30 px-5 pt-3 pb-6 space-y-3">
          <div class="grid grid-cols-1 gap-2.5">
            ${mobileLinks}
          </div>
        </div>
      `
          : ''
      }
    </header>
  `;
}
