import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DentalLanding } from '@/components/dental-landing';

const scriptSelector = 'script[src="https://link.msgsndr.com/js/form_embed.js"]';
const inlineFrameId = 'inline-section-zG2DlgdZbUCsXCbOMMvm';
const popupFrameId = 'inline-zG2DlgdZbUCsXCbOMMvm';
let approachInlineForm: (() => void) | undefined;

class MockIntersectionObserver {
  constructor(callback: (entries: Array<{ isIntersecting: boolean }>) => void) {
    approachInlineForm = () => callback([{ isIntersecting: true }]);
  }
  observe() {}
  unobserve() {}
  disconnect() {}
}

function showModal(this: HTMLDialogElement) { this.setAttribute('open', ''); }
function close(this: HTMLDialogElement) { this.removeAttribute('open'); }

beforeEach(() => {
  approachInlineForm = undefined;
  vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
  HTMLDialogElement.prototype.showModal = showModal;
  HTMLDialogElement.prototype.close = close;
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  for (const script of document.querySelectorAll(scriptSelector)) script.remove();
});

describe('Inline appointment request form', () => {
  it('places the inline appointment section between the team section and final CTA', () => {
    render(<DentalLanding />);
    const team = screen.getByRole('region', { name: 'Nuestra tercera ubicación, la misma atención de confianza' });
    const inline = screen.getByRole('region', { name: 'Agenda una cita para tu hijo' });
    const final = screen.getByRole('region', { name: '¡Aceptamos nuevos pacientes!' });
    expect(team.nextElementSibling).toBe(inline);
    expect(inline.nextElementSibling).toBe(final);
    expect(final.nextElementSibling).toBeNull();
  });

  it('loads lazily with a unique ID and all original provider attributes', () => {
    render(<DentalLanding />);
    expect(document.getElementById(inlineFrameId)).toBeNull();
    expect(document.querySelector(scriptSelector)).toBeNull();
    act(() => approachInlineForm?.());
    const frame = document.getElementById(inlineFrameId);
    expect(frame).toHaveAttribute('src', 'https://api.leadconnectorhq.com/widget/form/zG2DlgdZbUCsXCbOMMvm');
    expect(frame).not.toHaveAttribute('loading');
    expect(frame).toHaveAttribute('data-layout-iframe-id', inlineFrameId);
    expect(frame).toHaveAttribute('data-form-id', 'zG2DlgdZbUCsXCbOMMvm');
    expect(frame).toHaveAttribute('data-layout', "{'id':'INLINE'}");
    expect(frame).toHaveAttribute('data-trigger-type', 'alwaysShow');
    expect(frame).toHaveAttribute('data-activation-type', 'alwaysActivated');
    expect(frame).toHaveAttribute('data-deactivation-type', 'neverDeactivate');
    expect(frame).toHaveAttribute('data-cookie-consent', 'true');
    expect(frame).toHaveAttribute('data-cookie-consent-provider', 'auto');
    expect(frame).toHaveAttribute('title', 'Kidz Form');
    expect(frame).not.toHaveAttribute('sandbox');
    expect(document.querySelector(scriptSelector)).not.toBeNull();
  });

  it('keeps the inline instance intact when the independent popup opens and closes', () => {
    render(<DentalLanding />);
    act(() => approachInlineForm?.());
    const inlineFrame = document.getElementById(inlineFrameId);
    fireEvent.click(screen.getByText('Agenda la cita de tu hijo', { selector: 'button' }));
    expect(document.querySelector('dialog')).toHaveAttribute('open');
    expect(document.getElementById(popupFrameId)).toHaveAttribute('data-layout-iframe-id', popupFrameId);
    expect(document.querySelectorAll('iframe')).toHaveLength(2);
    expect(document.querySelectorAll(scriptSelector)).toHaveLength(1);
    fireEvent.click(screen.getByLabelText('Cerrar'));
    fireEvent.click(screen.getByText('Agenda una cita hoy', { selector: 'button' }));
    expect(document.getElementById(inlineFrameId)).toBe(inlineFrame);
    expect(document.querySelectorAll('iframe')).toHaveLength(2);
    expect(document.querySelectorAll(scriptSelector)).toHaveLength(1);
  });

  it('shows the shared legal links inside the white form container but outside its frame', () => {
    const { container } = render(<DentalLanding />);
    const form = container.querySelector('.inline-booking-form');
    if (!form) throw new Error('missing inline form container');
    const links = [...form.querySelectorAll('.appointment-legal a')];
    expect(links.map(link => [link.textContent, link.getAttribute('href')])).toEqual([
      ['Política de Privacidad', '/privacy-policy'],
      ['Términos y Condiciones', '/terms-and-conditions'],
    ]);
    for (const link of links) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
    expect(form?.querySelector('.appointment-legal iframe')).toBeNull();
    const section = screen.getByRole('region', { name: 'Agenda una cita para tu hijo' });
    expect(within(section).getByRole('link', { name: '(301) 200-8015' })).toHaveAttribute('href', 'tel:+13012008015');
  });
});
