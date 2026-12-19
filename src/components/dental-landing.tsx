import { useEffect, useState } from 'react';
import { ArrowUpRight, MapPin, Menu } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { AccentStrokes, BookingAction, Card, Container, Heading, Tag } from '@/components/dental-design';
import { ctaDestinations, type CtaDestinations } from '@/lib/cta-destinations';
import { DentalPackageSection } from '@/components/dental-package';
import { DentalPreventionSection } from '@/components/dental-prevention';
import { DentalBenefitsSection } from '@/components/dental-benefits';
import { DentalCoverageSection } from '@/components/dental-coverage';
import { DentalLocationSection } from '@/components/dental-location';
import { DentalTeamSection } from '@/components/dental-team';
import { DentalFinalCTASection } from '@/components/dental-final-cta';
import { InsuranceMarquee } from '@/components/insurance-marquee';
import logo from '@/assets/clinic-logo.png.asset.json';
import family from '@/assets/family.webp.asset.json';

const navigation = [
  { label: 'Chequeo dental', href: '#chequeo-dental' },
  { label: 'Nuestro consultorio', href: '#nuestro-consultorio' },
  { label: 'Seguros dentales', href: '#seguros-dentales' },
  { label: 'Ubicación', href: '#ubicacion' },
];
const communities = ['Kensington', 'Rockville', 'North Bethesda', 'Aspen Hill', 'Rockville Pike', 'Takoma Park', 'Garrett Park', 'College Park', 'Laurel'];

function Navigation({ mobile = false, onSelect }: { mobile?: boolean; onSelect?: () => void }) {
  return <nav className={mobile ? 'mobile-navigation' : 'desktop-navigation'} aria-label={mobile ? 'Navegación móvil' : 'Navegación principal'}>
    {navigation.map(item => <a key={item.href} href={item.href} onClick={onSelect}>{item.label}</a>)}
  </nav>;
}
function Header({ href, onBook }: { href: string | undefined; onBook: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="site-header"><Container>
    <div className="header-row">
      <a className="clinic-logo" href="#inicio" aria-label="KIDZ & Family Dental Center — Inicio"><img src={logo.url} alt="KIDZ & Family Dental Center" width="826" height="240" /></a>
      <Navigation />
      <BookingAction className="header-booking" href={href} onBook={onBook}>Agenda la cita</BookingAction>
      <button className="menu-toggle" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}><Menu size={28} strokeWidth={2} aria-hidden="true" /></button>
    </div>
    {menuOpen && <div id="mobile-menu" className="mobile-menu"><Navigation mobile onSelect={() => setMenuOpen(false)} /><BookingAction href={href} onBook={() => { setMenuOpen(false); onBook(); }}>Agenda la cita</BookingAction></div>}
  </Container></header>;
}
function FamilyPhotograph() {
  return <div className="family-photo">
    <img src={family.url} alt="Una familia sonríe con sus hijos en KIDZ & Family Dental Center." width="1149" height="1369" fetchPriority="high" />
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
    <div className="offer-content"><span className="offer-price">$150</span><div className="offer-details"><p className="offer-title">Chequeo dental</p><p>Examen · Radiografías<br />Aplicación de flúor</p></div></div>
    <OfferArrow href={href} onBook={onBook} />
  </Card>;
}
function CommunitiesCard() {
  return <Card tone="lavender" className="communities-card" aria-labelledby="communities-heading">
    <Heading level={3} id="communities-heading">Estamos recibiendo nuevos pacientes de:</Heading>
    <div className="community-tags">{communities.map(name => <Tag key={name} highlighted={name === 'Kensington'}>{name}</Tag>)}<span className="nearby-communities">Y comunidades cercanas.</span></div>
  </Card>;
}
const notices = {
  booking: { title: 'Reservas en línea pendientes', description: 'El enlace para agendar citas aún no está disponible. La integración de reservas está pendiente.' },
  coverage: { title: 'Verificación de cobertura pendiente', description: 'El enlace para verificar tu cobertura dental aún no está disponible.' },
};
export function DentalLanding({ destinations = ctaDestinations }: { destinations?: CtaDestinations } = {}) {
  const [notice, setNotice] = useState<keyof typeof notices | null>(null);
  const [shown, setShown] = useState<keyof typeof notices>('booking');
  const open = (kind: keyof typeof notices) => { setShown(kind); setNotice(kind); };
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const onBook = () => open('booking');
  return <div id="inicio" data-testid={hydrated ? 'landing-ready' : 'landing-loading'}>
    <Header href={destinations.header} onBook={onBook} />
    <main><Container className="hero-container"><section className="hero-grid" aria-labelledby="hero-heading">
      <div className="hero-copy"><div className="location-pill"><MapPin size={20} strokeWidth={1.75} aria-hidden="true" /><span>Maryland · Cerca de Westfield Wheaton Mall</span></div>
        <div className="headline-wrap"><Heading level={1} id="hero-heading">¿Cuándo fue el último chequeo dental de tu hijo?</Heading><AccentStrokes className="headline-strokes" /></div>
        <BookingAction className="hero-booking" href={destinations.hero} onBook={onBook}>Agenda la cita de tu hijo</BookingAction>
      </div><FamilyPhotograph />
    </section><div className="bento-grid"><OfferCard href={destinations.offerCard} onBook={onBook} /><CommunitiesCard /></div></Container>
      <InsuranceMarquee />
      <DentalPackageSection bookingHref={destinations.packageSection} onBook={onBook} />
      <DentalPreventionSection bookingHref={destinations.prevention} onBook={onBook} />
      <DentalBenefitsSection bookingHref={destinations.benefits} onBook={onBook} />
      <DentalCoverageSection coverageHref={destinations.coverage} onVerify={() => open('coverage')} />
      <DentalLocationSection />
      <DentalTeamSection />
      <DentalFinalCTASection bookingHref={destinations.finalCta} onBook={onBook} />
    </main>
    <Dialog open={notice !== null} onOpenChange={isOpen => { if (!isOpen) setNotice(null); }}><DialogContent className="booking-dialog"><DialogTitle>{notices[shown].title}</DialogTitle><DialogDescription>{notices[shown].description}</DialogDescription></DialogContent></Dialog>
  </div>;
}
