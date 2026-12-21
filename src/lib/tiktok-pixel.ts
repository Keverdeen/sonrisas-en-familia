import { takeAppointmentFormShown } from './appointment-session';
import { canTrack, readChoice } from './consent';
import { reportTikTokEvent } from './tiktok-events.functions';

export const TIKTOK_PIXEL_ID = 'DCCR0TRC77UEKIUJAFOG';
const methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie', 'holdConsent', 'revokeConsent', 'grantConsent'];
let installed = false;
let lastPage: string | undefined;
let latestRequest = 0;

function command(method: string, ...args: unknown[]) {
  // Use the provider's queue before its SDK arrives and its method afterwards.
  const queue = Reflect.get(window, 'ttq');
  if (!queue) return;
  const fn = Reflect.get(queue, method);
  if (typeof fn === 'function') Reflect.apply(fn, queue, args);
}

function defer(target: unknown[][], method: string) {
  Reflect.set(target, method, (...args: unknown[]) => target.push([method, ...args]));
}

function install() {
  if (installed) return;
  installed = true;
  const queue: unknown[][] = [];
  Reflect.set(window, 'TiktokAnalyticsObject', 'ttq');
  Reflect.set(window, 'ttq', queue);
  Reflect.set(queue, 'methods', methods);
  Reflect.set(queue, 'setAndDefer', defer);
  for (const method of methods) Reflect.set(queue, method, (...args: unknown[]) => queue.push([method, ...args]));
  const sdk = 'https://analytics.tiktok.com/i18n/pixel/events.js';
  const instance: unknown[][] = [];
  Reflect.set(instance, '_u', sdk);
  Reflect.set(queue, '_i', { [TIKTOK_PIXEL_ID]: instance });
  Reflect.set(queue, 'instance', () => {
    for (const method of methods) defer(instance, method);
    return instance;
  });
  Reflect.set(queue, '_t', { [TIKTOK_PIXEL_ID]: Date.now() });
  Reflect.set(queue, '_o', { [TIKTOK_PIXEL_ID]: { autoConfig: false } });
  command('grantConsent');
  const script = document.createElement('script');
  script.id = 'clinic-tiktok-pixel';
  script.async = true;
  script.src = `${sdk}?sdkid=${TIKTOK_PIXEL_ID}&lib=ttq`;
  document.head.append(script);
}

function clickId(): string | undefined {
  try {
    const fromAd = new URLSearchParams(location.search).get('ttclid');
    if (fromAd) sessionStorage.setItem('clinic-ttclid', fromAd);
    return fromAd ?? sessionStorage.getItem('clinic-ttclid') ?? undefined;
  } catch {
    return undefined;
  }
}

/** Sends one event through the browser and the server with a shared ID, so TikTok counts the pair once. */
function report(event: 'ViewContent' | 'SubmitForm') {
  const eventId = crypto.randomUUID();
  command('track', event, {}, { event_id: eventId });
  const ttp = document.cookie.match(/(?:^|; )_ttp=([^;]+)/)?.[1];
  const ttclid = clickId();
  reportTikTokEvent({ data: {
    event, eventId, url: location.href,
    ...(document.referrer ? { referrer: document.referrer } : {}),
    ...(ttp ? { ttp } : {}),
    ...(ttclid ? { ttclid } : {}),
  } }).catch(() => console.info('The server copy of an advertising event could not be sent.'));
}

export async function syncTikTokPixel(pathname: string) {
  const request = ++latestRequest;
  const allowed = await canTrack('advertising');
  if (request !== latestRequest) return;
  if (!allowed || readChoice('advertising') === 'denied') {
    command('revokeConsent');
    return;
  }
  install();
  command('grantConsent');
  if (lastPage !== pathname) {
    command('page');
    lastPage = pathname;
    report('ViewContent');
    // A completed request is the provider's own redirect after a form shown in this tab; form fields are never read.
    if (pathname === '/thank-you' && takeAppointmentFormShown()) report('SubmitForm');
  }
}
