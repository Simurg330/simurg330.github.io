import { THEME_CONFIG } from '../config/theme.config.js';

/**
 * @layer Service Layer - Atmosphere Engine (Atmosferik Sis & Kesintisiz Tek Seferlik Yarasa Sürüsü Servisi)
 * - Sis (fog) efektini arka plan canvas katmanında yönetir.
 * - Yarasaları (14 adet, 1.4x–1.8x büyütülmüş derinlikli ölçek) sayfa ilk yüklendiğinde yalnızca 1 kez
 *   soldan sağa hiçbir ara duraksama olmadan (linear yatay momentum + kesintisiz sinüs dalgası dikey süzülüş),
 *   1.5x uzatılmış uçuş süreleriyle (9.6s–14.6s) ve 0.45s–0.60s akıcı kanat çırpma döngüsüyle uçurur;
 *   ekranın sağından çıktıklarında DOM'dan tamamen kaldırır.
 */
const BAT_FLIGHT_CONFIG = [
  {
    top: '10%',
    width: 78,
    duration: 10.2,
    delay: 0.1,
    waveDuration: 3.4,
    flap: 0.48,
    flapDelay: 0.0,
    endY: '-24px',
    waveUp: '-28px',
    waveDown: '22px',
    rotUp: '-7deg',
    rotDown: '5deg',
    color: '#9b84c7',
    opacity: 0.78
  },
  {
    top: '18%',
    width: 94,
    duration: 9.6,
    delay: 0.65,
    waveDuration: 3.1,
    flap: 0.45,
    flapDelay: 0.16,
    endY: '-32px',
    waveUp: '-34px',
    waveDown: '24px',
    rotUp: '-8deg',
    rotDown: '5deg',
    color: '#b09be0',
    opacity: 0.85
  },
  {
    top: '26%',
    width: 56,
    duration: 12.9,
    delay: 0.35,
    waveDuration: 4.2,
    flap: 0.56,
    flapDelay: 0.09,
    endY: '-14px',
    waveUp: '22px',
    waveDown: '-24px',
    rotUp: '5deg',
    rotDown: '-6deg',
    color: '#6e5799',
    opacity: 0.52
  },
  {
    top: '33%',
    width: 72,
    duration: 11.1,
    delay: 1.25,
    waveDuration: 3.6,
    flap: 0.50,
    flapDelay: 0.24,
    endY: '12px',
    waveUp: '-26px',
    waveDown: '24px',
    rotUp: '-6deg',
    rotDown: '6deg',
    color: '#8871b5',
    opacity: 0.70
  },
  {
    top: '14%',
    width: 62,
    duration: 12.3,
    delay: 1.85,
    waveDuration: 3.9,
    flap: 0.53,
    flapDelay: 0.07,
    endY: '-18px',
    waveUp: '-22px',
    waveDown: '20px',
    rotUp: '-6deg',
    rotDown: '4deg',
    color: '#7a63a6',
    opacity: 0.62
  },
  {
    top: '42%',
    width: 88,
    duration: 10.0,
    delay: 1.55,
    waveDuration: 3.2,
    flap: 0.46,
    flapDelay: 0.20,
    endY: '-22px',
    waveUp: '-32px',
    waveDown: '22px',
    rotUp: '-8deg',
    rotDown: '5deg',
    color: '#a38cd1',
    opacity: 0.82
  },
  {
    top: '50%',
    width: 54,
    duration: 14.1,
    delay: 0.90,
    waveDuration: 4.5,
    flap: 0.58,
    flapDelay: 0.30,
    endY: '10px',
    waveUp: '24px',
    waveDown: '-20px',
    rotUp: '5deg',
    rotDown: '-5deg',
    color: '#5f4987',
    opacity: 0.46
  },
  {
    top: '38%',
    width: 68,
    duration: 11.7,
    delay: 2.30,
    waveDuration: 3.7,
    flap: 0.51,
    flapDelay: 0.13,
    endY: '-12px',
    waveUp: '-26px',
    waveDown: '22px',
    rotUp: '-7deg',
    rotDown: '5deg',
    color: '#836cb0',
    opacity: 0.66
  },
  {
    top: '58%',
    width: 82,
    duration: 10.6,
    delay: 2.00,
    waveDuration: 3.4,
    flap: 0.47,
    flapDelay: 0.05,
    endY: '-24px',
    waveUp: '-30px',
    waveDown: '20px',
    rotUp: '-7deg',
    rotDown: '4deg',
    color: '#967fc4',
    opacity: 0.76
  },
  {
    top: '66%',
    width: 60,
    duration: 13.4,
    delay: 1.35,
    waveDuration: 4.1,
    flap: 0.55,
    flapDelay: 0.26,
    endY: '14px',
    waveUp: '-20px',
    waveDown: '24px',
    rotUp: '-5deg',
    rotDown: '6deg',
    color: '#725b9d',
    opacity: 0.56
  },
  {
    top: '22%',
    width: 76,
    duration: 11.0,
    delay: 2.75,
    waveDuration: 3.5,
    flap: 0.49,
    flapDelay: 0.17,
    endY: '-20px',
    waveUp: '-32px',
    waveDown: '18px',
    rotUp: '-8deg',
    rotDown: '4deg',
    color: '#917ab8',
    opacity: 0.73
  },
  {
    top: '74%',
    width: 52,
    duration: 14.6,
    delay: 2.15,
    waveDuration: 4.6,
    flap: 0.60,
    flapDelay: 0.11,
    endY: '-10px',
    waveUp: '20px',
    waveDown: '-22px',
    rotUp: '4deg',
    rotDown: '-6deg',
    color: '#634d8c',
    opacity: 0.45
  },
  {
    top: '46%',
    width: 96,
    duration: 9.8,
    delay: 3.10,
    waveDuration: 3.2,
    flap: 0.45,
    flapDelay: 0.22,
    endY: '-28px',
    waveUp: '-36px',
    waveDown: '22px',
    rotUp: '-8deg',
    rotDown: '5deg',
    color: '#b5a0e6',
    opacity: 0.84
  },
  {
    top: '63%',
    width: 66,
    duration: 12.2,
    delay: 3.50,
    waveDuration: 3.8,
    flap: 0.52,
    flapDelay: 0.14,
    endY: '-8px',
    waveUp: '-24px',
    waveDown: '22px',
    rotUp: '-6deg',
    rotDown: '5deg',
    color: '#7e67ab',
    opacity: 0.64
  }
];

class AtmosphereService {
  constructor() {
    this.fogCanvas = null;
    this.batContainer = null;
    this.starContainer = null;
    this.fx = null;
    this.width = 0;
    this.height = 0;
    this.running = false;
    this.rafId = null;
    this.puffs = [];
    this.hasLaunchedBats = false;
    this.hasInitializedStars = false;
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
      @keyframes simurgStarTwinkle {
        0% {
          opacity: var(--star-min-op, 0.15);
          transform: scale(0.85);
        }
        100% {
          opacity: var(--star-max-op, 0.85);
          transform: scale(1.15);
        }
      }

      .starfield-speck {
        position: absolute;
        border-radius: 9999px;
        pointer-events: none;
        will-change: opacity, transform;
        animation-name: simurgStarTwinkle;
        animation-duration: var(--star-dur, 4s);
        animation-delay: var(--star-delay, -2s);
        animation-timing-function: ease-in-out;
        animation-iteration-count: infinite;
        animation-direction: alternate;
      }

      .starfield-sparkle {
        position: absolute;
        pointer-events: none;
        will-change: opacity, transform;
        animation-name: simurgStarTwinkle;
        animation-duration: var(--star-dur, 4.5s);
        animation-delay: var(--star-delay, -1.5s);
        animation-timing-function: ease-in-out;
        animation-iteration-count: infinite;
        animation-direction: alternate;
      }

      @keyframes batFlyAcross {
        0% {
          transform: translate3d(-240px, 0px, 0);
        }
        100% {
          transform: translate3d(calc(114vw + 260px), var(--bat-end-y, -20px), 0);
        }
      }

      @keyframes batOpacityEnvelope {
        0% {
          opacity: 0;
        }
        7% {
          opacity: var(--bat-opacity, 0.72);
        }
        93% {
          opacity: var(--bat-opacity, 0.72);
        }
        100% {
          opacity: 0;
        }
      }

      @keyframes batGlideWave {
        0% {
          transform: translate3d(0, var(--bat-wave-up, -28px), 0) rotate(var(--bat-rot-up, -7deg));
        }
        100% {
          transform: translate3d(0, var(--bat-wave-down, 22px), 0) rotate(var(--bat-rot-down, 5deg));
        }
      }

      @keyframes batWingFlapLeft {
        0% {
          transform: rotate(24deg) scaleY(0.75) skewY(-6deg);
        }
        100% {
          transform: rotate(-25deg) scaleY(0.84) skewY(7deg);
        }
      }

      @keyframes batWingFlapRight {
        0% {
          transform: rotate(-24deg) scaleY(0.75) skewY(6deg);
        }
        100% {
          transform: rotate(25deg) scaleY(0.84) skewY(-7deg);
        }
      }

      @keyframes batBodyBob {
        0% {
          transform: translateY(3px);
        }
        100% {
          transform: translateY(-4px);
        }
      }

      .bat-flyer {
        position: absolute;
        left: -12%;
        opacity: 0;
        pointer-events: none;
        will-change: transform, opacity;
        animation-name: batFlyAcross, batOpacityEnvelope;
        animation-duration: var(--bat-duration, 11s), var(--bat-duration, 11s);
        animation-delay: var(--bat-delay, 0s), var(--bat-delay, 0s);
        animation-timing-function: linear, linear;
        animation-iteration-count: 1, 1;
        animation-fill-mode: forwards, forwards;
      }

      .bat-glide-arc {
        will-change: transform;
        animation: batGlideWave var(--bat-wave-duration, 3.5s) ease-in-out var(--bat-delay, 0s) infinite alternate;
      }

      .bat-svg {
        display: block;
        width: 100%;
        height: auto;
        overflow: visible;
        filter: drop-shadow(0 0 12px rgba(157, 134, 194, 0.26));
        animation: batBodyBob var(--bat-flap, 0.5s) ease-in-out var(--bat-flap-delay, 0s) infinite alternate;
      }

      .bat-wing-left {
        transform-origin: 56px 28px;
        animation: batWingFlapLeft var(--bat-flap, 0.5s) ease-in-out var(--bat-flap-delay, 0s) infinite alternate;
      }

      .bat-wing-right {
        transform-origin: 64px 28px;
        animation: batWingFlapRight var(--bat-flap, 0.5s) ease-in-out var(--bat-flap-delay, 0s) infinite alternate;
      }
    `;
  }

  init(fogCanvas, batNode, enabled = true) {
    this.fogCanvas = fogCanvas;
    this.batContainer = this.ensureBatContainer(batNode);

    this.injectBatStyles();
    this.initStarfield();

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

  initStarfield() {
    if (typeof document === 'undefined' || this.hasInitializedStars) return;
    this.hasInitializedStars = true;

    let container = document.getElementById('starfield');
    if (!container) {
      container = document.createElement('div');
      container.id = 'starfield';
      container.className = 'fixed inset-0 z-0 pointer-events-none overflow-hidden';
      container.setAttribute('aria-hidden', 'true');
      const backdrop = document.querySelector('.ambient-backdrop');
      if (backdrop && backdrop.parentNode) {
        backdrop.insertAdjacentElement('afterend', container);
      } else {
        document.body.prepend(container);
      }
    }

    this.starContainer = container;
    if (container.dataset.starsReady === 'true' && container.children.length > 0) {
      return;
    }
    container.dataset.starsReady = 'true';
    container.innerHTML = '';

    const palette = [
      { color: '#f3e8ff', glow: 'rgba(243, 232, 255, 0.75)' },
      { color: '#d8b4fe', glow: 'rgba(216, 180, 254, 0.7)' },
      { color: '#a855f7', glow: 'rgba(168, 85, 247, 0.65)' }
    ];

    const totalStars = 76;
    const sparkleCount = 11;
    const frag = document.createDocumentFragment();

    // Doğal dağılım için deterministik altın oran + hafif rastgelelik
    for (let i = 0; i < totalStars; i++) {
      const isSparkle = i < sparkleCount;
      const tone = palette[i % palette.length];
      const leftPct = ((i * 37.8 + (i % 7) * 5.3 + Math.random() * 4) % 97) + 1.5;
      const topPct = ((i * 23.4 + (i % 5) * 7.1 + Math.random() * 4) % 94) + 2;
      const duration = (2.5 + ((i * 0.47) % 3.5)).toFixed(2);
      const negDelay = (-0.15 - ((i * 0.63) % 5.8)).toFixed(2);
      const minOp = (0.14 + ((i % 4) * 0.04)).toFixed(2);
      const maxOp = (0.68 + ((i % 5) * 0.045)).toFixed(2);

      if (isSparkle) {
        const size = 5 + (i % 3); // 5px - 7px 4-point sparkle star
        const el = document.createElement('span');
        el.className = 'starfield-sparkle';
        el.style.left = `${leftPct.toFixed(2)}%`;
        el.style.top = `${topPct.toFixed(2)}%`;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.color = tone.color;
        el.style.filter = `drop-shadow(0 0 4px ${tone.glow})`;
        el.style.setProperty('--star-dur', `${duration}s`);
        el.style.setProperty('--star-delay', `${negDelay}s`);
        el.style.setProperty('--star-min-op', minOp);
        el.style.setProperty('--star-max-op', maxOp);
        el.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" d="M12 1.5 C13.1 8.4, 15.6 10.9, 22.5 12 C15.6 13.1, 13.1 15.6, 12 22.5 C10.9 15.6, 8.4 13.1, 1.5 12 C8.4 10.9, 10.9 8.4, 12 1.5 Z"/></svg>`;
        frag.appendChild(el);
      } else {
        const sizeChoices = [1, 1.4, 1.8, 2.2, 2.5];
        const size = sizeChoices[i % sizeChoices.length];
        const el = document.createElement('span');
        el.className = 'starfield-speck';
        el.style.left = `${leftPct.toFixed(2)}%`;
        el.style.top = `${topPct.toFixed(2)}%`;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.backgroundColor = tone.color;
        el.style.boxShadow = `0 0 ${Math.round(size * 3)}px ${tone.glow}`;
        el.style.setProperty('--star-dur', `${duration}s`);
        el.style.setProperty('--star-delay', `${negDelay}s`);
        el.style.setProperty('--star-min-op', minOp);
        el.style.setProperty('--star-max-op', maxOp);
        frag.appendChild(el);
      }
    }

    container.appendChild(frag);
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
      <div class="bat-glide-arc">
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
      </div>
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
      batEl.style.setProperty('--bat-wave-duration', `${cfg.waveDuration}s`);
      batEl.style.setProperty('--bat-flap', `${cfg.flap}s`);
      batEl.style.setProperty('--bat-flap-delay', `${cfg.flapDelay}s`);
      batEl.style.setProperty('--bat-end-y', cfg.endY);
      batEl.style.setProperty('--bat-wave-up', cfg.waveUp);
      batEl.style.setProperty('--bat-wave-down', cfg.waveDown);
      batEl.style.setProperty('--bat-rot-up', cfg.rotUp);
      batEl.style.setProperty('--bat-rot-down', cfg.rotDown);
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
      Math.max(...BAT_FLIGHT_CONFIG.map((c) => (c.duration + c.delay) * 1000)) + 600;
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
