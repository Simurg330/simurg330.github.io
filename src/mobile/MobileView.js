import { renderNavbar as renderMobileNavbar } from './components/MobileNavbar.js';
import { renderHero as renderMobileHero } from './components/MobileHero.js';
import { renderAbout as renderMobileAbout } from './components/MobileAbout.js';
import { renderProjects as renderMobileProjects } from './components/MobileProjects.js';
import { renderWritingAndJourney as renderMobileWritingAndJourney } from './components/MobileWritingAndJourney.js';
import {
  renderContact as renderMobileContact,
  renderModalsAndFooter as renderMobileModalsAndFooter
} from './components/MobileContactAndModals.js';

/**
 * @layer Mobile Presentation Layer (Mobil Web Sunum Katmanı)
 * Masaüstü (Desktop) düzenlemelerinden tamamen bağımsız olarak yalnızca mobil görünümü yönetir.
 */
export function renderMobileLayout(state) {
  return `
    ${renderMobileNavbar(state)}
    <main class="relative z-10" data-viewport="mobile">
      ${renderMobileHero(state)}
      ${renderMobileAbout(state)}
      ${renderMobileProjects(state)}
      ${renderMobileWritingAndJourney(state)}
      ${renderMobileContact(state)}
    </main>
    ${renderMobileModalsAndFooter(state)}
  `;
}
