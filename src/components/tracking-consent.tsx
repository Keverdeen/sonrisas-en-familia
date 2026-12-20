import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { needsAnswer, onConsentChange, readChoice, saveChoices, type Choice } from '@/lib/consent';
import { syncTikTokPixel } from '@/lib/tiktok-pixel';

const purposes = ['analytics', 'advertising'] satisfies Array<'analytics' | 'advertising'>;

export function TrackingConsent() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const [gpc, setGpc] = useState(false);
  const [panelHeight, setPanelHeight] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const policyPage = pathname === '/privacy-policy' || pathname === '/cookie-privacy';

  useEffect(() => {
    let active = true;
    const refresh = async () => {
      await syncTikTokPixel(pathname);
      const needs = await needsAnswer(purposes);
      if (active && needs) setOpen(true);
    };
    refresh().catch(console.error);
    const unsubscribe = onConsentChange(() => { refresh().catch(console.error); });
    return () => { active = false; unsubscribe(); };
  }, [pathname]);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (element.open) element.close();
    if (!open) return;
    if (policyPage) element.show();
    else element.showModal();
    const previousOverflow = document.body.style.overflow;
    if (!policyPage) document.body.style.overflow = 'hidden';
    const observer = new ResizeObserver(() => setPanelHeight(element.getBoundingClientRect().height));
    observer.observe(element);
    return () => {
      observer.disconnect();
      document.body.style.overflow = previousOverflow;
      if (element.open) element.close();
    };
  }, [open, policyPage]);

  function showSettings() {
    setAnalytics(readChoice('analytics') === 'granted');
    setAdvertising(readChoice('advertising') === 'granted');
    setGpc(Reflect.get(navigator, 'globalPrivacyControl') === true);
    setSettings(true);
    setOpen(true);
  }
  function save(analyticsChoice: Choice, advertisingChoice: Choice) {
    const choices = { analytics: analyticsChoice, advertising: advertisingChoice };
    saveChoices(choices);
    // Versioned notice and timestamp preserve evidence for each purpose, not just a boolean.
    try {
      localStorage.setItem('clinic-consent-evidence', JSON.stringify({
        at: new Date().toISOString(), notice: 'clinic-cookie-notice-2026-12-20',
        choices, recipient: ['Lovable', 'TikTok'],
      }));
      if (advertisingChoice === 'granted') localStorage.setItem('clinic-advertising-acceptance', localStorage.getItem('clinic-consent-evidence') ?? '');
    } catch { console.info('Cookie preference evidence could not be saved on this device.'); }
    setOpen(false);
    setSettings(false);
  }

  return <>
    <div className="cookie-settings-row"><button type="button" onClick={showSettings}>Configuración de cookies</button></div>
    {open && policyPage && <div style={{ height: panelHeight }} aria-hidden="true" />}
    <dialog ref={dialog} className={`cookie-dialog${policyPage ? ' cookie-policy-panel' : ''}`} aria-labelledby="cookie-title" onCancel={event => event.preventDefault()}>
      <h2 id="cookie-title">{settings ? 'Configuración de cookies' : 'Tus preferencias de privacidad'}</h2>
      <p>Contamos las visitas sin identificarte. Si aceptas, también medimos clics. Con tu permiso, usamos cookies de publicidad para medir visitas y la eficacia de nuestros anuncios. Esto nos ayuda a mejorar el sitio y medir nuestra publicidad.</p>
      <p className="cookie-notice">La medición publicitaria comparte datos de navegación y del dispositivo con TikTok; no enviamos los datos de tu solicitud de cita. <Link to="/privacy-policy">Política de Privacidad</Link> · <Link to="/cookie-privacy">Aviso de medición publicitaria</Link></p>
      {settings && <div className="cookie-options">
        <p>Necesarias: siempre activas.</p>
        {gpc && <p>La señal de privacidad de tu navegador está activa. La medición opcional está desactivada.</p>}
        <label><input type="checkbox" checked={analytics} disabled={gpc} onChange={event => setAnalytics(event.target.checked)} /> Analítica, proporcionada por Lovable</label>
        <label><input type="checkbox" checked={advertising} disabled={gpc} onChange={event => setAdvertising(event.target.checked)} /> Publicidad, proporcionada por TikTok</label>
      </div>}
      <div className="cookie-actions">
        <button type="button" className="button-primary" onClick={() => save('denied', 'denied')}>Rechazar todo</button>
        <button type="button" className="button-primary" onClick={() => save('granted', 'granted')}>Aceptar todo</button>
      </div>
      {settings ? <button type="button" className="cookie-secondary" onClick={() => save(analytics ? 'granted' : 'denied', advertising ? 'granted' : 'denied')}>Guardar preferencias</button>
        : <button type="button" className="cookie-secondary" onClick={showSettings}>Personalizar preferencias</button>}
    </dialog>
  </>;
}
