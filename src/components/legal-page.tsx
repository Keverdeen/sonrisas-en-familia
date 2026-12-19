import type { ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { useAppointmentModal } from '@/components/appointment-modal';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

/**
 * Shared layout of the legal pages (Privacy Policy, Terms and Conditions) so both keep identical typography, spacing,
 * width and navigation. The legal text passed as children is the owner's exact English wording.
 */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  const { open, modal } = useAppointmentModal();
  return <div className="thanks-page">
    <SiteHeader href={undefined} onBook={open} onHomepage={false} />
    <main className="legal-main">
      <Link className="legal-back" to="/"><ArrowLeft size={18} strokeWidth={1.75} aria-hidden="true" />Volver al inicio</Link>
      <article className="legal-content" lang="en-US">
        <h1>{title}</h1>
        <p><strong>Kidz &amp; Family Dental Center</strong></p>
        <p className="legal-updated">{updated}</p>
        {children}
      </article>
    </main>
    <SiteFooter />
    {modal}
  </div>;
}

/** One numbered section of a legal page. */
export function LegalSection({ id, heading, children }: { id: string; heading: string; children: ReactNode }) {
  return <section aria-labelledby={id}><h2 id={id}>{heading}</h2>{children}</section>;
}
