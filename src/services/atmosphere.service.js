import { THEME_CONFIG } from '../config/theme.config.js';

/**
 * @layer Service Layer - Atmosphere Engine (Atmosferik Canvas Servisi)
 * Sis (fog) ve yarasa (bats) animasyonlarını yüksek performanslı ve kullanıcı kontrollü (aç/kapat) olarak yönetir.
 */
class AtmosphereService {
  constructor() {
    this.fogCanvas = null;
    this.batCanvas = null;
    this.fx = null;
    this.bx = null;
    this.width = 0;
    this.height = 0;
    this.running = false;
    this.rafId = null;
    this.puffs = [];
    this.bats = [];
    this.handleResize = this.resize.bind(this);
  }

  init(fogCanvas, batCanvas, enabled = true) {
    this.fogCanvas = fogCanvas;
    this.batCanvas = batCanvas;
    if (!this.fogCanvas || !this.batCanvas) return;

    this.fx = this.fogCanvas.getContext('2d');
    this.bx = this.batCanvas.getContext('2d');

    this.resize();
    window.addEventListener('resize', this.handleResize, { passive: true });

    const { fogPuffCount, batCount } = THEME_CONFIG.atmosphere;

    this.puffs = Array.from({ length: fogPuffCount }, () => ({
      x: Math.random(),
      y: 0.55 + Math.random() * 0.45,
      r: 220 + Math.random() * 260,
      s: 0.00007 + Math.random() * 0.00014
    }));

    this.bats = Array.from({ length: batCount }, () => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height * 0.85,
      s: 0.35 + Math.random() * 0.75,
      v: 0.55 + Math.random() * 1.15,
      a: Math.random() * Math.PI * 2,
      f: Math.random() * 6
    }));

    this.setEnabled(enabled);
  }

  resize() {
    if (!this.fogCanvas || !this.batCanvas) return;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.fogCanvas.width = this.width;
    this.fogCanvas.height = this.height;
    this.batCanvas.width = this.width;
    this.batCanvas.height = this.height;
  }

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
  }

  clear() {
    if (this.fx) this.fx.clearRect(0, 0, this.width, this.height);
    if (this.bx) this.bx.clearRect(0, 0, this.width, this.height);
  }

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
  }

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
}

export const atmosphereService = new AtmosphereService();
