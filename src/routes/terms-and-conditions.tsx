import { createFileRoute } from '@tanstack/react-router';
import { TermsAndConditionsPage } from '@/components/terms-and-conditions';

const title = 'Terms and Conditions | Kidz & Family Dental Center';
const description = 'Terms and Conditions for the websites, online forms, and communication services of Kidz & Family Dental Center.';
export const Route = createFileRoute('/terms-and-conditions')({
  head: () => ({
    meta: [
      { title }, { name: 'description', content: description },
      { property: 'og:title', content: title }, { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' }, { property: 'og:url', content: '/terms-and-conditions' },
      { name: 'twitter:card', content: 'summary' },
    ],
    links: [{ rel: 'canonical', href: '/terms-and-conditions' }],
  }),
  component: TermsAndConditionsPage,
});
