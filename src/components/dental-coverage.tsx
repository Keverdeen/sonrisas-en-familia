import { ShieldCheck } from 'lucide-react';
import { AccentStrokes, Card, Container, Heading, PrimaryButton } from '@/components/dental-design';

/** The coverage CTA has its own destination, separate from booking: a link once configured, otherwise a pending notice. */
function CoverageAction({ href, onVerify }: { href: string | undefined; onVerify: () => void }) {
  const label = 'Verifica tu cobertura dental';
  return href
    ? <a className="button-primary coverage-action" href={href}>{label}</a>
    : <PrimaryButton className="coverage-action" onClick={onVerify}>{label}</PrimaryButton>;
}

/** Section 5: insurance coverage and the $150 package for patients without insurance. */
export function DentalCoverageSection({ coverageHref, onVerify }: { coverageHref: string | undefined; onVerify: () => void }) {
  return <section className="coverage-section" aria-labelledby="seguros-dentales"><Container className="coverage-container">
    <Heading level={2} id="seguros-dentales" className="package-heading coverage-heading">
      <span className="package-heading-line">Descubre qué cubre</span>
      <span className="package-highlight-wrap"><span className="package-highlight">tu seguro dental</span><AccentStrokes className="package-strokes" /></span>
    </Heading>
    <p className="coverage-intro">Muchos padres no saben que las visitas dentales preventivas de sus hijos pueden estar cubiertas por su seguro.</p>
    <div className="coverage-grid">
      <Card tone="blue" className="coverage-card">
        <ShieldCheck className="coverage-icon" size={40} strokeWidth={1.75} aria-hidden="true" />
        <p className="coverage-text">Aceptamos los principales planes de seguro dental y podemos ayudarte a verificar tu cobertura antes de la cita.</p>
      </Card>
      <Card tone="yellow" className="coverage-card" aria-labelledby="uninsured-heading">
        <h3 className="coverage-card-heading" id="uninsured-heading">¿No tienes seguro?</h3>
        <p className="coverage-offer">
          <span>Contamos con un paquete de chequeo dental por </span>
          <strong className="coverage-price">$150</strong>
          <span> para pacientes que pagan de su bolsillo.</span>
        </p>
      </Card>
    </div>
    <CoverageAction href={coverageHref} onVerify={onVerify} />
  </Container></section>;
}
