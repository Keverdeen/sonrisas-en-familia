import type { ReactNode } from 'react';
import { Calendar, ShieldCheck } from 'lucide-react';
import { AccentStrokes, Container, Heading, PrimaryButton } from '@/components/dental-design';

const iconStroke = 1.75;
function ToothIcon() {
  return <svg className="inclusion-icon" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconStroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 5.4C10.6 4.4 9.2 4 7.9 4 5.6 4 4 5.8 4 8.2c0 2 .8 3.4 1.3 5.3.5 2 .5 6.5 2.3 6.5 1.6 0 1.6-2.5 2.1-4.1.3-1 .9-1.8 2.3-1.8s2 .8 2.3 1.8c.5 1.6.5 4.1 2.1 4.1 1.8 0 1.8-4.5 2.3-6.5.5-1.9 1.3-3.3 1.3-5.3C20 5.8 18.4 4 16.1 4c-1.3 0-2.7.4-4.1 1.4Z" />
  </svg>;
}
const inclusions: { tone: 'blue' | 'yellow' | 'lavender'; icon: ReactNode; title: string; description: string }[] = [
  { tone: 'blue', icon: <Calendar className="inclusion-icon" size={56} strokeWidth={iconStroke} aria-hidden="true" />, title: 'Examen dental y radiografías', description: 'Para revisar los dientes de tu hijo y detectar posibles caries y otros problemas dentales.' },
  { tone: 'yellow', icon: <ToothIcon />, title: 'Limpieza dental', description: 'Para niños de 1 a 13 años.' },
  { tone: 'lavender', icon: <ShieldCheck className="inclusion-icon" size={56} strokeWidth={iconStroke} aria-hidden="true" />, title: 'Aplicación de flúor', description: 'Para fortalecer los dientes y ayudar a prevenir las caries.' },
];

/** The $150 booking CTA: a link once a destination is configured, otherwise the shared pending action. */
function PackageBooking({ href, onBook }: { href: string | undefined; onBook: () => void }) {
  const label = 'Agenda tu chequeo dental por $150';
  return href
    ? <a className="button-primary package-booking" href={href}>{label}</a>
    : <PrimaryButton className="package-booking" onClick={onBook}>{label}</PrimaryButton>;
}

export function DentalPackageSection({ bookingHref, onBook }: { bookingHref: string | undefined; onBook: () => void }) {
  return <section className="package-section" aria-labelledby="chequeo-dental"><Container className="package-container">
    <Heading level={2} id="chequeo-dental" className="package-heading">
      <span className="package-heading-line">¿No tienes seguro dental?</span>
      <span className="package-highlight-wrap"><span className="package-highlight">¡No hay problema!</span><AccentStrokes className="package-strokes" /></span>
    </Heading>
    <p className="package-intro">Ofrecemos un paquete de chequeo dental por $150 para familias que pagan de su bolsillo.</p>
    <h3 className="package-subheading">¿Qué incluye?</h3>
    <ul className="inclusion-grid">
      <li className="inclusion-line" aria-hidden="true"><svg width="100%" height="4" fill="none"><line x1="2" y1="2" x2="100%" y2="2" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeDasharray="0 14" /></svg></li>
      {inclusions.map(item => <li key={item.title} className="inclusion">
        <div className={`inclusion-blob blob-${item.tone}`}>{item.icon}</div>
        <h4 className="inclusion-title">{item.title}</h4>
        <p className="inclusion-description">{item.description}</p>
      </li>)}
    </ul>
    <p className="package-closing">Revisaremos los dientes de tu hijo, te explicaremos lo que encontremos y te diremos si necesita algún tratamiento adicional.</p>
    <PackageBooking href={bookingHref} onBook={onBook} />
  </Container></section>;
}
