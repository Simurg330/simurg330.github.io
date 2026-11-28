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
    this.isMobileViewport = typeof window !== 'undefined' && window.innerWidth <= 768;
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
        color: rgba(196, 155, 216, 0.6);
        transition: color 0.28s ease, transform 0.28s ease, filter 0.28s ease, opacity 0.28s ease;
        cursor: pointer;
      }
      .side-nav-crescent:hover {
        color: #f5eef8;
        filter: drop-shadow(0 0 7px rgba(120, 63, 151, 0.85));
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
        color: rgba(120, 63, 151, 0.5);
        transform: scale(0.85);
        transition: color 0.28s ease, transform 0.28s ease, filter 0.28s ease;
        cursor: pointer;
      }
      .side-nav-star:hover {
        color: #c49bd8;
        transform: scale(1.1);
      }
      .side-nav-star-active {
        color: #f5eef8 !important;
        transform: scale(1.25) !important;
        filter: drop-shadow(0 0 6px rgba(120, 63, 151, 0.95));
      }
      .hero-gothic-frame {
        position: relative;
        width: min(92vw, 1000px);
        max-width: 1000px;
        padding: 50px 58px;
        background: linear-gradient(165deg, rgba(19, 13, 28, 0.72) 0%, rgba(10, 8, 15, 0.62) 100%);
        border: 1px solid rgba(120, 63, 151, 0.55);
        border-radius: 4px;
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        box-shadow: 0 0 32px rgba(120, 63, 151, 0.16), inset 0 0 22px rgba(120, 63, 151, 0.09);
      }
      .hero-gothic-frame::before {
        content: "";
        position: absolute;
        inset: 9px;
        border: 1px solid rgba(196, 155, 216, 0.18);
        border-radius: 2px;
        pointer-events: none;
      }
      @media (max-width: 768px) {
        .hero-gothic-frame {
          width: 92vw;
          padding: 36px 22px;
        }
        .hero-gothic-frame::before {
          inset: 7px;
        }
        [data-view-panel] {
          display: block !important;
          opacity: 1 !important;
          transform: none !important;
        }
      }
      .hero-corner-ornament {
        position: absolute;
        width: 68px;
        height: 68px;
        pointer-events: none;
        z-index: 2;
        filter: drop-shadow(0 0 6px rgba(120, 63, 151, 0.45));
      }
      @media (max-width: 640px) {
        .hero-corner-ornament {
          width: 48px;
          height: 48px;
        }
      }
      .hero-corner-tl { top: -3px; left: -3px; }
      .hero-corner-tr { top: -3px; right: -3px; transform: scaleX(-1); }
      .hero-corner-bl { bottom: -3px; left: -3px; transform: scaleY(-1); }
      .hero-corner-br { bottom: -3px; right: -3px; transform: scale(-1, -1); }
      .hero-edge-crest {
        position: absolute;
        left: 50%;
        width: 190px;
        height: 24px;
        pointer-events: none;
        z-index: 2;
        filter: drop-shadow(0 0 6px rgba(120, 63, 151, 0.5));
      }
      @media (max-width: 640px) {
        .hero-edge-crest {
          width: 144px;
          height: 19px;
        }
      }
      .hero-crest-top { top: -12px; transform: translateX(-50%); }
      .hero-crest-bottom { bottom: -12px; transform: translateX(-50%) scaleY(-1); }
      .portrait-frame {
        border-radius: 130px 130px 12px 12px;
        border: 1px solid rgba(120, 63, 151, 0.75);
        box-shadow: 0 0 22px rgba(120, 63, 151, 0.25);
        transition: all 0.48s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .portrait-frame::before {
        content: "";
        position: absolute;
        inset: 10px;
        border: 1px solid rgba(196, 155, 216, 0.3);
        border-radius: 120px 120px 6px 6px;
        z-index: 10;
        pointer-events: none;
        transition: all 0.48s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .portrait-wrapper:hover .portrait-frame {
        border-color: #9d5ec0;
        box-shadow: 0 0 32px rgba(120, 63, 151, 0.55), 0 0 12px rgba(216, 180, 254, 0.25);
      }
      .portrait-wrapper:hover .portrait-frame::before {
        border-color: rgba(233, 216, 242, 0.58);
        box-shadow: inset 0 0 14px rgba(120, 63, 151, 0.22);
      }
      .portrait-filigree {
        position: absolute;
        pointer-events: none;
        z-index: 20;
        color: rgba(120, 63, 151, 0.78);
        filter: drop-shadow(0 0 4px rgba(120, 63, 151, 0.35));
        transition: all 0.48s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .portrait-filigree .filigree-stroke-primary,
      .portrait-filigree .filigree-stroke-secondary,
      .portrait-filigree .filigree-fill-accent {
        transition: all 0.48s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .portrait-filigree .filigree-stroke-secondary {
        color: rgba(196, 155, 216, 0.62);
      }
      .portrait-wrapper:hover .portrait-filigree {
        color: #c49bd8;
        filter: drop-shadow(0 0 8px rgba(120, 63, 151, 0.85)) drop-shadow(0 0 4px rgba(233, 216, 242, 0.35));
      }
      .portrait-wrapper:hover .portrait-filigree .filigree-stroke-secondary,
      .portrait-wrapper:hover .portrait-filigree .filigree-fill-accent {
        color: #e9d8f2;
      }
      .portrait-filigree-crown {
        top: -6px;
        left: 50%;
        width: calc(100% + 10px);
        height: auto;
        transform: translateX(-50%);
      }
      .portrait-filigree-bl { bottom: 2px; left: 2px; width: 58px; height: 58px; }
      .portrait-filigree-br { bottom: 2px; right: 2px; width: 58px; height: 58px; transform: scaleX(-1); }
    `;
    document.head.appendChild(styleEl);
  }

  async init() {
    this.injectTransitionStyles();

    // 1. Atmosferik Canvas Motorunu Başlat (Her zaman varsayılan olarak aktif)
    const fogCanvas = document.getElementById('fog');
    const batCanvas = document.getElementById('bats');
    atmosphereService.init(fogCanvas, batCanvas, true);

    // 2. Desktop / Mobile Görünüm Ayrımı Dinleyicisi
    window.addEventListener(
      'resize',
      () => {
        const nextMobile = window.innerWidth <= 768;
        if (nextMobile !== this.isMobileViewport) {
          this.isMobileViewport = nextMobile;
          this.lastRenderSignature = '';
          this.render(appStore.getState());
        }
      },
      { passive: true }
    );

    // 3. Store Aboneliği ve İlk Render
    appStore.subscribe((state) => {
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

  scrollToMobileSection(targetId) {
    const validIds = new Set(THEME_CONFIG.navigation.map((n) => n.id));
    const resolvedId = validIds.has(targetId) ? targetId : 'home';

    if (appStore.getState().mobileMenuOpen) {
      appStore.setState({ mobileMenuOpen: false, activeSection: resolvedId });
    } else {
      appStore.state.activeSection = resolvedId;
      this.updateMobileNavActiveDOM(resolvedId);
    }

    requestAnimationFrame(() => {
      const targetEl = document.getElementById(resolvedId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  updateMobileNavActiveDOM(activeId) {
    this.mountEl.querySelectorAll('[data-mobile-nav]').forEach((link) => {
      const isCurrent = link.dataset.mobileNav === activeId;
      link.className = `flex items-center justify-between px-4 py-3 rounded border transition-all ${
        isCurrent
          ? 'bg-amethyst/20 border-amethyst/60 text-amethyst-bright'
          : 'bg-nocturne/60 border-amethyst/15 text-parchment/80 hover:border-amethyst/40'
      }`;
    });
  }

  bindEvents() {
    this.mountEl.addEventListener('click', async (e) => {
      // Masaüstünde Sekmeli Görünüm (SPA Tab Switching), Mobilde (<= 768px) Yumuşak Dikey Kaydırma
      const navLink = e.target.closest('[data-nav-link]');
      if (navLink) {
        e.preventDefault();
        const targetView = navLink.dataset.navLink;
        if (this.isMobileViewport) {
          this.scrollToMobileSection(targetView);
        } else {
          this.switchView(targetView);
        }
        return;
      }

      const mobileNavLink = e.target.closest('[data-mobile-nav]');
      if (mobileNavLink) {
        e.preventDefault();
        const targetView = mobileNavLink.dataset.mobileNav;
        if (this.isMobileViewport) {
          this.scrollToMobileSection(targetView);
        } else {
          this.switchView(targetView);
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

      if (action === 'toggle-mobile-menu') {
        appStore.setState((s) => ({ mobileMenuOpen: !s.mobileMenuOpen }));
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
        appStore.state.activeSection = currentSection;
        appStore.state.scrollProgress = progress;
        this.updateMobileNavActiveDOM(currentSection);
      } else {
        appStore.state.scrollProgress = progress;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
  }
}
