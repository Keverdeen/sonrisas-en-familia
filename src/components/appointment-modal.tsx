import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

const FORM_ID = 'zG2DlgdZbUCsXCbOMMvm';
const FORM_SCRIPT = 'https://link.msgsndr.com/js/form_embed.js';
/** The clinic's original GoHighLevel embed, attribute for attribute. The provider script reads them to resize the frame. */
const FORM_ATTRIBUTES: Record<string, string> = {
  src: `https://api.leadconnectorhq.com/widget/form/${FORM_ID}`,
  style: 'width:100%;height:737px;border:none;border-radius:8px',
  id: `inline-${FORM_ID}`,
  'data-layout': "{'id':'INLINE'}",
  'data-trigger-type': 'alwaysShow',
  'data-trigger-value': '',
  'data-activation-type': 'alwaysActivated',
  'data-activation-value': '',
  'data-deactivation-type': 'neverDeactivate',
  'data-deactivation-value': '',
  'data-form-name': 'Kidz Form',
  'data-height': '737',
  'data-layout-iframe-id': `inline-${FORM_ID}`,
  'data-form-id': FORM_ID,
  'data-cookie-consent': 'true',
  'data-cookie-consent-provider': 'auto',
  title: 'Kidz Form',
};

/**
 * Places the provider's embed exactly as supplied, once. The frame is created here rather than rendered by React so
 * it is never recreated, and the provider script, which only looks for frames when it loads, is added after it exists.
 */
function mountForm(host: HTMLElement) {
  if (host.querySelector('iframe')) return;
  const frame = document.createElement('iframe');
  for (const [name, value] of Object.entries(FORM_ATTRIBUTES)) frame.setAttribute(name, value);
  host.append(frame);
  if (document.querySelector(`script[src="${FORM_SCRIPT}"]`)) return;
  const script = document.createElement('script');
  script.src = FORM_SCRIPT;
  document.body.append(script);
}

/** One appointment-request dialog for the whole page; every booking button calls `open`. */
export function useAppointmentModal() {
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    // A click that lands on the dialog itself, not its contents, is a click on the overlay around it.
    const closeOnOverlay = (event: MouseEvent) => { if (event.target === element) element.close(); };
    element.addEventListener('click', closeOnOverlay);
    return () => element.removeEventListener('click', closeOnOverlay);
  }, []);

  const open = () => {
    if (body.current) mountForm(body.current);
    if (dialog.current && !dialog.current.open) dialog.current.showModal();
  };

  const modal = <dialog ref={dialog} className="appointment-modal" aria-labelledby="appointment-title">
    <h2 id="appointment-title" className="sr-only">Solicita una cita</h2>
    <button type="button" className="appointment-close" aria-label="Cerrar" onClick={() => dialog.current?.close()}><X size={22} strokeWidth={1.75} aria-hidden="true" /></button>
    <div className="appointment-body">
      <div ref={body} />
      <p className="appointment-legal"><a href="/privacy-policy" target="_blank" rel="noopener noreferrer">Política de Privacidad</a><span aria-hidden="true"> · </span><a href="/terms-and-conditions" target="_blank" rel="noopener noreferrer">Términos y Condiciones</a></p>
    </div>
  </dialog>;
  return { open, modal };
}
