import { useEffect, useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { useAppointmentModal } from '@/components/appointment-modal';
import { AccentStrokes, BookingAction, Card, Container, Heading, Tag } from '@/components/dental-design';
import { DentalPackageSection } from '@/components/dental-package';
import { DentalPreventionSection } from '@/components/dental-prevention';
import { DentalBenefitsSection } from '@/components/dental-benefits';
import { DentalCoverageSection } from '@/components/dental-coverage';
import { DentalLocationSection } from '@/components/dental-location';
import { DentalTeamSection } from '@/components/dental-team';
import { DentalFinalCTASection } from '@/components/dental-final-cta';
import { DentalInlineFormSection } from '@/components/dental-inline-form';
import { InsuranceMarquee } from '@/components/insurance-marquee';
import { SiteHeader } from '@/components/site-header';
import { FooterLegalRow } from '@/components/site-footer';
import { familyPhoto } from '@/assets/images';

const communities = ['Kensington', 'Rockville', 'North Bethesda', 'Aspen Hill', 'Wheaton', 'Takoma Park', 'Garrett Park', 'Glenmont', 'Silver Spring'];
const clinicAddress = '2901 University Blvd W, Kensington, MD 20895';
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinicAddress)}`;

function FamilyPhotograph() {
  return <div className="family-photo">
    <img src={familyPhoto.src} srcSet={familyPhoto.srcSet} sizes="(min-width: 1440px) 740px, (min-width: 960px) 52vw, (min-width: 768px) calc(100vw - 64px), calc(100vw - 40px)" alt="Una familia sonríe con sus hijos en KIDZ & Family Dental Center." width={familyPhoto.width} height={familyPhoto.height} loading="eager" fetchPriority="high" decoding="async" />
    <div className="spanish-sticker"><span>¡Hablamos<br />español!</span></div>
    <AccentStrokes className="sticker-strokes" />
  </div>;
}
function OfferArrow({ href, onBook }: { href: string | undefined; onBook: () => void }) {
  const label = 'Agenda tu chequeo dental por $150';
  const icon = <ArrowUpRight size={22} strokeWidth={1.5} aria-hidden="true" />;
  return href
    ? <a className="offer-arrow" href={href} aria-label={label}>{icon}</a>
    : <button type="button" className="offer-arrow" aria-label={label} onClick={onBook}>{icon}</button>;
}
function OfferCard({ href, onBook }: { href: string | undefined; onBook: () => void }) {
  return <Card tone="yellow" className="offer-card" aria-labelledby="offer-heading">
    <Heading level={3} id="offer-heading">¿No tienes seguro dental?</Heading>
    <div className="offer-content"><span className="offer-price">$150</span><div className="offer-details"><p className="offer-title">Chequeo dental</p><p className="offer-services"><span className="offer-service-list"><span className="offer-service">Examen</span><span className="offer-service"><span className="offer-dot"> · </span>Radiografías</span><br /><span className="offer-service">Limpieza dental</span><span className="offer-service"><span className="offer-dot"> · </span>Aplicación de flúor</span></span></p></div></div>
    <OfferArrow href={href} onBook={onBook} />
  </Card>;
}
function CommunitiesCard() {
  return <Card tone="lavender" className="communities-card" aria-labelledby="communities-heading">
    <Heading level={3} id="communities-heading">Estamos recibiendo nuevos pacientes de:</Heading>
    <div className="community-tags">{communities.map(name => <Tag key={name} highlighted={name === 'Kensington'}>{name}</Tag>)}<a className="nearby-communities" href={mapsUrl} target="_blank" rel="noopener noreferrer">{clinicAddress}</a></div>
  </Card>;
}
export function DentalLanding() {
  const { open: onBook, modal } = useAppointmentModal();
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return <div id="inicio" data-testid={hydrated ? 'landing-ready' : 'landing-loading'}>
    <SiteHeader href={undefined} onBook={onBook} />
    <main><Container className="hero-container"><section className="hero-grid" aria-labelledby="hero-heading">
      <div className="hero-copy"><div className="location-pill"><MapPin size={20} strokeWidth={1.75} aria-hidden="true" /><span>Maryland · Cerca de Westfield Wheaton Mall</span></div>
        <div className="headline-wrap"><Heading level={1} id="hero-heading">¿Cuándo fue el último chequeo dental de tu hijo?</Heading><AccentStrokes className="headline-strokes" /></div>
        <BookingAction className="hero-booking" href={undefined} onBook={onBook}>Agenda la cita de tu hijo</BookingAction>
      </div><FamilyPhotograph />
    </section><div className="bento-grid"><OfferCard href={undefined} onBook={onBook} /><CommunitiesCard /></div></Container>
      <InsuranceMarquee />
      <DentalInlineFormSection />
      <DentalPackageSection bookingHref={undefined} onBook={onBook} />
      <DentalPreventionSection bookingHref={undefined} onBook={onBook} />
      <DentalBenefitsSection bookingHref={undefined} onBook={onBook} />
      <DentalCoverageSection coverageHref={undefined} onVerify={onBook} />
      <DentalLocationSection />
      <DentalTeamSection />
      <DentalFinalCTASection bookingHref={undefined} onBook={onBook} />
    </main>
    <footer className="home-footer"><Container><FooterLegalRow /></Container></footer>
    {modal}
  </div>;
}
