/**
 * @layer Configuration Layer (Konfigürasyon Katmanı)
 * Uygulama genelindeki tema, navigasyon ve atmosferik motor ayarlarını barındırır.
 */
export const THEME_CONFIG = {
  brand: {
    name: 'Simurg',
    realName: 'İrem Naz Aytar',
    role: 'Yazılım Geliştirici',
    motto: 'Gecenin kanatları altında temiz, hızlı ve zarif dijital deneyimler.'
  },
  navigation: [
    { id: 'home', label: 'Başlangıç', numeral: '0' },
    { id: 'about', label: 'Hakkımda', numeral: 'I' },
    { id: 'skills', label: 'Yetkinlikler', numeral: 'II' },
    { id: 'projects', label: 'Projeler', numeral: 'III' },
    { id: 'writing', label: 'Yazılar', numeral: 'IV' },
    { id: 'journey', label: 'Deneyim & Eğitim', numeral: 'V' },
    { id: 'contact', label: 'İletişim', numeral: 'VI' }
  ],
  atmosphere: {
    defaultEnabled: true,
    batCount: 11,
    fogPuffCount: 8,
    parallaxFactor: 0.22
  },
  architectureLayers: [
    { id: 'presentation', name: 'Sunum & UI Katmanı', tech: 'Tailwind CSS + Modüler Bileşenler', path: 'src/components/*' },
    { id: 'state', name: 'Durum (State) Katmanı', tech: 'Reactive Pub/Sub Store', path: 'src/state/store.js' },
    { id: 'service', name: 'Servis & İş Mantığı Katmanı', tech: 'API, Storage & Canvas Atmosfer Motoru', path: 'src/services/*' },
    { id: 'data', name: 'Veri & Konfigürasyon Katmanı', tech: 'Yapılandırılmış Veri Modeli', path: 'src/data/* & src/config/*' },
    { id: 'server', name: 'Sunucu & API Katmanı', tech: 'Node.js HTTP / Vite Middleware', path: 'server/api.js & server/index.js' }
  ]
};
