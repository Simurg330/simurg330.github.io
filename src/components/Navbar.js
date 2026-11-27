import { THEME_CONFIG } from '../config/theme.config.js';

function renderSideStepNav(state) {
  const navItems = THEME_CONFIG.navigation;
  const currentIndex = Math.max(
    0,
    navItems.findIndex((item) => item.id === state.activeSection)
  );
  const prevItem = currentIndex > 0 ? navItems[currentIndex - 1] : null;
  const nextItem = currentIndex < navItems.length - 1 ? navItems[currentIndex + 1] : null;

  const starsHtml = navItems
    .map((item, idx) => {
      const isActive = idx === currentIndex;
      return `
        <button
          type="button"
          data-nav-link="${item.id}"
          data-side-dot="${item.id}"
          aria-label="${item.label}"
          class="side-nav-star ${isActive ? 'side-nav-star-active' : ''}"
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 1.5 C13.1 8.4, 15.6 10.9, 22.5 12 C15.6 13.1, 13.1 15.6, 12 22.5 C10.9 15.6, 8.4 13.1, 1.5 12 C8.4 10.9, 10.9 8.4, 12 1.5 Z"
            />
          </svg>
        </button>
      `;
    })
    .join('');

  return `
    <!-- Sağ Kenar Göksel (Hilal & Yıldız) Görünüm Navigasyonu (Kutusuz & Çerçevesiz - Desktop Only) -->
    <aside
      id="side-view-controller"
      class="side-view-nav"
      aria-label="Görünümler Arası Göksel Geçiş Kontrolü"
    >
      <!-- Önceki Görünüm (Yukarı Bakan İnce Hilal) -->
      <button
        type="button"
        id="side-nav-prev"
        data-step-dir="prev"
        ${prevItem ? `data-nav-link="${prevItem.id}"` : 'disabled aria-disabled="true"'}
        aria-label="${prevItem ? prevItem.label : 'İlk görünüm'}"
        class="side-nav-crescent ${!prevItem ? 'side-nav-crescent-hidden' : ''}"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            fill="currentColor"
            d="M3.5 7.5 C6.5 15.8, 17.5 15.8, 20.5 7.5 C17.8 19.8, 6.2 19.8, 3.5 7.5 Z"
          />
        </svg>
      </button>

      <!-- 4 Köşeli Yıldız Işıltısı Sayfa Göstergeleri -->
      <div class="side-nav-stars">
        ${starsHtml}
      </div>

      <!-- Sonraki Görünüm (Aşağı Bakan İnce Hilal) -->
      <button
        type="button"
        id="side-nav-next"
        data-step-dir="next"
        ${nextItem ? `data-nav-link="${nextItem.id}"` : 'disabled aria-disabled="true"'}
        aria-label="${nextItem ? nextItem.label : 'Son görünüm'}"
        class="side-nav-crescent ${!nextItem ? 'side-nav-crescent-hidden' : ''}"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            fill="currentColor"
            d="M3.5 16.5 C6.5 8.2, 17.5 8.2, 20.5 16.5 C17.8 4.2, 6.2 4.2, 3.5 16.5 Z"
          />
        </svg>
      </button>
    </aside>
  `;
}

/**
 * @layer Presentation Layer - Navbar (Üst Navigasyon ve UX Kontrol Katmanı)
 */
export function renderNavbar(state) {
  const navLinks = THEME_CONFIG.navigation
    .map((item) => {
      const isActive = state.activeSection === item.id;
      return `
        <a
          href="#${item.id}"
          data-nav-link="${item.id}"
          class="relative py-1.5 font-display text-[11px] tracking-[0.2em] uppercase transition-colors duration-300 ${
            isActive ? 'text-amethyst-bright' : 'text-parchment/75 hover:text-amethyst-light'
          }"
        >
          <span class="text-amethyst/70 mr-1 text-[10px]">${item.numeral}.</span>${item.label}
          <span class="absolute left-0 -bottom-0.5 h-[1.5px] bg-amethyst transition-all duration-300 ${
            isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
          }"></span>
        </a>
      `;
    })
    .join('');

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
      <div class="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <!-- Marka & Katman Durumu -->
        <div class="flex items-center gap-3">
          <a href="#home" data-nav-link="home" class="group flex items-center gap-2.5 focus:outline-none">
            <span class="font-gothic text-3xl text-amethyst-light group-hover:text-amethyst-bright transition-colors">
              ${THEME_CONFIG.brand.name}
            </span>
            <span class="hidden sm:inline-block text-[11px] font-display tracking-[0.18em] uppercase text-amethyst-muted border-l border-amethyst/25 pl-2.5">
              İrem Naz Aytar
            </span>
          </a>

          <!-- Katmanlı Mimari & Node.js Durum Rozeti -->
          <button
            type="button"
            data-action="open-architecture"
            title="Katmanlı Mimari ve Node.js Sistem Durumunu İncele"
            class="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sanctum/90 border border-amethyst/25 hover:border-amethyst/60 text-[11px] text-parchment/85 transition-all"
          >
            <span class="w-2 h-2 rounded-full ${
              state.serverStatus.online ? 'bg-emerald-400 animate-pulse' : 'bg-amethyst'
            }"></span>
            <span class="font-sans text-[11px] font-medium">Mimari & Node.js</span>
          </button>
        </div>

        <!-- Masaüstü Menü -->
        <nav class="hidden lg:flex items-center gap-5 xl:gap-6" aria-label="Ana Navigasyon">
          ${navLinks}
        </nav>

        <!-- UX Kontrolleri (Atmosfer Aç/Kapat & Mobil Menü) -->
        <div class="flex items-center gap-2.5">
          <button
            type="button"
            data-action="toggle-atmosphere"
            aria-pressed="${state.atmosphereEnabled}"
            title="Sis ve Yarasa Atmosfer Efektlerini Aç/Kapat (Odak Modu)"
            class="inline-flex items-center gap-2 px-3 py-1.5 rounded border text-xs transition-all duration-300 ${
              state.atmosphereEnabled
                ? 'bg-amethyst/15 border-amethyst/50 text-amethyst-bright'
                : 'bg-nocturne border-amethyst/20 text-amethyst-muted hover:text-parchment'
            }"
          >
            <span class="text-sm">${state.atmosphereEnabled ? '✦' : '◇'}</span>
            <span class="hidden sm:inline font-display text-[10px] tracking-[0.16em] uppercase">
              Atmosfer: ${state.atmosphereEnabled ? 'Açık' : 'Sakin'}
            </span>
          </button>

          <!-- Mobil Menü Butonu -->
          <button
            type="button"
            data-action="toggle-mobile-menu"
            aria-label="Menüyü Aç/Kapat"
            class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-amethyst/30 bg-nocturne text-amethyst-light hover:border-amethyst"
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
        <div class="lg:hidden bg-obsidian/95 backdrop-blur-xl border-b border-amethyst/30 px-5 pt-3 pb-6 space-y-3">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${mobileLinks}
          </div>
          <div class="pt-2 flex items-center justify-between border-t border-amethyst/15 text-xs text-amethyst-muted">
            <span>${state.serverStatus.label}</span>
            <button
              type="button"
              data-action="open-architecture"
              class="text-amethyst-light underline font-display text-[11px] tracking-wider uppercase"
            >
              Katmanlı Mimariyi Gör →
            </button>
          </div>
        </div>
      `
          : ''
      }
    </header>
    ${renderSideStepNav(state)}
  `;
}
