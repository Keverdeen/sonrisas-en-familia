import { beforeEach, describe, expect, it, vi } from 'vitest';

beforeEach(() => {
  vi.resetModules();
  localStorage.clear();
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
    consent.saveChoices({ advertising: 'denied' });
    await pixel.syncTikTokPixel('/thank-you');
    expect(queue.at(-1)).toEqual(['revokeConsent']);
    expect(queue.filter((entry: unknown[]) => entry[0] === 'page')).toHaveLength(1);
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
