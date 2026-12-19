import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { DentalLanding } from '@/components/dental-landing';
import { SiteHeader } from '@/components/site-header';

// jsdom has no modal dialogs: mirror the browser by toggling the open attribute.
function showModal(this: HTMLDialogElement) { this.setAttribute('open', ''); }
beforeEach(() => { HTMLDialogElement.prototype.showModal = showModal; });
afterEach(() => { cleanup(); for (const script of document.querySelectorAll('script[src*="form_embed"]')) script.remove(); });

describe('Legal page links', () => {
  it('offers both legal pages once each in the homepage footer', () => {
    render(<DentalLanding />);
    const links = within(screen.getByRole('contentinfo')).getAllByRole('link');
    expect(links.map(link => [link.textContent, link.getAttribute('href')])).toEqual([
      ['Privacy Policy', '/privacy-policy'],
      ['Terms & Conditions', '/terms-and-conditions'],
    ]);
  });
  it('opens both legal pages from the appointment window in a new tab, outside the form frame', () => {
    const { container } = render(<DentalLanding />);
    fireEvent.click(screen.getByRole('button', { name: 'Agenda la cita de tu hijo' }));
    const dialog = container.querySelector('dialog');
    const links = [...(dialog?.querySelectorAll('.appointment-legal a') ?? [])];
    expect(links.map(link => [link.textContent, link.getAttribute('href')])).toEqual([
      ['Política de Privacidad', '/privacy-policy'],
      ['Términos y Condiciones', '/terms-and-conditions'],
    ]);
    for (const link of links) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
    expect(dialog?.querySelector('.appointment-legal')).toHaveTextContent('Política de Privacidad · Términos y Condiciones');
    expect(dialog?.querySelectorAll('iframe')).toHaveLength(1);
  });
  it('sends header links back to the homepage sections from other pages', () => {
    render(<SiteHeader href={undefined} onBook={() => {}} onHomepage={false} />);
    const links = within(screen.getByRole('navigation', { name: 'Navegación principal' })).getAllByRole('link');
    expect(links.map(link => link.getAttribute('href'))).toEqual(['/#chequeo-dental', '/#nuestro-consultorio', '/#seguros-dentales', '/#ubicacion']);
    expect(screen.getByRole('link', { name: 'KIDZ & Family Dental Center — Inicio' })).toHaveAttribute('href', '/');
  });
});
