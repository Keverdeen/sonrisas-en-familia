import { Link } from '@tanstack/react-router';
import { Check } from 'lucide-react';
import { Card, Container, Heading } from '@/components/dental-design';
import { clinicLogo } from '@/assets/images';

/** Destination after GoHighLevel confirms a submitted request. It acknowledges the request only; the clinic still confirms the time. */
export function ThankYouPage() {
  return <div className="thanks-page">
    <header className="site-header"><Container><div className="header-row thanks-header">
      <Link className="clinic-logo" to="/" aria-label="KIDZ & Family Dental Center — Inicio"><img src={clinicLogo.src} srcSet={clinicLogo.srcSet} sizes="228px" alt="KIDZ & Family Dental Center" width={clinicLogo.width} height={clinicLogo.height} decoding="async" /></Link>
    </div></Container></header>
    <main><Container className="thanks-container">
      <div className="inclusion-blob blob-blue thanks-icon"><Check size={40} strokeWidth={1.75} aria-hidden="true" /></div>
      <Heading level={1} className="thanks-heading">¡Gracias por tu solicitud!</Heading>
      <p className="package-highlight thanks-highlight">¡Nos pondremos en contacto contigo pronto!</p>
      <p className="thanks-description">Hemos recibido tu solicitud de cita. Nuestro equipo se comunicará contigo para ayudarte a encontrar un horario conveniente para tu familia.</p>
      <Card tone="yellow" className="thanks-card" aria-labelledby="thanks-question">
        <h2 id="thanks-question" className="thanks-card-heading">¿Tienes alguna pregunta?</h2>
        <a className="thanks-phone" href="tel:+13012008015">(301) 200-8015</a>
        <p className="thanks-spanish">¡Hablamos español!</p>
      </Card>
      <Link className="button-primary thanks-home" to="/">Volver al inicio</Link>
    </Container></main>
    <footer className="thanks-footer"><Container>
      <p className="thanks-footer-name">Kidz &amp; Family Dental Center</p>
      <p>Kensington, Maryland</p>
    </Container></footer>
  </div>;
}
