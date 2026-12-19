import { useEffect, useRef } from 'react';
import { Phone } from 'lucide-react';
import { AppointmentLegalLinks, mountAppointmentForm } from '@/components/appointment-modal';
import { Container, Heading, Tag } from '@/components/dental-design';

const INLINE_FRAME_ID = 'inline-section-zG2DlgdZbUCsXCbOMMvm';

/** The second instance of the clinic's form, loaded only when a visitor approaches this section. */
export function DentalInlineFormSection() {
  const formHost = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = formHost.current;
    if (!host) return;
    if (typeof IntersectionObserver === 'undefined') {
      mountAppointmentForm(host, INLINE_FRAME_ID);
      return;
    }
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      mountAppointmentForm(host, INLINE_FRAME_ID);
      observer.disconnect();
    }, { rootMargin: '400px 0px' });
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  return <section className="inline-booking-section" aria-labelledby="inline-booking-heading">
    <Container className="inline-booking-container">
      <div className="inline-booking-copy">
        <Heading level={2} id="inline-booking-heading" className="inline-booking-heading">Agenda una cita<span className="inline-booking-heading-accent">para tu hijo</span></Heading>
        <p className="inline-booking-description">Completa el formulario y nuestro equipo se pondrá en contacto contigo para coordinar tu cita.</p>
        <a className="inline-booking-phone" href="tel:+13012008015"><Phone size={24} strokeWidth={1.75} aria-hidden="true" />(301) 200-8015</a>
        <div className="inline-booking-language"><Tag highlighted>¡Hablamos español!</Tag></div>
      </div>
      <div className="inline-booking-form">
        <div ref={formHost} className="inline-form-host" />
        <AppointmentLegalLinks />
      </div>
    </Container>
  </section>;
}
