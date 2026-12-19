import { Container, Heading } from '@/components/dental-design';
import { boyVisitPhoto, girlVisitPhoto } from '@/assets/images';

function Sparkle() {
  return <svg className="team-sparkle" width="32" height="32" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 1c1.2 8.2 5.8 12.8 14 14-8.2 1.200-12.800 5.800-14 14-1.200-8.200-5.800-12.800-14-14 8.200-1.200 12.800-5.800 14-14Z" /></svg>;
}

/** Section 7: the third location. DOM order is the mobile order (text, then both photos); the grid places the text between the photos on wider screens. */
export function DentalTeamSection() {
  return <section className="team-section" aria-labelledby="team-heading"><Container className="team-container">
    <Heading level={2} id="team-heading" className="package-heading coverage-heading team-heading">
      <span className="package-heading-line">Nuestra tercera ubicación,</span>
      <span className="package-highlight-wrap"><span className="package-highlight">la misma atención de confianza</span></span>
    </Heading>
    <div className="team-grid">
      <div className="team-copy">
        <Sparkle />
        <h3 className="team-title">¡Kidz & Family Dental Center sigue creciendo!</h3>
        <p className="team-text">Kensington es nuestra tercera ubicación. Nuestro equipo de dentistas con experiencia ofrece atención dental personalizada para niños, ahora más cerca de más familias de Maryland.</p>
      </div>
      <img className="team-photo team-photo-first" src={boyVisitPhoto.src} srcSet={boyVisitPhoto.srcSet} sizes="(min-width: 1200px) 320px, (min-width: 768px) 28vw, 46vw" alt="Un dentista atiende a un niño recostado en el sillón dental." width="1122" height="1402" loading="lazy" decoding="async" />
      <img className="team-photo team-photo-second" src={girlVisitPhoto.src} srcSet={girlVisitPhoto.srcSet} sizes="(min-width: 1200px) 320px, (min-width: 768px) 28vw, 46vw" alt="Una profesional dental le muestra una caja de sorpresas a una niña sentada en el sillón dental." width="1122" height="1402" loading="lazy" decoding="async" />
    </div>
  </Container></section>;
}
