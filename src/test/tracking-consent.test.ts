import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prepareTikTokEvent } from '@/lib/tiktok-events.server';

const reportTikTokEvent = vi.hoisted(() => vi.fn().mockResolvedValue({ sent: true }));
const events = () => reportTikTokEvent.mock.calls.map((call) => call[0].data.event);
const headers = (extra: Record<string, string> = {}) => new Headers({ host: 'clinic.example', 'x-forwarded-for': '203.0.113.9, 10.0.0.1', 'user-agent': 'Test', ...extra });
vi.mock('@/lib/tiktok-events.functions', () => ({ reportTikTokEvent }));


beforeEach(() => {
  vi.resetModules();
  localStorage.clear();
  sessionStorage.clear();
  reportTikTokEvent.mockClear();
  vi.restoreAllMocks();
  Reflect.deleteProperty(navigator, 'globalPrivacyControl');
  document.getElementById('clinic-tiktok-pixel')?.remove();
  Reflect.deleteProperty(window, 'ttq');
});

function region(country: string) {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(`h=${location.hostname}\nloc=${country}\n`)));
}

describe('Regional advertising consent', () => {
  it('blocks TikTok in consent regions until advertising is explicitly granted', async () => {
    region('GB');
    const consent = await import('@/lib/consent');
    const pixel = await import('@/lib/tiktok-pixel');
    expect(await consent.needsAnswer(['analytics', 'advertising'])).toBe(true);
    await pixel.syncTikTokPixel('/');
    expect(document.getElementById('clinic-tiktok-pixel')).toBeNull();
    consent.saveChoices({ analytics: 'granted', advertising: 'denied' });
    await pixel.syncTikTokPixel('/');
    expect(document.getElementById('clinic-tiktok-pixel')).toBeNull();
    consent.saveChoices({ advertising: 'granted' });
    await pixel.syncTikTokPixel('/');
    await pixel.syncTikTokPixel('/');
    expect(document.querySelectorAll('#clinic-tiktok-pixel')).toHaveLength(1);
    const queue = Reflect.get(window, 'ttq');
    expect(queue.filter((entry: unknown[]) => entry[0] === 'page')).toHaveLength(1);
    expect(reportTikTokEvent).toHaveBeenCalledTimes(1);
    const sent = reportTikTokEvent.mock.calls[0]?.[0].data;
    expect(sent.event).toBe('ViewContent');
    expect(queue.find((entry: unknown[]) => entry[0] === 'track')).toEqual(['track', 'ViewContent', {}, { event_id: sent.eventId }]);
    consent.saveChoices({ advertising: 'denied' });
    sessionStorage.setItem('clinic-appointment-form-shown', '1');
    await pixel.syncTikTokPixel('/thank-you');
    expect(queue.at(-1)).toEqual(['revokeConsent']);
    expect(queue.filter((entry: unknown[]) => entry[0] === 'page')).toHaveLength(1);
    expect(reportTikTokEvent).toHaveBeenCalledTimes(1);
  });

  it('reports a completed request once, only on the Thank You page after a form was shown in the same tab', async () => {
    region('US');
    const pixel = await import('@/lib/tiktok-pixel');
    await pixel.syncTikTokPixel('/thank-you');
    expect(events()).toEqual(['ViewContent']);
    const { noteAppointmentFormShown } = await import('@/lib/appointment-session');
    noteAppointmentFormShown();
    await pixel.syncTikTokPixel('/');
    expect(events()).toEqual(['ViewContent', 'ViewContent']);
    await pixel.syncTikTokPixel('/thank-you');
    expect(events()).toEqual(['ViewContent', 'ViewContent', 'ViewContent', 'SubmitForm']);
    await pixel.syncTikTokPixel('/');
    await pixel.syncTikTokPixel('/thank-you');
    expect(events().filter((event) => event === 'SubmitForm')).toHaveLength(1);
  });

  it('allows US page views without a banner but honors an explicit refusal', async () => {
    region('US');
    const consent = await import('@/lib/consent');
    expect(await consent.needsAnswer(['analytics', 'advertising'])).toBe(false);
    expect(await consent.canTrack('advertising')).toBe(true);
    consent.saveChoices({ advertising: 'denied' });
    expect(await consent.canTrack('advertising')).toBe(false);
  });

  it('blocks unknown regions and browser privacy signals even over saved acceptance', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('unavailable')));
    const consent = await import('@/lib/consent');
    expect(await consent.canTrack('advertising')).toBe(false);
    consent.saveChoices({ advertising: 'granted' });
    Object.defineProperty(navigator, 'globalPrivacyControl', { configurable: true, value: true });
    expect(await consent.canTrack('advertising')).toBe(false);
    expect(await consent.needsAnswer(['advertising'])).toBe(false);
  });
});

describe('Server copy of TikTok events', () => {
  const event = { event: 'SubmitForm' as const, eventId: 'abc-12345', url: 'https://clinic.example/thank-you?name=Ana&phone=3015550100#x', referrer: 'https://clinic.example/?q=1' };

  it('refuses a browser privacy signal and pages outside this website', () => {
    expect(prepareTikTokEvent(event, headers({ 'sec-gpc': '1' }))).toEqual({ refused: 'privacy_signal' });
    expect(prepareTikTokEvent({ ...event, url: 'https://elsewhere.example/thank-you' }, headers())).toEqual({ refused: 'foreign_page' });
  });

  it('never forwards query strings, so request details in an address stay on the site', () => {
    const prepared = prepareTikTokEvent(event, headers(), 1_800_000_000_000);
    expect(prepared).toEqual({ body: {
      event_source: 'web', event_source_id: 'DCCR0TRC77UEKIUJAFOG',
      data: [{ event: 'SubmitForm', event_time: 1_800_000_000, event_id: 'abc-12345', user: { ip: '203.0.113.9', user_agent: 'Test' }, page: { url: 'https://clinic.example/thank-you', referrer: 'https://clinic.example/' } }],
    } });
  });
});
