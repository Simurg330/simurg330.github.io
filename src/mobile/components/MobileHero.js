import { renderHero as renderDesktopHero } from '../../components/Hero.js';

/**
 * @layer Mobile Presentation Layer - Hero Section (Mobil Başlangıç Katmanı)
 * Masaüstündeki gotik filigran çerçeveli, #783F97 paletli, "Selçuk Üniversitesi · Bilgisayar Mühendisliği | HSD Selçuk Core Team Member"
 * alt başlıklı ve büyütülmüş "Keşfet" CTA butonlu Hero görünümünü mobil uyumlu (width: 92vw; padding: 28px 20px;) olarak sunar.
 */
export function renderHero(state) {
  return renderDesktopHero(state);
}
