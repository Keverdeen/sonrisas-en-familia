import { useState } from 'react';
import { Menu } from 'lucide-react';
import { BookingAction, Container } from '@/components/dental-design';
import { clinicLogo } from '@/assets/images';

const navigation = [
  { label: 'Chequeo dental', anchor: '#chequeo-dental' },
  { label: 'Nuestro consultorio', anchor: '#nuestro-consultorio' },
  { label: 'Seguros dentales', anchor: '#seguros-dentales' },
  { label: 'Ubicación', anchor: '#ubicacion' },
];

function Navigation({ base, mobile = false, onSelect }: { base: string; mobile?: boolean; onSelect?: () => void }) {
  return <nav className={mobile ? 'mobile-navigation' : 'desktop-navigation'} aria-label={mobile ? 'Navegación móvil' : 'Navegación principal'}>
    {navigation.map(item => <a key={item.anchor} href={`${base}${item.anchor}`} onClick={onSelect}>{item.label}</a>)}
  </nav>;
}

/**
 * The shared site header. On the homepage its links scroll within the page; on any other page (`onHomepage` false)
 * the same links lead back to the matching homepage section.
 */
export function SiteHeader({ href, onBook, onHomepage = true }: { href: string | undefined; onBook: () => void; onHomepage?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const base = onHomepage ? '' : '/';
  return <header className="site-header"><Container>
    <div className="header-row">
      <a className="clinic-logo" href={onHomepage ? '#inicio' : '/'} aria-label="KIDZ & Family Dental Center — Inicio"><img src={clinicLogo.src} srcSet={clinicLogo.srcSet} sizes="228px" alt="KIDZ & Family Dental Center" width={clinicLogo.width} height={clinicLogo.height} decoding="async" /></a>
      <Navigation base={base} />
      <BookingAction className="header-booking" href={href} onBook={onBook}>Agenda la cita</BookingAction>
      <button className="menu-toggle" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}><Menu size={28} strokeWidth={2} aria-hidden="true" /></button>
    </div>
    {menuOpen && <div id="mobile-menu" className="mobile-menu"><Navigation base={base} mobile onSelect={() => setMenuOpen(false)} /><BookingAction href={href} onBook={() => { setMenuOpen(false); onBook(); }}>Agenda la cita</BookingAction></div>}
  </Container></header>;
}
