import { appStore } from './state/store.js';
import { atmosphereService } from './services/atmosphere.service.js';
import { ApiService } from './services/api.service.js';
import { PORTFOLIO_DATA } from './data/portfolio.data.js';
import { THEME_CONFIG } from './config/theme.config.js';

import { renderNavbar } from './components/Navbar.js';
import { renderHero } from './components/Hero.js';
import { renderAboutSection, renderSkillsView } from './components/About.js';
import { renderProjects } from './components/Projects.js';
import { renderWritingView, renderJourneyView } from './components/WritingAndJourney.js';
import { renderContact, renderModalsAndFooter } from './components/ContactAndModals.js';
import { renderMobileLayout } from './mobile/MobileView.js';

/**
 * @layer Application Orchestrator Layer (Uygulama Koordinasyon Katmanı)
 * Masaüstünde (Desktop) çoklu görünüm (Multi-View Tabbed SPA) ve yumuşak fade-in geçişlerini yönetir.
 * Mobil görünüm (src/mobile/*) izole olarak korunur.
 */
export class SimurgApp {
  constructor(mountEl) {
    this.mountEl = mountEl;
    this.lastRenderSignature = '';
    this.lastRenderedView = '';
    this.isMobileViewport = typeof window !== 'undefined' && window.innerWidth < 768;
  }

  injectTransitionStyles() {
    if (typeof document === 'undefined') return;
    if (document.getElementById('simurg-view-transitions')) return;
    const styleEl = document.createElement('style');
    styleEl.id = 'simurg-view-transitions';
    styleEl.textContent = `
      @keyframes simurgViewFadeIn {
        0% {
          opacity: 0;
          transform: translateY(10px);
        }
        100% {
          opacity: 1;
          transform: translateY(0);
        }
      }
      .view-fade-enter {
        animation: simurgViewFadeIn 360ms cubic-bezier(0.22, 1, 0.36, 1) both;
        will-change: opacity, transform;
      }
      .side-view-nav {
        position: fixed;
        right: 24px;
        top: 50%;
        transform: translateY(-50%);
        z-index: 40;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
        background: none;
        border: none;
        padding: 0;
      }
      @media (max-width: 768px) {
        .side-view-nav {
          display: none !important;
        }
      }
      .side-nav-crescent {
        background: none;
        border: none;
        padding: 2px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: rgba(216, 180, 254, 0.55);
        transition: color 0.28s ease, transform 0.28s ease, filter 0.28s ease, opacity 0.28s ease;
        cursor: pointer;
      }
      .side-nav-crescent:hover {
        color: #e9d5ff;
        filter: drop-shadow(0 0 6px rgba(192, 132, 252, 0.6));
      }
      .side-nav-crescent[data-step-dir="prev"]:hover {
        transform: translateY(-2px);
      }
      .side-nav-crescent[data-step-dir="next"]:hover {
        transform: translateY(2px);
      }
      .side-nav-crescent-hidden {
        opacity: 0 !important;
        pointer-events: none !important;
      }
      .side-nav-stars {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        background: none;
        border: none;
        padding: 0;
      }
      .side-nav-star {
        background: none;
        border: none;
        padding: 2px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: rgba(192, 132, 252, 0.3);
        transform: scale(0.85);
        transition: color 0.28s ease, transform 0.28s ease, filter 0.28s ease;
        cursor: pointer;
      }
      .side-nav-star:hover {
        color: rgba(233, 213, 255, 0.8);
        transform: scale(1.1);
      }
      .side-nav-star-active {
        color: #f3e8ff !important;
        transform: scale(1.25) !important;
        filter: drop-shadow(0 0 5px rgba(216, 180, 254, 0.85));
      }
    `;
    document.head.appendChild(styleEl);
  }

  async init() {
    this.injectTransitionStyles();

    // 1. Atmosferik Canvas Motorunu Başlat
    const fogCanvas = document.getElementById('fog');
    const batCanvas = document.getElementById('bats');
    atmosphereService.init(fogCanvas, batCanvas, appStore.getState().atmosphereEnabled);

    // 2. Desktop / Mobile Görünüm Ayrımı Dinleyicisi
    window.addEventListener(
      'resize',
      () => {
        const nextMobile = window.innerWidth < 768;
        if (nextMobile !== this.isMobileViewport) {
          this.isMobileViewport = nextMobile;
          this.render(appStore.getState());
        }
      },
      { passive: true }
    );

    // 3. Store Aboneliği ve İlk Render
    appStore.subscribe((state) => {
      atmosphereService.setEnabled(state.atmosphereEnabled);
      this.render(state);
    });

    this.render(appStore.getState());
    this.bindEvents();
    this.bindScrollTelemetry();

    // 4. Node.js API Katmanı Sağlık Kontrolü
    const health = await ApiService.checkHealth();
    appStore.setState({ serverStatus: health });
  }

  getRenderSignature(state) {
    return JSON.stringify({
      viewport: this.isMobileViewport ? 'mobile' : 'desktop',
      activeSection: state.activeSection,
      projectCategory: state.projectCategory,
      skillCategory: state.skillCategory,
      selectedProject: state.selectedProject?.id || null,
      architectureModalOpen: state.architectureModalOpen,
      mobileMenuOpen: state.mobileMenuOpen,
      atmosphereEnabled: state.atmosphereEnabled,
      serverOnline: state.serverStatus.online,
      serverLabel: state.serverStatus.label,
      contactForm: state.contactForm,
      toastId: state.toast?.id || null
    });
  }

  renderActiveDesktopView(state) {
    switch (state.activeSection) {
      case 'about':
        return renderAboutSection(state);
      case 'skills':
        return renderSkillsView(state);
      case 'projects':
        return renderProjects(state);
      case 'writing':
        return renderWritingView(state);
      case 'journey':
        return renderJourneyView(state);
      case 'contact':
        return renderContact(state);
      case 'home':
      default:
        return renderHero(state);
    }
  }

  render(state) {
    const progressBar = document.getElementById('scroll-progress-bar');
    if (progressBar) {
      progressBar.style.width = `${state.scrollProgress}%`;
    }

    const sig = this.getRenderSignature(state);
    if (sig === this.lastRenderSignature) return;
    this.lastRenderSignature = sig;

    if (this.isMobileViewport) {
      this.mountEl.innerHTML = renderMobileLayout(state);
      return;
    }

    const viewChanged = this.lastRenderedView !== state.activeSection;
    this.lastRenderedView = state.activeSection;

    this.mountEl.innerHTML = `
      ${renderNavbar(state)}
      <main class="relative z-10 min-h-[calc(100vh-80px)]" data-viewport="desktop">
        <div
          id="desktop-view-stage"
          data-active-view="${state.activeSection}"
          class="${viewChanged ? 'view-fade-enter' : ''}"
          style="${
            viewChanged
              ? 'animation: simurgViewFadeIn 360ms cubic-bezier(0.22, 1, 0.36, 1) both;'
              : ''
          }"
        >
          ${this.renderActiveDesktopView(state)}
        </div>
      </main>
      ${renderModalsAndFooter(state)}
    `;
  }

  switchView(targetView) {
    const validViews = new Set(THEME_CONFIG.navigation.map((n) => n.id));
    const resolvedView = validViews.has(targetView) ? targetView : 'home';

    // Görünüm zaten aktifse bile animasyonu yeniden tetikle ve en üste çık
    this.lastRenderedView = '';
    this.lastRenderSignature = '';
    appStore.setState({
      activeSection: resolvedView,
      mobileMenuOpen: false,
      scrollProgress: 0
    });

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  bindEvents() {
    this.mountEl.addEventListener('click', async (e) => {
      // Masaüstü ve Çekmece Görünüm Sekmesi Geçişleri (SPA Tab Switching)
      const navLink = e.target.closest('[data-nav-link]');
      if (navLink && !this.isMobileViewport) {
        e.preventDefault();
        const targetView = navLink.dataset.navLink;
        this.switchView(targetView);
        return;
      }

      const mobileNavLink = e.target.closest('[data-mobile-nav]');
      if (mobileNavLink) {
        if (!this.isMobileViewport) {
          e.preventDefault();
          const targetView = mobileNavLink.dataset.mobileNav;
          this.switchView(targetView);
        } else {
          appStore.setState({ mobileMenuOpen: false });
        }
        return;
      }

      const skillBtn = e.target.closest('[data-skill-filter]');
      if (skillBtn) {
        appStore.setState({ skillCategory: skillBtn.dataset.skillFilter });
        return;
      }

      const projectBtn = e.target.closest('[data-project-filter]');
      if (projectBtn) {
        appStore.setState({ projectCategory: projectBtn.dataset.projectFilter });
        return;
      }

      const openProjBtn = e.target.closest('[data-open-project]');
      if (openProjBtn) {
        const projId = openProjBtn.dataset.openProject;
        const found = PORTFOLIO_DATA.projects.items.find((p) => p.id === projId);
        if (found && !found.isPlaceholder) {
          appStore.setState({ selectedProject: found });
        }
        return;
      }

      const actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;

      const action = actionEl.dataset.action;

      if (action === 'toggle-atmosphere') {
        const next = !appStore.getState().atmosphereEnabled;
        appStore.setState({ atmosphereEnabled: next });
        appStore.showToast(
          next
            ? 'Gotik atmosfer efektleri (sis ve yarasalar) etkinleştirildi.'
            : 'Sakin okuma modu: Atmosfer animasyonları duraklatıldı.'
        );
      } else if (action === 'toggle-mobile-menu') {
        appStore.setState((s) => ({ mobileMenuOpen: !s.mobileMenuOpen }));
      } else if (action === 'open-architecture') {
        appStore.setState({ architectureModalOpen: true, mobileMenuOpen: false });
      } else if (action === 'close-modal' || action === 'backdrop-close') {
        appStore.setState({ selectedProject: null, architectureModalOpen: false });
      } else if (action === 'copy-email') {
        try {
          await navigator.clipboard.writeText(PORTFOLIO_DATA.contact.email);
          appStore.showToast(`E-posta kopyalandı: ${PORTFOLIO_DATA.contact.email}`);
        } catch {
          appStore.showToast(`E-posta: ${PORTFOLIO_DATA.contact.email}`);
        }
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const { selectedProject, architectureModalOpen, mobileMenuOpen } = appStore.getState();
        if (selectedProject || architectureModalOpen || mobileMenuOpen) {
          appStore.setState({
            selectedProject: null,
            architectureModalOpen: false,
            mobileMenuOpen: false
          });
        }
      }
    });
  }

  bindScrollTelemetry() {
    const sectionIds = THEME_CONFIG.navigation.map((n) => n.id);

    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));

      const moon = document.getElementById('moon');
      if (moon) {
        moon.style.transform = `translateY(${window.scrollY * THEME_CONFIG.atmosphere.parallaxFactor}px)`;
      }

      const progressBar = document.getElementById('scroll-progress-bar');
      if (progressBar) {
        progressBar.style.width = `${progress}%`;
      }

      // Masaüstünde sekmeli görünüm (Multi-View) aktif olduğu için scroll-spy yalnızca mobilde çalışır
      if (!this.isMobileViewport) {
        appStore.state.scrollProgress = progress;
        return;
      }

      let currentSection = appStore.getState().activeSection;
      const triggerLine = window.innerHeight * 0.38;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine && rect.bottom >= triggerLine) {
          currentSection = id;
          break;
        }
      }

      if (currentSection !== appStore.getState().activeSection) {
        appStore.setState({ activeSection: currentSection, scrollProgress: progress });
      } else {
        appStore.state.scrollProgress = progress;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
  }
}
