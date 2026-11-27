import { THEME_CONFIG } from '../config/theme.config.js';

/**
 * @layer Service Layer - Atmosphere Engine (Atmosferik Sis & Tek Seferlik Doğal Yarasa Sürüsü Servisi)
 * - Sis (fog) efektini arka plan canvas katmanında yönetir.
 * - Yarasaları (14 adet, 1.4x–1.8x büyütülmüş derinlikli ölçek) sayfa ilk yüklendiğinde yalnızca 1 kez
 *   soldan sağa çok adımlı (0%, 25%, 50%, 75%, 100%) dalgalı/kavisli rotalarla uçurur,
 *   0.40s–0.55s akıcı kanat çırpma animasyonu uygular ve ekranın sağından çıktıklarında DOM'dan tamamen kaldırır.
 */
const BAT_FLIGHT_CONFIG = [
  {
    top: '10%',
    width: 78,
    duration: 6.8,
    delay: 0.08,
    flap: 0.44,
    flapDelay: 0.0,
    y25: '-36px',
    y50: '14px',
    y75: '-28px',
    y100: '-10px',
    rot0: '-6deg',
    rot25: '-8deg',
    rot50: '5deg',
    rot75: '-7deg',
    rot100: '-2deg',
    color: '#9b84c7',
    opacity: 0.78
  },
  {
    top: '18%',
    width: 94,
    duration: 6.4,
    delay: 0.45,
    flap: 0.41,
    flapDelay: 0.14,
    y25: '-44px',
    y50: '-12px',
    y75: '-48px',
    y100: '-22px',
    rot0: '-7deg',
    rot25: '-9deg',
    rot50: '4deg',
    rot75: '-8deg',
    rot100: '-3deg',
    color: '#b09be0',
    opacity: 0.85
  },
  {
    top: '26%',
    width: 56,
    duration: 8.6,
    delay: 0.22,
    flap: 0.52,
    flapDelay: 0.08,
    y25: '22px',
    y50: '-24px',
    y75: '16px',
    y100: '-8px',
    rot0: '4deg',
    rot25: '6deg',
    rot50: '-6deg',
    rot75: '5deg',
    rot100: '-2deg',
    color: '#6e5799',
    opacity: 0.52
  },
  {
    top: '33%',
    width: 72,
    duration: 7.4,
    delay: 0.85,
    flap: 0.46,
    flapDelay: 0.21,
    y25: '-28px',
    y50: '24px',
    y75: '-18px',
    y100: '8px',
    rot0: '-5deg',
    rot25: '-7deg',
    rot50: '6deg',
    rot75: '-5deg',
    rot100: '2deg',
    color: '#8871b5',
    opacity: 0.7
  },
  {
    top: '14%',
    width: 62,
    duration: 8.2,
    delay: 1.25,
    flap: 0.49,
    flapDelay: 0.06,
    y25: '-22px',
    y50: '18px',
    y75: '-26px',
    y100: '-14px',
    rot0: '-4deg',
    rot25: '-6deg',
    rot50: '5deg',
    rot75: '-6deg',
    rot100: '-2deg',
    color: '#7a63a6',
    opacity: 0.62
  },
  {
    top: '42%',
    width: 88,
    duration: 6.7,
    delay: 1.05,
    flap: 0.42,
    flapDelay: 0.18,
    y25: '-38px',
    y50: '16px',
    y75: '-32px',
    y100: '-16px',
    rot0: '-6deg',
    rot25: '-8deg',
    rot50: '5deg',
    rot75: '-7deg',
    rot100: '-3deg',
    color: '#a38cd1',
    opacity: 0.82
  },
  {
    top: '50%',
    width: 54,
    duration: 9.4,
    delay: 0.6,
    flap: 0.54,
    flapDelay: 0.27,
    y25: '26px',
    y50: '-18px',
    y75: '22px',
    y100: '6px',
    rot0: '3deg',
    rot25: '6deg',
    rot50: '-5deg',
    rot75: '4deg',
    rot100: '1deg',
    color: '#5f4987',
    opacity: 0.46
  },
  {
    top: '38%',
    width: 68,
    duration: 7.8,
    delay: 1.55,
    flap: 0.47,
    flapDelay: 0.11,
    y25: '-30px',
    y50: '20px',
    y75: '-24px',
    y100: '-6px',
    rot0: '-5deg',
    rot25: '-7deg',
    rot50: '5deg',
    rot75: '-6deg',
    rot100: '-1deg',
    color: '#836cb0',
    opacity: 0.66
  },
  {
    top: '58%',
    width: 82,
    duration: 7.1,
    delay: 1.35,
    flap: 0.43,
    flapDelay: 0.04,
    y25: '-34px',
    y50: '12px',
    y75: '-30px',
    y100: '-18px',
    rot0: '-6deg',
    rot25: '-8deg',
    rot50: '4deg',
    rot75: '-7deg',
    rot100: '-3deg',
    color: '#967fc4',
    opacity: 0.76
  },
  {
    top: '66%',
    width: 60,
    duration: 8.9,
    delay: 0.9,
    flap: 0.51,
    flapDelay: 0.23,
    y25: '-18px',
    y50: '26px',
    y75: '-14px',
    y100: '10px',
    rot0: '-3deg',
    rot25: '-5deg',
    rot50: '6deg',
    rot75: '-4deg',
    rot100: '2deg',
    color: '#725b9d',
    opacity: 0.56
  },
  {
    top: '22%',
    width: 76,
    duration: 7.3,
    delay: 1.85,
    flap: 0.45,
    flapDelay: 0.15,
    y25: '-40px',
    y50: '10px',
    y75: '-34px',
    y100: '-14px',
    rot0: '-6deg',
    rot25: '-9deg',
    rot50: '4deg',
    rot75: '-7deg',
    rot100: '-2deg',
    color: '#917ab8',
    opacity: 0.73
  },
  {
    top: '74%',
    width: 52,
    duration: 9.7,
    delay: 1.45,
    flap: 0.55,
    flapDelay: 0.09,
    y25: '20px',
    y50: '-22px',
    y75: '14px',
    y100: '-6px',
    rot0: '3deg',
    rot25: '5deg',
    rot50: '-6deg',
    rot75: '4deg',
    rot100: '-1deg',
    color: '#634d8c',
    opacity: 0.45
  },
  {
    top: '46%',
    width: 96,
    duration: 6.5,
    delay: 2.1,
    flap: 0.40,
    flapDelay: 0.19,
    y25: '-46px',
    y50: '14px',
    y75: '-38px',
    y100: '-20px',
    rot0: '-7deg',
    rot25: '-9deg',
    rot50: '5deg',
    rot75: '-8deg',
    rot100: '-3deg',
    color: '#b5a0e6',
    opacity: 0.84
  },
  {
    top: '63%',
    width: 66,
    duration: 8.1,
    delay: 2.4,
    flap: 0.48,
    flapDelay: 0.12,
    y25: '-26px',
    y50: '22px',
    y75: '-20px',
    y100: '-4px',
    rot0: '-4deg',
    rot25: '-6deg',
    rot50: '6deg',
    rot75: '-5deg',
    rot100: '-1deg',
    color: '#7e67ab',
    opacity: 0.64
  }
];

class AtmosphereService {
  constructor() {
    this.fogCanvas = null;
    this.batContainer = null;
    this.fx = null;
    this.width = 0;
    this.height = 0;
    this.running = false;
    this.rafId = null;
    this.puffs = [];
    this.hasLaunchedBats = false;
    this.handleResize = this.resize.bind(this);
  }

  injectBatStyles() {
    if (typeof document === 'undefined') return;
    let styleEl = document.getElementById('simurg-bat-flight-styles');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'simurg-bat-flight-styles';
      document.head.appendChild(styleEl);
    }

    styleEl.textContent = `
      @keyframes batFlyAcross {
        0% {
          transform: translate3d(-220px, 0px, 0) rotate(var(--bat-rot-0, -6deg));
          opacity: 0;
        }
        10% {
          opacity: var(--bat-opacity, 0.72);
        }
        25% {
          transform: translate3d(26vw, var(--bat-y-25, -34px), 0) rotate(var(--bat-rot-25, -8deg));
          opacity: var(--bat-opacity, 0.72);
        }
        50% {
          transform: translate3d(56vw, var(--bat-y-50, 18px), 0) rotate(var(--bat-rot-50, 5deg));
          opacity: var(--bat-opacity, 0.72);
        }
        75% {
          transform: translate3d(86vw, var(--bat-y-75, -28px), 0) rotate(var(--bat-rot-75, -7deg));
          opacity: var(--bat-opacity, 0.72);
        }
        92% {
          opacity: var(--bat-opacity, 0.72);
        }
        100% {
          transform: translate3d(calc(114vw + 240px), var(--bat-y-100, -12px), 0) rotate(var(--bat-rot-100, -2deg));
          opacity: 0;
        }
      }

      @keyframes batWingFlapLeft {
        0% {
          transform: rotate(24deg) scaleY(0.74) skewY(-7deg);
        }
        50% {
          transform: rotate(-2deg) scaleY(1.05) skewY(1deg);
        }
        100% {
          transform: rotate(-26deg) scaleY(0.8) skewY(8deg);
        }
      }

      @keyframes batWingFlapRight {
        0% {
          transform: rotate(-24deg) scaleY(0.74) skewY(7deg);
        }
        50% {
          transform: rotate(2deg) scaleY(1.05) skewY(-1deg);
        }
        100% {
          transform: rotate(26deg) scaleY(0.8) skewY(-8deg);
        }
      }

      @keyframes batBodyBob {
        0% {
          transform: translateY(3.5px);
        }
        100% {
          transform: translateY(-4.5px);
        }
      }

      .bat-flyer {
        position: absolute;
        left: -12%;
        pointer-events: none;
        will-change: transform, opacity;
        animation-name: batFlyAcross;
        animation-duration: var(--bat-duration, 7.2s);
        animation-delay: var(--bat-delay, 0s);
        animation-timing-function: cubic-bezier(0.25, 0.1, 0.25, 1);
        animation-iteration-count: 1;
        animation-fill-mode: forwards;
      }

      .bat-svg {
        display: block;
        width: 100%;
        height: auto;
        overflow: visible;
        filter: drop-shadow(0 0 12px rgba(157, 134, 194, 0.26));
        animation: batBodyBob var(--bat-flap, 0.45s) ease-in-out var(--bat-flap-delay, 0s) infinite alternate;
      }

      .bat-wing-left {
        transform-origin: 56px 28px;
        animation: batWingFlapLeft var(--bat-flap, 0.45s) ease-in-out var(--bat-flap-delay, 0s) infinite alternate;
      }

      .bat-wing-right {
        transform-origin: 64px 28px;
        animation: batWingFlapRight var(--bat-flap, 0.45s) ease-in-out var(--bat-flap-delay, 0s) infinite alternate;
      }
    `;
  }

  init(fogCanvas, batNode, enabled = true) {
    this.fogCanvas = fogCanvas;
    this.batContainer = this.ensureBatContainer(batNode);

    this.injectBatStyles();

    if (this.fogCanvas) {
      this.fx = this.fogCanvas.getContext('2d');
      this.resize();
      window.addEventListener('resize', this.handleResize, { passive: true });

      const { fogPuffCount } = THEME_CONFIG.atmosphere;
      this.puffs = Array.from({ length: fogPuffCount }, () => ({
        x: Math.random(),
        y: 0.55 + Math.random() * 0.45,
        r: 220 + Math.random() * 260,
        s: 0.00007 + Math.random() * 0.00014
      }));
    }

    if (enabled && !this.hasLaunchedBats) {
      this.launchOneTimeBats();
    }

    this.setEnabled(enabled);
  }

  ensureBatContainer(batNode) {
    if (typeof document === 'undefined') return null;
    const existing = batNode || document.getElementById('bats');
    if (!existing) return null;

    if (existing.tagName && existing.tagName.toLowerCase() === 'canvas') {
      const div = document.createElement('div');
      div.id = 'bats';
      div.className = 'fixed inset-0 z-[2] pointer-events-none overflow-hidden';
      div.setAttribute('aria-hidden', 'true');
      existing.replaceWith(div);
      return div;
    }

    return existing;
  }

  createBatSvgMarkup() {
    return `
      <svg class="bat-svg" viewBox="0 0 120 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
          class="bat-wing-left"
          fill="currentColor"
          stroke="none"
          d="M56 25 C43 11 23 7 3 14 C11 22 14 31 11 39 C22 31 31 34 36 43 C42 35 49 36 56 40 Z"
        />
        <path
          class="bat-wing-right"
          fill="currentColor"
          stroke="none"
          d="M64 25 C77 11 97 7 117 14 C109 22 106 31 109 39 C98 31 89 34 84 43 C78 35 71 36 64 40 Z"
        />
        <path
          class="bat-body"
          fill="currentColor"
          stroke="none"
          d="M60 22 L56 12 L54 24 C53 28 53 35 55 41 L60 49 L65 41 C67 35 67 28 66 24 L64 12 Z"
        />
      </svg>
    `;
  }

  launchOneTimeBats() {
    if (this.hasLaunchedBats || !this.batContainer) return;
    this.hasLaunchedBats = true;

    if (this.batContainer.dataset.batsLaunched === 'true') {
      return;
    }
    this.batContainer.dataset.batsLaunched = 'true';
    this.batContainer.innerHTML = '';

    let remainingBats = BAT_FLIGHT_CONFIG.length;

    const cleanupContainer = () => {
      if (this.batContainer && this.batContainer.parentNode) {
        this.batContainer.style.display = 'none';
        this.batContainer.innerHTML = '';
        this.batContainer.remove();
        this.batContainer = null;
      }
    };

    BAT_FLIGHT_CONFIG.forEach((cfg) => {
      const batEl = document.createElement('div');
      batEl.className = 'bat-flyer';
      batEl.style.top = cfg.top;
      batEl.style.width = `${cfg.width}px`;
      batEl.style.color = cfg.color;
      batEl.style.setProperty('--bat-duration', `${cfg.duration}s`);
      batEl.style.setProperty('--bat-delay', `${cfg.delay}s`);
      batEl.style.setProperty('--bat-flap', `${cfg.flap}s`);
      batEl.style.setProperty('--bat-flap-delay', `${cfg.flapDelay}s`);
      batEl.style.setProperty('--bat-y-25', cfg.y25);
      batEl.style.setProperty('--bat-y-50', cfg.y50);
      batEl.style.setProperty('--bat-y-75', cfg.y75);
      batEl.style.setProperty('--bat-y-100', cfg.y100);
      batEl.style.setProperty('--bat-rot-0', cfg.rot0);
      batEl.style.setProperty('--bat-rot-25', cfg.rot25);
      batEl.style.setProperty('--bat-rot-50', cfg.rot50);
      batEl.style.setProperty('--bat-rot-75', cfg.rot75);
      batEl.style.setProperty('--bat-rot-100', cfg.rot100);
      batEl.style.setProperty('--bat-opacity', String(cfg.opacity));

      batEl.innerHTML = this.createBatSvgMarkup();

      batEl.addEventListener('animationend', (e) => {
        if (e.animationName === 'batFlyAcross') {
          batEl.remove();
          remainingBats -= 1;
          if (remainingBats <= 0) {
            cleanupContainer();
          }
        }
      });

      this.batContainer.appendChild(batEl);
    });

    const maxTotalMs =
      Math.max(...BAT_FLIGHT_CONFIG.map((c) => (c.duration + c.delay) * 1000)) + 500;
    setTimeout(cleanupContainer, maxTotalMs);
  }

  resize() {
    if (!this.fogCanvas) return;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.fogCanvas.width = this.width;
    this.fogCanvas.height = this.height;
  }

  setEnabled(enabled) {
    if (enabled && !this.running) {
      this.running = true;
      this.rafId = requestAnimationFrame(() => this.loop());
    } else if (!enabled && this.running) {
      this.running = false;
      if (this.rafId) cancelAnimationFrame(this.rafId);
      this.clear();
      if (this.batContainer) {
        this.batContainer.style.display = 'none';
      }
    } else if (!enabled) {
      this.clear();
      if (this.batContainer) {
        this.batContainer.style.display = 'none';
      }
    }
  }

  clear() {
    if (this.fx) this.fx.clearRect(0, 0, this.width, this.height);
  }

  loop() {
    if (!this.running) return;
    this.clear();

    if (this.fx) {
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
    }

    this.rafId = requestAnimationFrame(() => this.loop());
  }
}

export const atmosphereService = new AtmosphereService();
