import { createServerFn } from '@tanstack/react-start';
import { getRequest } from '@tanstack/react-start/server';
import { z } from 'zod';
import { sendTikTokEvent } from './tiktok-events.server';

const eventSchema = z.object({
  event: z.enum(['ViewContent', 'SubmitForm']),
  eventId: z.string().regex(/^[A-Za-z0-9-]{8,64}$/),
  url: z.string().max(2000),
  referrer: z.string().max(2000).optional(),
  ttp: z.string().max(200).optional(),
  ttclid: z.string().max(500).optional(),
});

/** Repeats a browser event the visitor has permitted, so TikTok still receives it when the browser copy is lost. */
export const reportTikTokEvent = createServerFn({ method: 'POST' })
  .inputValidator((data) => eventSchema.parse(data))
  .handler(async ({ data }) => sendTikTokEvent(data, getRequest().headers));
