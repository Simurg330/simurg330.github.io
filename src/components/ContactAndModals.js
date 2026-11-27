import { PORTFOLIO_DATA } from '../data/portfolio.data.js';
import { THEME_CONFIG } from '../config/theme.config.js';

function getChannelIcon(icon) {
  switch (icon) {
    case 'mail':
      return `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`;
    case 'github':
      return `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`;
    case 'linkedin':
      return `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`;
    default:
      return `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`;
  }
}

/**
 * @layer Presentation Layer - Contact Section, Modals & Footer (İletişim, Modal ve Alt Bilgi Katmanı)
 */
export function renderContact(state) {
  const { contact } = PORTFOLIO_DATA;

  const channelsHtml = contact.channels
    .map(
      (ch) => `
      <a
        href="${ch.href}"
        ${ch.href.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}
        class="gothic-card p-5 flex items-center justify-between gap-4 group"
      >
        <div class="flex items-center gap-3.5 min-w-0">
          <div class="w-10 h-10 rounded bg-sanctum border border-amethyst/30 flex items-center justify-center text-amethyst-light group-hover:text-amethyst-bright group-hover:border-amethyst transition-colors shrink-0">
            ${getChannelIcon(ch.icon)}
          </div>
          <div class="min-w-0">
            <span class="block font-display text-xs tracking-[0.16em] uppercase text-amethyst-muted">
              ${ch.label}
            </span>
            <span class="block font-sans text-sm text-amethyst-bright truncate">
              ${ch.value}
            </span>
          </div>
        </div>
        <span class="font-display text-[11px] tracking-widest uppercase text-amethyst group-hover:translate-x-1 transition-transform shrink-0">
          →
        </span>
      </a>
    `
    )
    .join('');

  return `
    <section id="contact" class="py-24 px-5 sm:px-8 max-w-6xl mx-auto">
      <!-- Bölüm Başlığı -->
      <div class="mb-12">
        <div class="flex items-center gap-4">
          <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
            ${contact.numeral}
          </span>
          <h2 class="font-gothic text-4xl sm:text-5xl text-amethyst-bright font-normal">
            ${contact.title}
          </h2>
          <div class="flex-1 h-[1px] bg-gradient-to-r from-amethyst-dark to-transparent"></div>
        </div>
        <p class="mt-3 font-serif italic text-lg sm:text-xl text-amethyst-muted">
          ${contact.subtitle}
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <!-- Sol Sütun: Doğrudan İletişim Kanalları -->
        <div class="lg:col-span-5 space-y-4">
          <div class="p-4 rounded bg-sanctum/80 border border-amethyst/25 flex items-start gap-3">
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 mt-1.5 shrink-0"></span>
            <div>
              <p class="font-sans text-xs sm:text-sm text-parchment/90 leading-relaxed">
                ${contact.availability}
              </p>
              <button
                type="button"
                data-action="copy-email"
                class="mt-2 inline-flex items-center gap-1.5 font-display text-[11px] tracking-[0.16em] uppercase text-amethyst-light hover:text-amethyst-bright"
              >
                <span>📋 E-posta Adresini Kopyala</span>
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 gap-3.5">
            ${channelsHtml}
          </div>
        </div>

        <!-- Sağ Sütun: Node.js Destekli Etkileşimli İletişim Formu -->
        <div class="lg:col-span-7">
          <form id="contact-form" class="gothic-card p-6 sm:p-8 space-y-5">
            <div class="flex items-center justify-between border-b border-amethyst/15 pb-4">
              <div>
                <h3 class="font-display text-base sm:text-lg tracking-[0.15em] uppercase text-amethyst-bright">
                  Hızlı Mesaj Gönder
                </h3>
                <p class="font-sans text-xs text-amethyst-muted mt-0.5">
                  Node.js API katmanı (<code class="text-amethyst-light">POST /api/contact</code>) üzerinden doğrudan iletilir.
                </p>
              </div>
              <span class="font-gothic text-2xl text-amethyst/50">✦</span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="contact-name" class="block font-display text-[11px] tracking-[0.16em] uppercase text-amethyst-light mb-1.5">
                  Adınız Soyadınız *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Örn: İrem Naz Aytar"
                  class="w-full px-3.5 py-2.5 rounded bg-obsidian/90 border border-amethyst/30 focus:border-amethyst text-sm font-sans text-amethyst-bright placeholder-amethyst-muted/50 focus:outline-none focus:ring-1 focus:ring-amethyst"
                />
              </div>
              <div>
                <label for="contact-email" class="block font-display text-[11px] tracking-[0.16em] uppercase text-amethyst-light mb-1.5">
                  E-posta Adresiniz *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="ornek@eposta.com"
                  class="w-full px-3.5 py-2.5 rounded bg-obsidian/90 border border-amethyst/30 focus:border-amethyst text-sm font-sans text-amethyst-bright placeholder-amethyst-muted/50 focus:outline-none focus:ring-1 focus:ring-amethyst"
                />
              </div>
            </div>

            <div>
              <label for="contact-subject" class="block font-display text-[11px] tracking-[0.16em] uppercase text-amethyst-light mb-1.5">
                Konu
              </label>
              <select
                id="contact-subject"
                name="subject"
                class="w-full px-3.5 py-2.5 rounded bg-obsidian/90 border border-amethyst/30 focus:border-amethyst text-sm font-sans text-amethyst-bright focus:outline-none focus:ring-1 focus:ring-amethyst"
              >
                <option value="Proje & Yazılım İşbirliği">Proje & Yazılım İşbirliği</option>
                <option value="Topluluk & Teknik Etkinlik (HSD)">Topluluk & Teknik Etkinlik (HSD)</option>
                <option value="Tanışma & Genel İletişim">Tanışma & Genel İletişim</option>
              </select>
            </div>

            <div>
              <label for="contact-message" class="block font-display text-[11px] tracking-[0.16em] uppercase text-amethyst-light mb-1.5">
                Mesajınız *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                required
                placeholder="Merhaba Simurg, birlikte bir proje veya etkinlik üzerine konuşmak isterim..."
                class="w-full px-3.5 py-2.5 rounded bg-obsidian/90 border border-amethyst/30 focus:border-amethyst text-sm font-sans text-amethyst-bright placeholder-amethyst-muted/50 focus:outline-none focus:ring-1 focus:ring-amethyst resize-y"
              ></textarea>
            </div>

            ${
              state.contactForm.status
                ? `
              <div class="p-3.5 rounded border text-xs font-sans ${
                state.contactForm.status === 'success'
                  ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-200'
                  : 'bg-rose-950/50 border-rose-500/40 text-rose-200'
              }">
                ${state.contactForm.message}
              </div>
            `
                : ''
            }

            <div class="flex flex-wrap items-center justify-between gap-4 pt-2">
              <span class="font-sans text-xs text-amethyst-muted">
                * işaretli alanlar zorunludur.
              </span>
              <button
                type="submit"
                ${state.contactForm.submitting ? 'disabled' : ''}
                class="gothic-btn-primary disabled:opacity-50"
              >
                <span>${state.contactForm.submitting ? 'Gönderiliyor...' : 'Mesajı İlet'}</span>
                <span>✦</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  `;
}

export function renderModalsAndFooter(state) {
  const project = state.selectedProject;

  const projectModalHtml = project
    ? `
    <div
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/85 backdrop-blur-md"
      data-action="backdrop-close"
    >
      <div class="gothic-card max-w-xl w-full p-7 sm:p-9 relative max-h-[90vh] overflow-y-auto" onclick="event.stopPropagation()">
        <button
          type="button"
          data-action="close-modal"
          aria-label="Kapat"
          class="absolute top-5 right-5 w-9 h-9 rounded border border-amethyst/30 bg-obsidian text-amethyst-light hover:border-amethyst flex items-center justify-center"
        >
          ✕
        </button>

        <div class="flex items-center gap-2 mb-3">
          <span class="font-display text-xs tracking-[0.2em] uppercase text-amethyst">
            Bölüm ${project.numeral}
          </span>
          <span class="text-amethyst/40">•</span>
          <span class="font-display text-xs tracking-wider uppercase text-amethyst-muted">
            ${project.categoryLabel}
          </span>
        </div>

        <h3 class="font-display text-2xl sm:text-3xl text-amethyst-bright mb-4">
          ${project.title}
        </h3>

        <p class="font-sans text-sm sm:text-base text-parchment/90 leading-relaxed mb-6">
          ${project.description}
        </p>

        <div class="mb-6">
          <h4 class="font-display text-xs tracking-[0.18em] uppercase text-amethyst-light mb-3">
            Öne Çıkan Kazanımlar & Detaylar
          </h4>
          <ul class="space-y-2 border-l-2 border-amethyst/40 pl-4">
            ${(project.achievements || [])
              .map(
                (a) => `
              <li class="font-sans text-xs sm:text-sm text-parchment/85 flex items-start gap-2">
                <span class="text-amethyst">✦</span>
                <span>${a}</span>
              </li>
            `
              )
              .join('')}
          </ul>
        </div>

        <div class="flex flex-wrap gap-2 mb-7">
          ${project.tags
            .map(
              (t) =>
                `<span class="px-3 py-1 text-xs font-display border border-amethyst/30 bg-sanctum text-amethyst-light">${t}</span>`
            )
            .join('')}
        </div>

        <div class="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-amethyst/20">
          <button type="button" data-action="close-modal" class="gothic-btn-secondary">
            Kapat
          </button>
          ${
            project.link
              ? `
            <a
              href="${project.link}"
              ${project.link.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}
              data-action="close-modal"
              class="gothic-btn-primary"
            >
              <span>${project.linkLabel || 'Projeye Git'}</span>
              <span>↗</span>
            </a>
          `
              : ''
          }
        </div>
      </div>
    </div>
  `
    : '';

  const architectureModalHtml = state.architectureModalOpen
    ? `
    <div
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/85 backdrop-blur-md"
      data-action="backdrop-close"
    >
      <div class="gothic-card max-w-2xl w-full p-7 sm:p-9 relative max-h-[90vh] overflow-y-auto" onclick="event.stopPropagation()">
        <button
          type="button"
          data-action="close-modal"
          aria-label="Kapat"
          class="absolute top-5 right-5 w-9 h-9 rounded border border-amethyst/30 bg-obsidian text-amethyst-light hover:border-amethyst flex items-center justify-center"
        >
          ✕
        </button>

        <div class="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded bg-amethyst/15 border border-amethyst/35 text-xs font-display tracking-widest uppercase text-amethyst-light">
          <span>✦ Sistem Mimarisi & Node.js Katmanı</span>
        </div>

        <h3 class="font-display text-2xl text-amethyst-bright mb-2">
          5 Katmanlı Frontend & Node.js Mimarisi
        </h3>
        <p class="font-sans text-xs sm:text-sm text-amethyst-muted mb-6">
          Uygulama; sorumlulukların ayrılması (Separation of Concerns) prensibiyle aşağıdaki bağımsız katmanlardan oluşur:
        </p>

        <div class="space-y-3 mb-6">
          ${THEME_CONFIG.architectureLayers
            .map(
              (layer, idx) => `
            <div class="p-3.5 rounded bg-sanctum/80 border border-amethyst/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div class="flex items-center gap-3">
                <span class="w-7 h-7 rounded bg-amethyst/20 border border-amethyst/40 font-display text-xs text-amethyst-bright flex items-center justify-center">
                  0${idx + 1}
                </span>
                <div>
                  <h4 class="font-display text-xs tracking-wider uppercase text-amethyst-bright">
                    ${layer.name}
                  </h4>
                  <p class="font-sans text-xs text-parchment/75">${layer.tech}</p>
                </div>
              </div>
              <code class="text-[11px] font-mono px-2.5 py-1 rounded bg-obsidian/80 border border-amethyst/20 text-amethyst-light">
                ${layer.path}
              </code>
            </div>
          `
            )
            .join('')}
        </div>

        <div class="p-4 rounded bg-obsidian/90 border border-amethyst/30 flex items-center justify-between text-xs font-sans">
          <div class="flex items-center gap-2.5">
            <span class="w-2.5 h-2.5 rounded-full ${
              state.serverStatus.online ? 'bg-emerald-400' : 'bg-amethyst'
            }"></span>
            <span class="text-parchment">Çalışma Zamanı Durumu: <b>${state.serverStatus.label}</b></span>
          </div>
          <code class="text-amethyst-light">npm run dev</code>
        </div>
      </div>
    </div>
  `
    : '';

  const toastHtml = state.toast
    ? `
    <div class="fixed bottom-6 right-6 z-50 gothic-card px-5 py-3.5 border-amethyst shadow-glow-lg flex items-center gap-3 max-w-sm">
      <span class="text-amethyst-light text-lg">✦</span>
      <p class="font-sans text-xs sm:text-sm text-amethyst-bright">${state.toast.message}</p>
    </div>
  `
    : '';

  return `
    ${projectModalHtml}
    ${architectureModalHtml}
    ${toastHtml}

    <footer class="relative z-10 border-t border-amethyst/20 bg-obsidian/90 py-12 px-5 sm:px-8 text-center">
      <div class="max-w-6xl mx-auto flex flex-col items-center gap-4">
        <div class="flex items-center justify-center gap-4 text-amethyst">
          <span class="w-16 h-[1px] bg-gradient-to-r from-transparent to-amethyst"></span>
          <span class="text-xs tracking-[0.35em]">✦ ❖ ✦</span>
          <span class="w-16 h-[1px] bg-gradient-to-l from-transparent to-amethyst"></span>
        </div>

        <p class="font-gothic text-2xl text-amethyst-light">Simurg</p>

        <p class="font-sans text-xs sm:text-sm text-amethyst-muted">
          © 2026 Simurg (İrem Naz Aytar) · Gecenin kanatları altında · Katmanlı Mimari & Tailwind CSS
        </p>

        <div class="flex items-center gap-6 pt-2 text-xs font-display tracking-[0.18em] uppercase text-amethyst-light">
          <a href="#home" class="hover:text-amethyst-bright transition-colors">Yukarı Çık ↑</a>
          <button
            type="button"
            data-action="open-architecture"
            class="hover:text-amethyst-bright transition-colors"
          >
            Mimari Katmanlar
          </button>
        </div>
      </div>
    </footer>
  `;
}
