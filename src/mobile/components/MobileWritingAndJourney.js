import { renderWritingView, renderJourneyView } from '../../components/WritingAndJourney.js';

/**
 * @layer Mobile Presentation Layer - Writing & Journey Sections (Mobil Yazılar ve Deneyim & Eğitim Katmanı)
 */
export function renderWritingAndJourney(state) {
  return `
    ${renderWritingView(state)}
    ${renderJourneyView(state)}
  `;
}
