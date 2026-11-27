/**
 * @layer Service Layer - API (Node.js Sunucu İletişim Servisi)
 * Vite dev middleware ve Node.js sunucusundaki /api uç noktalarıyla haberleşir.
 * GitHub Pages gibi statik ortamlarda 404 konsol hatası üretmeden yerel veri katmanına geçer.
 */
function isStaticHosting() {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname || '';
  return host.endsWith('github.io') || window.location.protocol === 'file:';
}

export const ApiService = {
  async checkHealth() {
    if (isStaticHosting()) {
      return {
        online: false,
        checking: false,
        label: 'Statik Mod (Yerel Veri Katmanı)'
      };
    }

    try {
      const response = await fetch('./api/health', {
        headers: { Accept: 'application/json' }
      });
      if (!response.ok) throw new Error('API yanıt vermedi');
      const data = await response.json();
      return {
        online: true,
        checking: false,
        label: 'Node.js API Aktif',
        details: data
      };
    } catch {
      return {
        online: false,
        checking: false,
        label: 'Statik Mod (Yerel Veri Katmanı)'
      };
    }
  },

  async sendContactMessage(payload) {
    if (isStaticHosting()) {
      const mailtoBody = `Gönderen: ${payload.name} (${payload.email})\n\nMesaj:\n${payload.message}`;
      window.location.href = `mailto:iremnaytar5115@gmail.com?subject=${encodeURIComponent(
        (payload.subject || 'Portfolyo İletişim') + ' — ' + payload.name
      )}&body=${encodeURIComponent(mailtoBody)}`;
      return {
        success: true,
        message: 'Mesajınız e-posta istemcinize aktarıldı.'
      };
    }

    const response = await fetch('./api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    if (!response.ok || !data.success) {
      throw new Error(data.error || 'Mesaj gönderilirken bir hata oluştu.');
    }
    return data;
  }
};
