import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { noteAppointmentFormShown } from '@/lib/appointment-session';

const FORM_ID = 'zG2DlgdZbUCsXCbOMMvm';
const FORM_SCRIPT = 'https://link.msgsndr.com/js/form_embed.js';
/** The clinic's original GoHighLevel embed, attribute for attribute. The provider script reads them to resize the frame. */
const FORM_ATTRIBUTES: Record<string, string> = {
  src: `https://api.leadconnectorhq.com/widget/form/${FORM_ID}`,
  style: 'width:100%;height:737px;border:none;border-radius:8px',
  'data-layout': "{'id':'INLINE'}",
  'data-trigger-type': 'alwaysShow',
  'data-trigger-value': '',
  'data-activation-type': 'alwaysActivated',
  'data-activation-value': '',
  'data-deactivation-type': 'neverDeactivate',
  'data-deactivation-value': '',
  'data-form-name': 'Kidz Form',
  'data-height': '737',
  'data-form-id': FORM_ID,
  'data-cookie-consent': 'true',
  'data-cookie-consent-provider': 'auto',
  title: 'Kidz Form',
};

/**
 * Places one provider embed exactly as supplied. Each instance has its own frame ID, while the provider script and
 * its event listeners are loaded only once. The script initializes frames present on load and listens for later ones.
 */
export function mountAppointmentForm(host: HTMLElement, frameId: string, shown = true) {
  if (shown) noteAppointmentFormShown();
  if (host.querySelector('iframe')) return;
  const frame = document.createElement('iframe');
  for (const [name, value] of Object.entries(FORM_ATTRIBUTES)) frame.setAttribute(name, value);
  frame.setAttribute('id', frameId);
  frame.setAttribute('data-layout-iframe-id', frameId);
  host.append(frame);
  if (document.querySelector(`script[src="${FORM_SCRIPT}"]`)) return;
  const script = document.createElement('script');
  script.src = FORM_SCRIPT;
  document.body.append(script);
}

/** The same legal row below both form instances, always outside the provider's frame. */
export function AppointmentLegalLinks() {
  return <p className="appointment-legal"><a href="/privacy-policy" target="_blank" rel="noopener noreferrer">Política de Privacidad</a><span aria-hidden="true"> · </span><a href="/terms-and-conditions" target="_blank" rel="noopener noreferrer">Términos y Condiciones</a></p>;
}

/** One appointment-request dialog for the whole page; every booking button calls `open`. */
export function useAppointmentModal() {
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Warm the existing hidden frame after the initial render, not on the first booking click.
    // Preloading is not a form view; only opening the dialog marks it as shown.
    const preload = window.setTimeout(() => {
      if (body.current) mountAppointmentForm(body.current, `inline-${FORM_ID}`, false);
    }, 250);
    return () => window.clearTimeout(preload);
  }, []);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    // A click that lands on the dialog itself, not its contents, is a click on the overlay around it.
    const closeOnOverlay = (event: MouseEvent) => { if (event.target === element) element.close(); };
    element.addEventListener('click', closeOnOverlay);
    return () => element.removeEventListener('click', closeOnOverlay);
  }, []);

  const open = () => {
    if (body.current) mountAppointmentForm(body.current, `inline-${FORM_ID}`);
    if (dialog.current && !dialog.current.open) dialog.current.showModal();
  };

  const modal = <dialog ref={dialog} className="appointment-modal" aria-labelledby="appointment-title">
    <h2 id="appointment-title" className="sr-only">Solicita una cita</h2>
    <button type="button" className="appointment-close" aria-label="Cerrar" onClick={() => dialog.current?.close()}><X size={22} strokeWidth={1.75} aria-hidden="true" /></button>
    <div className="appointment-body">
      <div ref={body} />
      <AppointmentLegalLinks />
    </div>
  </dialog>;
  return { open, modal };
}
