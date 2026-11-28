import {
  renderContact as renderDesktopContact,
  renderModalsAndFooter as renderDesktopModalsAndFooter
} from '../../components/ContactAndModals.js';

/**
 * @layer Mobile Presentation Layer - Contact, Modals & Footer (Mobil İletişim, Modal ve Alt Bilgi Katmanı)
 */
export function renderContact(state) {
  return renderDesktopContact(state);
}

export function renderModalsAndFooter(state) {
  return renderDesktopModalsAndFooter(state);
}
