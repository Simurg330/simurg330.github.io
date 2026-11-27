import { StorageService } from '../services/storage.service.js';
import { THEME_CONFIG } from '../config/theme.config.js';

/**
 * @layer State Management Layer (Durum Yönetimi Katmanı)
 * Reaktif Pub/Sub deseni ile UI bileşenleri arasındaki durumu merkezi olarak yönetir.
 */
class Store {
  constructor() {
    this.state = {
      activeSection: 'home',
      scrollProgress: 0,
      projectCategory: 'all',
      skillCategory: 'all',
      selectedProject: null,
      architectureModalOpen: false,
      mobileMenuOpen: false,
      atmosphereEnabled: StorageService.get('atmosphere_enabled', THEME_CONFIG.atmosphere.defaultEnabled),
      serverStatus: { online: false, checking: true, label: 'Node.js Katmanı Kontrol Ediliyor...' },
      contactForm: { submitting: false, status: null, message: '' },
      toast: null
    };
    this.listeners = new Set();
  }

  getState() {
    return this.state;
  }

  setState(partial) {
    const nextState = typeof partial === 'function' ? partial(this.state) : partial;
    this.state = { ...this.state, ...nextState };

    if ('atmosphereEnabled' in nextState) {
      StorageService.set('atmosphere_enabled', this.state.atmosphereEnabled);
    }

    this.notify();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    for (const listener of this.listeners) {
      listener(this.state);
    }
  }

  showToast(message, type = 'info') {
    this.setState({ toast: { id: Date.now(), message, type } });
    if (this._toastTimer) clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      this.setState({ toast: null });
    }, 3600);
  }
}

export const appStore = new Store();
