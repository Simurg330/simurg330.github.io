/**
 * @layer Service Layer - Storage (Depolama Servisi)
 * Kullanıcı UX tercihlerini (atmosfer efektleri vb.) kalıcı olarak saklar.
 */
const PREFIX = 'simurg_ux_';

export const StorageService = {
  get(key, fallback = null) {
    try {
      const raw = window.localStorage.getItem(PREFIX + key);
      return raw !== null ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },

  set(key, value) {
    try {
      window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      // Private browsing veya kota sınırında sessizce devam et
    }
  }
};
