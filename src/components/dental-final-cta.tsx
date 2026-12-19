import { MapPin, Phone, ShieldCheck } from 'lucide-react';
import { AccentStrokes, BookingAction, Container, Heading } from '@/components/dental-design';

export function DentalFinalCTASection({ bookingHref, onBook }: { bookingHref: string | undefined; onBook: () => void }) {
  return <section className="final-section" aria-labelledby="final-heading"><Container className="final-container">
    <div className="final-panel">
      <div className="final-heading-wrap">
        <AccentStrokes className="final-strokes" />
        <Heading level={2} id="final-heading" className="final-heading">¡Aceptamos nuevos pacientes!</Heading>
      </div>
      <p className="final-intro">No dejes el chequeo dental de tu hijo para después. Ya sea su primera visita al dentista o que le toque su chequeo de rutina, hoy es un buen momento para agendar su cita.</p>
      <div className="final-cards">
        <article className="final-card final-card-insured" aria-labelledby="final-insured-heading">
          <ShieldCheck className="final-shield" size={32} strokeWidth={1.75} aria-hidden="true" />
          <div><h3 id="final-insured-heading">¿Tienes seguro dental?</h3><p>Te ayudamos a verificar tu cobertura.</p></div>
        </article>
        <article className="final-card final-card-uninsured" aria-labelledby="final-uninsured-heading">
          <span className="final-price">$150</span>
          <div><h3 id="final-uninsured-heading">¿No tienes seguro?</h3><p>Aprovecha nuestro paquete de chequeo dental.</p></div>
        </article>
      </div>
      <p className="final-closing">Llámanos o solicita una cita en línea. Te ayudaremos a encontrar un horario que funcione para tu familia.</p>
      <BookingAction href={bookingHref} onBook={onBook} className="final-booking">Agenda una cita hoy</BookingAction>
      <div className="final-contact">
        <p className="final-clinic-name">Kidz &amp; Family Dental Center</p>
        <div className="final-contact-details">
          <span><MapPin size={18} strokeWidth={1.75} aria-hidden="true" />Kensington, Maryland</span>
          <a href="tel:+13012008015"><Phone size={18} strokeWidth={1.75} aria-hidden="true" />(301) 200-8015</a>
        </div>
        <span className="final-spanish-tag">¡Hablamos español!</span>
      </div>
    </div>
  </Container></section>;
}