import { useEffect, useState } from 'react';
import { ArrowUpRight, MapPin, Menu } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { AccentStrokes, Card, Container, Heading, PrimaryButton, Tag } from '@/components/dental-design';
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

const navigation = ['Nosotros', 'Servicios', 'Ubicación', 'Preguntas frecuentes'];
const communities = ['Kensington', 'Rockville', 'North Bethesda', 'Aspen Hill', 'Rockville Pike', 'Takoma Park', 'Garrett Park', 'College Park', 'Laurel'];

function Navigation({ mobile = false }: { mobile?: boolean }) {
  return <nav className={mobile ? 'mobile-navigation' : 'desktop-navigation'} aria-label={mobile ? 'Navegación móvil' : 'Navegación principal'}>
    {navigation.map(label => <span key={label} role="link" aria-disabled="true" title="Sección pendiente">{label}</span>)}
  </nav>;
}
function Header({ onBook }: { onBook: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="site-header"><Container>
    <div className="header-row">
      <a className="clinic-logo" href="#inicio" aria-label="KIDZ & Family Dental Center — Inicio"><img src={logo.url} alt="KIDZ & Family Dental Center" width="826" height="240" /></a>
      <Navigation />
      <PrimaryButton className="header-booking" onClick={onBook}>Agenda la cita</PrimaryButton>
      <button className="menu-toggle" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}><Menu size={28} strokeWidth={2} aria-hidden="true" /></button>
    </div>
    {menuOpen && <div id="mobile-menu" className="mobile-menu"><Navigation mobile /><p className="menu-pending">Secciones pendientes.</p><PrimaryButton onClick={() => { setMenuOpen(false); onBook(); }}>Agenda la cita</PrimaryButton></div>}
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
export function DentalLanding({ offerHref, coverageHref }: { offerHref?: string; coverageHref?: string } = {}) {
  const [notice, setNotice] = useState<keyof typeof notices | null>(null);
  const [shown, setShown] = useState<keyof typeof notices>('booking');
  const open = (kind: keyof typeof notices) => { setShown(kind); setNotice(kind); };
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const onBook = () => open('booking');
  return <div data-testid={hydrated ? 'landing-ready' : 'landing-loading'}>
    <Header onBook={onBook} />
    <main id="inicio"><Container className="hero-container"><section className="hero-grid" aria-labelledby="hero-heading">
      <div className="hero-copy"><div className="location-pill"><MapPin size={20} strokeWidth={2} aria-hidden="true" /><span>Maryland · Cerca de Westfield Wheaton Mall</span></div>
        <div className="headline-wrap"><Heading level={1} id="hero-heading">¿Cuándo fue el último chequeo dental de tu hijo?</Heading><AccentStrokes className="headline-strokes" /></div>
        <PrimaryButton className="hero-booking" onClick={onBook}>Agenda la cita de tu hijo</PrimaryButton>
      </div><FamilyPhotograph />
    </section><div className="bento-grid"><OfferCard href={offerHref} onBook={onBook} /><CommunitiesCard /></div></Container>
      <InsuranceMarquee />
      <DentalPackageSection bookingHref={offerHref} onBook={onBook} />
      <DentalPreventionSection bookingHref={offerHref} onBook={onBook} />
      <DentalBenefitsSection bookingHref={offerHref} onBook={onBook} />
      <DentalCoverageSection coverageHref={coverageHref} onVerify={() => open('coverage')} />
      <DentalLocationSection />
      <DentalTeamSection />
      <DentalFinalCTASection bookingHref={offerHref} onBook={onBook} />
    </main>
    <Dialog open={notice !== null} onOpenChange={isOpen => { if (!isOpen) setNotice(null); }}><DialogContent className="booking-dialog"><DialogTitle>{notices[shown].title}</DialogTitle><DialogDescription>{notices[shown].description}</DialogDescription></DialogContent></Dialog>
  </div>;
}
