import { act, fireEvent, render, screen, cleanup } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DentalLanding } from '@/components/dental-landing';

const scriptSelector = 'script[src="https://link.msgsndr.com/js/form_embed.js"]';
const formId = 'inline-zG2DlgdZbUCsXCbOMMvm';
// jsdom has no modal dialogs: mirror the browser by toggling the open attribute.
function showModal(this: HTMLDialogElement) { this.setAttribute('open', ''); }
function close(this: HTMLDialogElement) { this.removeAttribute('open'); }
beforeEach(() => {
  vi.stubGlobal('IntersectionObserver', class { observe() {} unobserve() {} disconnect() {} });
  HTMLDialogElement.prototype.showModal = showModal;
  HTMLDialogElement.prototype.close = close;
});
afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); for (const script of document.querySelectorAll(scriptSelector)) script.remove(); });
const modal = () => {
  const dialog = document.querySelector('dialog.appointment-modal');
  if (!dialog) throw new Error('missing appointment dialog');
  return dialog;
};

describe('Appointment request form', () => {
  it('stays closed and lets the initial render complete before preloading', () => {
    render(<DentalLanding />);
    expect(modal()).not.toHaveAttribute('open');
    expect(document.getElementById(formId)).toBeNull();
    expect(document.querySelector(scriptSelector)).toBeNull();
  });
  it('preloads without opening or recording a form view, and reuses the frame on click', () => {
    vi.useFakeTimers();
    sessionStorage.removeItem('clinic-appointment-form-shown');
    render(<DentalLanding />);
    act(() => { vi.advanceTimersByTime(250); });
    const frame = document.getElementById(formId);
    expect(frame).toHaveAttribute('src', 'https://api.leadconnectorhq.com/widget/form/zG2DlgdZbUCsXCbOMMvm');
    expect(modal()).not.toHaveAttribute('open');
    expect(sessionStorage.getItem('clinic-appointment-form-shown')).toBeNull();
    fireEvent.click(screen.getByText('Agenda la cita de tu hijo', { selector: 'button' }));
    expect(modal()).toHaveAttribute('open');
    expect(document.getElementById(formId)).toBe(frame);
    expect(document.querySelectorAll(scriptSelector)).toHaveLength(1);
    expect(sessionStorage.getItem('clinic-appointment-form-shown')).toBe('1');
  });
  it.each(['Agenda la cita', 'Agenda la cita de tu hijo', 'Agenda el chequeo dental de tu hijo', 'Agenda una cita para tu hijo', 'Verifica tu cobertura dental', 'Agenda una cita hoy'])('%s opens the appointment form without leaving the page', (label) => {
    render(<DentalLanding />);
    const button = screen.getByText(label, { selector: 'button' });
    fireEvent.click(button);
    expect(modal()).toHaveAttribute('open');
    expect(document.getElementById(formId)).toHaveAttribute('src', 'https://api.leadconnectorhq.com/widget/form/zG2DlgdZbUCsXCbOMMvm');
  });
  it.each([0, 1])('$150 checkup action %i (card arrow and section button) opens the same form', (index) => {
    render(<DentalLanding />);
    const actions = screen.getAllByRole('button', { name: 'Agenda tu chequeo dental por $150' });
    expect(actions).toHaveLength(2);
    const action = actions[index];
    if (!action) throw new Error('missing $150 action');
    fireEvent.click(action);
    expect(modal()).toHaveAttribute('open');
  });
  it('keeps one form and one provider script however many times it is opened', () => {
    render(<DentalLanding />);
    fireEvent.click(screen.getByText('Agenda la cita de tu hijo', { selector: 'button' }));
    const form = document.getElementById(formId);
    fireEvent.click(screen.getByLabelText('Cerrar'));
    expect(modal()).not.toHaveAttribute('open');
    fireEvent.click(screen.getByText('Agenda una cita hoy', { selector: 'button' }));
    expect(modal()).toHaveAttribute('open');
    expect(document.querySelectorAll('iframe')).toHaveLength(1);
    expect(document.getElementById(formId)).toBe(form);
    expect(document.querySelectorAll(scriptSelector)).toHaveLength(1);
  });
  it('keeps every original attribute of the provider form', () => {
    render(<DentalLanding />);
    fireEvent.click(screen.getByText('Agenda una cita hoy', { selector: 'button' }));
    const form = document.getElementById(formId);
    const expected: Record<string, string> = {
      'data-layout': "{'id':'INLINE'}", 'data-trigger-type': 'alwaysShow', 'data-trigger-value': '', 'data-activation-type': 'alwaysActivated', 'data-activation-value': '',
      'data-deactivation-type': 'neverDeactivate', 'data-deactivation-value': '', 'data-form-name': 'Kidz Form', 'data-height': '737', 'data-layout-iframe-id': formId,
      'data-form-id': 'zG2DlgdZbUCsXCbOMMvm', 'data-cookie-consent': 'true', 'data-cookie-consent-provider': 'auto', title: 'Kidz Form',
    };
    for (const [name, value] of Object.entries(expected)) expect(form).toHaveAttribute(name, value);
    expect(form).not.toHaveAttribute('sandbox');
  });
});
