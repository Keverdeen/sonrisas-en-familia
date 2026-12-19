import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { DentalLanding } from '@/components/dental-landing';
import { SiteHeader } from '@/components/site-header';

// jsdom has no modal dialogs: mirror the browser by toggling the open attribute.
function showModal(this: HTMLDialogElement) { this.setAttribute('open', ''); }
beforeEach(() => { HTMLDialogElement.prototype.showModal = showModal; });
afterEach(() => { cleanup(); for (const script of document.querySelectorAll('script[src*="form_embed"]')) script.remove(); });

describe('Privacy Policy links', () => {
  it('offers the policy in the homepage footer', () => {
    render(<DentalLanding />);
    const link = within(screen.getByRole('contentinfo')).getByRole('link', { name: 'Privacy Policy' });
    expect(link).toHaveAttribute('href', '/privacy-policy');
  });
  it('opens the policy from the appointment window in a new tab, outside the form frame', () => {
    const { container } = render(<DentalLanding />);
    fireEvent.click(screen.getByRole('button', { name: 'Agenda la cita de tu hijo' }));
    const dialog = container.querySelector('dialog');
    const link = dialog?.querySelector('a[href="/privacy-policy"]');
    expect(link).toHaveTextContent('Política de Privacidad');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link?.closest('p')).toHaveTextContent('Consulta nuestra Política de Privacidad.');
    expect(dialog?.querySelectorAll('iframe')).toHaveLength(1);
  });
  it('sends header links back to the homepage sections from other pages', () => {
    render(<SiteHeader href={undefined} onBook={() => {}} onHomepage={false} />);
    const links = within(screen.getByRole('navigation', { name: 'Navegación principal' })).getAllByRole('link');
    expect(links.map(link => link.getAttribute('href'))).toEqual(['/#chequeo-dental', '/#nuestro-consultorio', '/#seguros-dentales', '/#ubicacion']);
    expect(screen.getByRole('link', { name: 'KIDZ & Family Dental Center — Inicio' })).toHaveAttribute('href', '/');
  });
});
