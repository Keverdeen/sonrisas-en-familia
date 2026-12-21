import { createFileRoute } from '@tanstack/react-router';
import { LegalPage, LegalSection } from '@/components/legal-page';

export const Route = createFileRoute('/cookie-privacy')({
  head: () => ({ meta: [
    { title: 'Advertising Measurement Notice | Kidz & Family Dental Center' },
    { name: 'description', content: 'Cookie choices and TikTok advertising measurement on the clinic website.' },
    { property: 'og:title', content: 'Advertising Measurement Notice | Kidz & Family Dental Center' },
    { property: 'og:description', content: 'Cookie choices and TikTok advertising measurement on the clinic website.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' },
  ] }),
  component: CookiePrivacyPage,
});

function CookiePrivacyPage() {
  return <LegalPage title="Advertising Measurement Notice" updated="December 21, 2026">
    <p>This supplementary notice describes the website’s advertising measurement and cookie choices. It does not replace the clinic’s <a href="/privacy-policy">Privacy Policy</a>.</p>
    <LegalSection id="cookie-data" heading="TikTok advertising measurement">
      <p>When advertising measurement is permitted, this website loads TikTok Pixel to report page visits and, after an appointment request form is submitted, that a request was completed. The website’s server sends TikTok a copy of the same events so that permitted events the browser fails to deliver are still received; it never sends events for visitors who have refused. TikTok receives browsing and technical data, including page and referral URLs, IP address, browser and device information, and cookie identifiers. This supports advertising performance measurement and may support attribution, advertising optimization, and audiences in TikTok.</p>
      <p>This installation does not send appointment form values, names, phone numbers, email addresses, or patient records, and does not implement customer matching. A completed request is reported only as an event, without its contents. Do not include confidential information in page URLs.</p>
    </LegalSection>
    <LegalSection id="cookie-choice" heading="Your choices">
      <p>Visitors in consent-required regions, or where their region cannot be confirmed, are asked before TikTok Pixel loads. Elsewhere, advertising measurement is enabled unless a refusal or browser Global Privacy Control signal applies. You can accept, reject, or change each optional purpose using “Configuración de cookies” at the bottom of any page. Analytics and advertising choices are separate.</p>
      <p>Your choice, time, and notice version are stored on your device. Refusal remains effective until changed; the website may ask again after 183 days. Acceptance expires after one year. Withdrawal stops future advertising measurement, including in other open tabs. It does not undo previously sent events.</p>
      <p>Lovable provides website analytics. The banner explains which additional analytics actions accepting permits. Necessary website operation is not optional.</p>
      <p>Read TikTok’s <a href="https://www.tiktok.com/legal/page/us/privacy-policy/en" target="_blank" rel="noopener noreferrer">Privacy Policy</a> for its own data practices.</p>
    </LegalSection>
  </LegalPage>;
}
