import { appStore } from './state/store.js';
import { atmosphereService } from './services/atmosphere.service.js';
import { ApiService } from './services/api.service.js';
import { PORTFOLIO_DATA } from './data/portfolio.data.js';
import { THEME_CONFIG } from './config/theme.config.js';

import { renderNavbar } from './components/Navbar.js';
import { renderHero } from './components/Hero.js';
import { renderAbout } from './components/About.js';
import { renderProjects } from './components/Projects.js';
import { renderWritingAndJourney } from './components/WritingAndJourney.js';
import { renderContact, renderModalsAndFooter } from './components/ContactAndModals.js';
import { renderMobileLayout } from './mobile/MobileView.js';

/**
 * @layer Application Orchestrator Layer (Uygulama Koordinasyon Katmanı)
 * Durum (State), Servisler ve Sunum (Desktop / Mobile UI) katmanlarını birbirine bağlar.
 */
export class SimurgApp {
  constructor(mountEl) {
    this.mountEl = mountEl;
    this.lastRenderSignature = '';
    this.isMobileViewport = typeof window !== 'undefined' && window.innerWidth < 768;
  }

  async init() {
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

    this.mountEl.innerHTML = `
      ${renderNavbar(state)}
      <main class="relative z-10" data-viewport="desktop">
        ${renderHero(state)}
        ${renderAbout(state)}
        ${renderProjects(state)}
        ${renderWritingAndJourney(state)}
        ${renderContact(state)}
      </main>
      ${renderModalsAndFooter(state)}
    `;
  }

  bindEvents() {
    this.mountEl.addEventListener('click', async (e) => {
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

      const mobileNavLink = e.target.closest('[data-mobile-nav]');
      if (mobileNavLink) {
        appStore.setState({ mobileMenuOpen: false });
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

    this.mountEl.addEventListener('submit', async (e) => {
      if (e.target.id !== 'contact-form') return;
      e.preventDefault();

      const form = e.target;
      const formData = new FormData(form);
      const payload = {
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message')
      };

      appStore.setState({
        contactForm: { submitting: true, status: null, message: '' }
      });

      try {
        const res = await ApiService.sendContactMessage(payload);
        form.reset();
        appStore.setState({
          contactForm: {
            submitting: false,
            status: 'success',
            message: res.message || 'Mesajınız başarıyla iletildi!'
          }
        });
        appStore.showToast('Mesajınız başarıyla iletildi!');
      } catch (err) {
        appStore.setState({
          contactForm: {
            submitting: false,
            status: 'error',
            message: err.message || 'Gönderim sırasında hata oluştu.'
          }
        });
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

      const progressBar = document.getElementById('scroll-progress-bar');
      if (progressBar) {
        progressBar.style.width = `${progress}%`;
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
