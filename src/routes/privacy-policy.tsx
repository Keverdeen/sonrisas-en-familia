import { createFileRoute } from '@tanstack/react-router';
import { PrivacyPolicyPage } from '@/components/privacy-policy';

const title = 'Privacy Policy | Kidz & Family Dental Center';
const description = 'How Kidz & Family Dental Center collects, uses, and protects information from its websites, online forms, and communications.';
export const Route = createFileRoute('/privacy-policy')({
  head: () => ({
    meta: [
      { title }, { name: 'description', content: description },
      { property: 'og:title', content: title }, { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' }, { property: 'og:url', content: '/privacy-policy' },
      { name: 'twitter:card', content: 'summary' },
    ],
    links: [{ rel: 'canonical', href: '/privacy-policy' }],
  }),
  component: PrivacyPolicyPage,
});
