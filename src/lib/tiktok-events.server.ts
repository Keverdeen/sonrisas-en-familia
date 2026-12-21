import { TIKTOK_PIXEL_ID } from './tiktok-pixel';

const ENDPOINT = 'https://business-api.tiktok.com/open_api/v1.3/event/track/';

export type TikTokServerEvent = {
  event: 'ViewContent' | 'SubmitForm';
  eventId: string;
  url: string;
  referrer?: string | undefined;
  ttp?: string | undefined;
  ttclid?: string | undefined;
};
export type TikTokSendResult = { sent: boolean; reason?: 'privacy_signal' | 'foreign_page' | 'not_configured' | 'provider_error' };

/** Query strings and fragments never leave the site: a redirect may carry request details in them. */
function pageAddress(value: string | undefined): string | undefined {
  if (!value) return undefined;
  try {
    const parsed = new URL(value);
    return `${parsed.origin}${parsed.pathname}`;
  } catch {
    return undefined;
  }
}

/**
 * Builds the request for TikTok, or names why the event must not be sent. The browser only calls this with advertising
 * permitted; a browser privacy signal and pages outside this website are refused here as well.
 */
export function prepareTikTokEvent(input: TikTokServerEvent, headers: Headers, now = Date.now()) {
  if (headers.get('sec-gpc') === '1') return { refused: 'privacy_signal' as const };
  const host = (headers.get('x-forwarded-host') ?? headers.get('host') ?? '').split(',')[0]?.trim().toLowerCase();
  const url = pageAddress(input.url);
  if (!url || !host || new URL(url).host.toLowerCase() !== host) return { refused: 'foreign_page' as const };
  const ip = (headers.get('x-forwarded-for') ?? headers.get('cf-connecting-ip') ?? '').split(',')[0]?.trim();
  const userAgent = headers.get('user-agent');
  const referrer = pageAddress(input.referrer);
  return {
    body: {
      event_source: 'web',
      event_source_id: TIKTOK_PIXEL_ID,
      data: [{
        event: input.event,
        event_time: Math.floor(now / 1000),
        event_id: input.eventId,
        user: {
          ...(input.ttp ? { ttp: input.ttp } : {}),
          ...(input.ttclid ? { ttclid: input.ttclid } : {}),
          ...(ip ? { ip } : {}),
          ...(userAgent ? { user_agent: userAgent } : {}),
        },
        page: { url, ...(referrer ? { referrer } : {}) },
      }],
    },
  };
}

export async function sendTikTokEvent(input: TikTokServerEvent, headers: Headers): Promise<TikTokSendResult> {
  const prepared = prepareTikTokEvent(input, headers);
  if ('refused' in prepared) return { sent: false, reason: prepared.refused };
  const token = process.env['TIKTOK_EVENTS_ACCESS_TOKEN'];
  if (!token) return { sent: false, reason: 'not_configured' };
  const testCode = process.env['TIKTOK_TEST_EVENT_CODE'];
  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Access-Token': token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...prepared.body, ...(testCode ? { test_event_code: testCode } : {}) }),
      signal: AbortSignal.timeout(8000),
    });
    const text = await response.text();
    // TikTok reports a rejected event inside a successful response, as a non-zero code.
    const accepted = response.ok && /"code"\s*:\s*0\b/.test(text);
    if (!accepted) console.error(`TikTok Events API rejected ${input.event} [${response.status}]: ${text.slice(0, 500)}`);
    return accepted ? { sent: true } : { sent: false, reason: 'provider_error' };
  } catch (error) {
    console.error(`TikTok Events API request failed for ${input.event}:`, error instanceof Error ? error.message : error);
    return { sent: false, reason: 'provider_error' };
  }
}
