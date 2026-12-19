import type { ReactNode } from 'react';
import { Armchair, ClockPlus, HeartPulse, MessagesSquare, ShieldCheck, Stethoscope } from 'lucide-react';
import { BookingAction, Container, Heading } from '@/components/dental-design';

const icon = { className: 'benefit-icon', size: 48, strokeWidth: 1.75, 'aria-hidden': true } as const;
const benefits: { tone: 'blue' | 'yellow' | 'lavender'; icon: ReactNode; title: string }[] = [
  { tone: 'blue', icon: <Armchair {...icon} />, title: 'Un consultorio diseñado especialmente para niños' },
  { tone: 'yellow', icon: <Stethoscope {...icon} />, title: 'Dentistas con experiencia en atención infantil' },
  { tone: 'lavender', icon: <HeartPulse {...icon} />, title: 'Opciones de sedación para niños nerviosos' },
  { tone: 'lavender', icon: <ClockPlus {...icon} />, title: 'Atención dental de emergencia el mismo día' },
  { tone: 'blue', icon: <MessagesSquare {...icon} />, title: '¡Hablamos español!' },
  { tone: 'yellow', icon: <ShieldCheck {...icon} />, title: 'Atendemos a pacientes con y sin seguro dental' },
];

/** Section 4: six independent clinic benefits (no connecting line, no descriptions) and one shared booking CTA. */
export function DentalBenefitsSection({ bookingHref, onBook }: { bookingHref: string | undefined; onBook: () => void }) {
  return <section className="benefits-section" aria-labelledby="nuestro-consultorio"><Container className="benefits-container">
    <Heading level={2} id="nuestro-consultorio" className="benefits-heading">¿Qué puedes esperar de <span className="benefits-accent">nuestro consultorio?</span></Heading>
    <ul className="benefits-grid">
      {benefits.map(item => <li key={item.title} className="benefit">
        <div className={`inclusion-blob blob-${item.tone}`}>{item.icon}</div>
        <p className="benefit-title">{item.title}</p>
      </li>)}
    </ul>
    <BookingAction className="benefits-booking" href={bookingHref} onBook={onBook}>Agenda una cita para tu hijo</BookingAction>
  </Container></section>;
}
