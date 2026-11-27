/**
 * @layer Service Layer - API (Node.js Sunucu İletişim Servisi)
 * Vite dev middleware ve Node.js sunucusundaki /api uç noktalarıyla haberleşir.
 */
export const ApiService = {
  async checkHealth() {
    try {
      const response = await fetch('/api/health', {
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
    const response = await fetch('/api/contact', {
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
