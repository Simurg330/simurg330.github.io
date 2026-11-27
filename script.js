/**
 * Simurg Portfolio — Saf Vanilla JavaScript (GitHub Pages Statik Hosting Uyumlu)
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'simurg_ux_atmosphere_enabled';
  const CONTACT_EMAIL = 'iremnaytar5115@gmail.com';
  const SECTION_IDS = ['home', 'about', 'projects', 'writing', 'journey', 'contact'];

  let atmosphereEnabled = true;
  let toastTimer = null;

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      atmosphereEnabled = JSON.parse(saved);
    }
  } catch {
    atmosphereEnabled = true;
  }

  /* ==========================================================================
   * 1. Bildirim (Toast) Yardımcısı
   * ========================================================================== */
  function showToast(message) {
    const toastBox = document.getElementById('toast-box');
    const toastMsg = document.getElementById('toast-message');
    if (!toastBox || !toastMsg) return;

    toastMsg.textContent = message;
    toastBox.classList.remove('hidden');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastBox.classList.add('hidden');
    }, 3400);
  }

  /* ==========================================================================
   * 2. Atmosferik Canvas Motoru (Sis & Yarasalar)
   * ========================================================================== */
  const AtmosphereEngine = {
    fogCanvas: null,
    batCanvas: null,
    fx: null,
    bx: null,
    width: 0,
    height: 0,
    running: false,
    rafId: null,
    puffs: [],
    bats: [],

    init(enabled) {
      this.fogCanvas = document.getElementById('fog');
      this.batCanvas = document.getElementById('bats');
      if (!this.fogCanvas || !this.batCanvas) return;

      this.fx = this.fogCanvas.getContext('2d');
      this.bx = this.batCanvas.getContext('2d');

      this.resize();
      window.addEventListener('resize', () => this.resize(), { passive: true });

      this.puffs = Array.from({ length: 8 }, () => ({
        x: Math.random(),
        y: 0.55 + Math.random() * 0.45,
        r: 220 + Math.random() * 260,
        s: 0.00007 + Math.random() * 0.00014
      }));

      this.bats = Array.from({ length: 11 }, () => ({
        x: Math.random() * this.width,
        y: Math.random() * this.height * 0.85,
        s: 0.35 + Math.random() * 0.75,
        v: 0.55 + Math.random() * 1.15,
        a: Math.random() * Math.PI * 2,
        f: Math.random() * 6
      }));

      this.setEnabled(enabled);
    },

    resize() {
      if (!this.fogCanvas || !this.batCanvas) return;
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.fogCanvas.width = this.width;
      this.fogCanvas.height = this.height;
      this.batCanvas.width = this.width;
      this.batCanvas.height = this.height;
    },

    setEnabled(enabled) {
      if (enabled && !this.running) {
        this.running = true;
        this.rafId = requestAnimationFrame((t) => this.loop(t));
      } else if (!enabled && this.running) {
        this.running = false;
        if (this.rafId) cancelAnimationFrame(this.rafId);
        this.clear();
      } else if (!enabled) {
        this.clear();
      }
    },

    clear() {
      if (this.fx) this.fx.clearRect(0, 0, this.width, this.height);
      if (this.bx) this.bx.clearRect(0, 0, this.width, this.height);
    },

    drawBat(b, t) {
      const x = this.bx;
      const w = Math.sin(t * 0.012 * b.v + b.f);
      x.save();
      x.translate(b.x, b.y);
      x.rotate(Math.sin(b.a) * 0.28);
      x.scale(b.s, b.s);
      x.fillStyle = '#0d0914';
      x.strokeStyle = 'rgba(157, 134, 194, 0.55)';
      x.lineWidth = 1;

      for (const d of [1, -1]) {
        x.save();
        x.scale(d, 1);
        x.beginPath();
        x.moveTo(0, 0);
        x.quadraticCurveTo(15, -24 * w - 5, 44, -14 * w);
        x.quadraticCurveTo(37, -2, 31, 6 * w + 4);
        x.quadraticCurveTo(23, 0, 17, 10);
        x.quadraticCurveTo(10, 2, 0, 12);
        x.fill();
        x.stroke();
        x.restore();
      }

      x.beginPath();
      x.ellipse(0, 3, 5.5, 10.5, 0, 0, Math.PI * 2);
      x.fill();
      x.stroke();

      x.beginPath();
      x.moveTo(-4.5, -6);
      x.lineTo(-3.5, -13);
      x.lineTo(0, -8);
      x.lineTo(3.5, -13);
      x.lineTo(4.5, -6);
      x.fill();
      x.stroke();

      x.fillStyle = '#c4b3e0';
      x.fillRect(-2.8, -3, 1.8, 1.8);
      x.fillRect(1, -3, 1.8, 1.8);
      x.restore();
    },

    loop(t) {
      if (!this.running) return;
      this.clear();

      for (const p of this.puffs) {
        p.x = (p.x + p.s) % 1.3;
        const px = (p.x - 0.15) * this.width;
        const py = p.y * this.height;
        const g = this.fx.createRadialGradient(px, py, 0, px, py, p.r);
        g.addColorStop(0, 'rgba(120, 96, 168, 0.13)');
        g.addColorStop(1, 'transparent');
        this.fx.fillStyle = g;
        this.fx.fillRect(px - p.r, py - p.r, p.r * 2, p.r * 2);
      }

      for (const b of this.bats) {
        b.a += 0.009;
        b.x += Math.cos(b.a) * b.v * 1.4 + b.v * 0.55;
        b.y += Math.sin(b.a * 1.7) * b.v * 0.85;

        if (b.x > this.width + 60) b.x = -60;
        if (b.y < -60) b.y = this.height + 50;
        if (b.y > this.height + 60) b.y = -50;
        this.drawBat(b, t);
      }

      this.rafId = requestAnimationFrame((nextT) => this.loop(nextT));
    }
  };

  function updateAtmosphereButtonUI() {
    const btn = document.getElementById('atmosphere-toggle-btn');
    const icon = document.getElementById('atmosphere-icon');
    const label = document.getElementById('atmosphere-label');
    if (!btn || !icon || !label) return;

    btn.setAttribute('aria-pressed', String(atmosphereEnabled));
    icon.textContent = atmosphereEnabled ? '✦' : '◇';
    label.textContent = 'Atmosfer: ' + (atmosphereEnabled ? 'Açık' : 'Sakin');

    if (atmosphereEnabled) {
      btn.className =
        'inline-flex items-center gap-2 px-3 py-1.5 rounded border text-xs transition-all duration-300 bg-amethyst/15 border-amethyst/50 text-amethyst-bright';
    } else {
      btn.className =
        'inline-flex items-center gap-2 px-3 py-1.5 rounded border text-xs transition-all duration-300 bg-nocturne border-amethyst/20 text-amethyst-muted hover:text-parchment';
    }
  }

  /* ==========================================================================
   * 3. Navigasyon, Scroll İlerlemesi, Paralaks ve Yetkinlik Filtreleme
   * ========================================================================== */
  function updateActiveNav(activeId) {
    document.querySelectorAll('[data-nav-link]').forEach((link) => {
      const isCurrent = link.getAttribute('data-nav-link') === activeId;
      const indicator = link.querySelector('[data-nav-indicator]');

      if (isCurrent) {
        link.classList.remove('text-parchment/75', 'hover:text-amethyst-light');
        link.classList.add('text-amethyst-bright');
        if (indicator) {
          indicator.classList.remove('w-0', 'opacity-0');
          indicator.classList.add('w-full', 'opacity-100');
        }
      } else {
        link.classList.remove('text-amethyst-bright');
        link.classList.add('text-parchment/75', 'hover:text-amethyst-light');
        if (indicator) {
          indicator.classList.remove('w-full', 'opacity-100');
          indicator.classList.add('w-0', 'opacity-0');
        }
      }
    });

    document.querySelectorAll('[data-mobile-nav]').forEach((link) => {
      const isCurrent = link.getAttribute('data-mobile-nav') === activeId;
      if (isCurrent) {
        link.className =
          'flex items-center justify-between px-4 py-3 rounded border transition-all bg-amethyst/20 border-amethyst/60 text-amethyst-bright';
      } else {
        link.className =
          'flex items-center justify-between px-4 py-3 rounded border transition-all bg-nocturne/60 border-amethyst/15 text-parchment/80 hover:border-amethyst/40';
      }
    });
  }

  function setMobileMenuOpen(open) {
    const menu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('mobile-menu-icon-open');
    const iconClose = document.getElementById('mobile-menu-icon-close');
    if (!menu) return;

    if (open) {
      menu.classList.remove('hidden');
      if (iconOpen) iconOpen.classList.add('hidden');
      if (iconClose) iconClose.classList.remove('hidden');
    } else {
      menu.classList.add('hidden');
      if (iconOpen) iconOpen.classList.remove('hidden');
      if (iconClose) iconClose.classList.add('hidden');
    }
  }

  function filterSkills(category) {
    document.querySelectorAll('[data-skill-filter]').forEach((btn) => {
      const isActive = btn.getAttribute('data-skill-filter') === category;
      btn.className = 'filter-pill ' + (isActive ? 'filter-pill-active' : 'filter-pill-idle');
    });

    document.querySelectorAll('[data-skill-card]').forEach((card) => {
      const cardCat = card.getAttribute('data-skill-card');
      if (category === 'all' || cardCat === category) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  }

  function setProjectModalOpen(open) {
    const modal = document.getElementById('project-modal');
    if (!modal) return;
    if (open) {
      modal.classList.remove('hidden');
    } else {
      modal.classList.add('hidden');
    }
  }

  /* ==========================================================================
   * 4. Olay Dinleyicileri ve Başlatma
   * ========================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    updateAtmosphereButtonUI();
    AtmosphereEngine.init(atmosphereEnabled);

    // Tıklama Olayları (Event Delegation)
    document.addEventListener('click', async (e) => {
      const skillBtn = e.target.closest('[data-skill-filter]');
      if (skillBtn) {
        filterSkills(skillBtn.getAttribute('data-skill-filter'));
        return;
      }

      const openProjBtn = e.target.closest('[data-open-project]');
      if (openProjBtn) {
        const projId = openProjBtn.getAttribute('data-open-project');
        if (projId === 'online-speaking-cafe') {
          setProjectModalOpen(true);
        }
        return;
      }

      const mobileNavLink = e.target.closest('[data-mobile-nav]');
      if (mobileNavLink) {
        setMobileMenuOpen(false);
        return;
      }

      const actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;

      const action = actionEl.getAttribute('data-action');

      if (action === 'toggle-atmosphere') {
        atmosphereEnabled = !atmosphereEnabled;
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(atmosphereEnabled));
        } catch {
          // Depolama erişimi kısıtlıysa sessizce devam et
        }
        updateAtmosphereButtonUI();
        AtmosphereEngine.setEnabled(atmosphereEnabled);
        showToast(
          atmosphereEnabled
            ? 'Gotik atmosfer efektleri (sis ve yarasalar) etkinleştirildi.'
            : 'Sakin okuma modu: Atmosfer animasyonları duraklatıldı.'
        );
      } else if (action === 'toggle-mobile-menu') {
        const menu = document.getElementById('mobile-menu');
        const isHidden = menu ? menu.classList.contains('hidden') : true;
        setMobileMenuOpen(isHidden);
      } else if (action === 'close-modal') {
        setProjectModalOpen(false);
      } else if (action === 'backdrop-close') {
        if (!e.target.closest('[data-modal-dialog]')) {
          setProjectModalOpen(false);
        }
      } else if (action === 'copy-email') {
        try {
          await navigator.clipboard.writeText(CONTACT_EMAIL);
          showToast('E-posta kopyalandı: ' + CONTACT_EMAIL);
        } catch {
          showToast('E-posta: ' + CONTACT_EMAIL);
        }
      }
    });

    // ESC ile Modal ve Mobil Menü Kapatma
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setProjectModalOpen(false);
        setMobileMenuOpen(false);
      }
    });

    // İletişim Formu (Statik Hosting / GitHub Pages Uyumlu)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(contactForm);
        const name = String(formData.get('name') || '').trim();
        const email = String(formData.get('email') || '').trim();
        const subject = String(formData.get('subject') || 'Portfolyo İletişim').trim();
        const message = String(formData.get('message') || '').trim();

        const statusBox = document.getElementById('contact-status');
        if (statusBox) {
          statusBox.textContent =
            'Mesajınız hazırlandı! E-posta istemciniz yönlendiriliyor (' + CONTACT_EMAIL + ').';
          statusBox.classList.remove('hidden');
        }

        const mailtoBody =
          'Gönderen: ' + name + ' (' + email + ')\n\nMesaj:\n' + message;
        const mailtoUrl =
          'mailto:' +
          CONTACT_EMAIL +
          '?subject=' +
          encodeURIComponent(subject + ' — ' + name) +
          '&body=' +
          encodeURIComponent(mailtoBody);

        showToast('Mesajınız e-posta istemcinize aktarıldı!');
        window.location.href = mailtoUrl;
        contactForm.reset();
      });
    }

    // Scroll İlerlemesi, Ay Paralaksı ve Aktif Bölüm Takibi
    let activeSection = 'home';
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));

      const progressBar = document.getElementById('scroll-progress-bar');
      if (progressBar) {
        progressBar.style.width = progress + '%';
      }

      const moon = document.getElementById('moon');
      if (moon) {
        moon.style.transform = 'translateY(' + window.scrollY * 0.22 + 'px)';
      }

      const triggerLine = window.innerHeight * 0.38;
      let detected = activeSection;

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine && rect.bottom >= triggerLine) {
          detected = id;
          break;
        }
      }

      if (detected !== activeSection) {
        activeSection = detected;
        updateActiveNav(activeSection);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  });
})();
