import { renderAboutSection, renderSkillsView } from '../../components/About.js';

/**
 * @layer Mobile Presentation Layer - About & Skills Sections (Mobil Hakkımda ve Yetkinlikler Katmanı)
 * Mobilde tek sayfa dikey akışta Hakkımda (güncel biyografi, gotik filigranlı portre, 3'lü vurgu kartı)
 * ve hemen altında filtre butonsuz Yetkinlikler bölümünü alt alta sunar.
 */
export function renderAbout(state) {
  return `
    ${renderAboutSection(state)}
    ${renderSkillsView(state)}
  `;
}
