import { Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { useAppointmentModal } from '@/components/appointment-modal';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

/** The clinic's Privacy Policy. The legal text is the owner's exact English wording: do not translate or rephrase it. */
export function PrivacyPolicyPage() {
  const { open, modal } = useAppointmentModal();
  return <div className="thanks-page">
    <SiteHeader href={undefined} onBook={open} onHomepage={false} />
    <main className="privacy-main">
      <Link className="privacy-back" to="/"><ArrowLeft size={18} strokeWidth={1.75} aria-hidden="true" />Volver al inicio</Link>
      <article className="privacy-content" lang="en-US">
        <h1>Privacy Policy</h1>
        <p className="privacy-clinic">Kidz &amp; Family Dental Center</p>
        <p className="privacy-updated">Last updated: December 19, 2026</p>
        <p>Kidz &amp; Family Dental Center (“we,” “us,” or “our”) respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, and protect information when you visit our websites, landing pages, submit an online form, or communicate with our dental offices.</p>

        <section aria-labelledby="privacy-1">
          <h2 id="privacy-1">1. Information collection</h2>
          <p>We may collect personal information that you voluntarily provide, including:</p>
          <ul>
            <li>Full name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Preferred office location</li>
            <li>Appointment scheduling preferences</li>
            <li>Communication preferences</li>
          </ul>
          <p>Our general online inquiry forms are intended for contact and appointment scheduling purposes. Please do not submit confidential medical or dental information through these forms.</p>
        </section>

        <section aria-labelledby="privacy-2">
          <h2 id="privacy-2">2. How we use your information</h2>
          <p>We may use your personal information to:</p>
          <ul>
            <li>Respond to inquiries and appointment requests.</li>
            <li>Schedule and confirm dental appointments.</li>
            <li>Send appointment reminders and service-related notifications.</li>
            <li>Provide information about our dental services.</li>
            <li>Improve website functionality and user experience.</li>
            <li>Measure website and advertising performance, where legally permitted.</li>
            <li>Comply with applicable legal and regulatory requirements.</li>
          </ul>
        </section>

        <section aria-labelledby="privacy-3">
          <h2 id="privacy-3">3. Website usage data</h2>
          <p>When you visit our website, certain technical information may be collected automatically, including your IP address, browser type, device type, pages visited, referral source, and general website activity.</p>
          <p>This information may be used to improve website functionality, security, and performance.</p>
        </section>

        <section aria-labelledby="privacy-4">
          <h2 id="privacy-4">4. Cookies and tracking technologies</h2>
          <p>Our websites and landing pages may use cookies, analytics tools, and advertising measurement technologies to understand website activity and evaluate the effectiveness of our marketing campaigns.</p>
          <p>Where legally permitted, these technologies may include Google Analytics, Google Ads, Meta Pixel, TikTok Pixel, and similar tools.</p>
          <p>We do not authorize advertising platforms to receive protected health information, confidential patient records, or information entered into appointment request forms.</p>
          <p>You may manage cookie preferences through your browser settings or available website privacy controls.</p>
        </section>

        <section aria-labelledby="privacy-5">
          <h2 id="privacy-5">5. Third-party service providers</h2>
          <p>We may work with authorized third-party service providers to support website hosting, customer relationship management, appointment scheduling, email communications, SMS messaging, and administrative operations.</p>
          <p>These providers may process information as necessary to perform services on our behalf, subject to applicable privacy and security requirements.</p>
          <p>We do not sell personal information or share it with third parties for their independent marketing purposes.</p>
        </section>

        <section aria-labelledby="privacy-6">
          <h2 id="privacy-6">6. SMS communications and opt-in</h2>
          <p>By explicitly opting in through our website forms or other authorized communication channels, you consent to receive text messages from Kidz &amp; Family Dental Center.</p>
          <p>These messages may include:</p>
          <ul>
            <li>Responses to inquiries</li>
            <li>Appointment scheduling</li>
            <li>Appointment confirmations and reminders</li>
            <li>Appointment rescheduling notifications</li>
            <li>Service-related communications</li>
          </ul>
          <p>Message frequency may vary. Message and data rates may apply.</p>
          <p>You may opt out of SMS communications at any time by replying STOP. For assistance, reply HELP or contact our office directly.</p>
          <p>Consent to receive text messages is not a condition of purchasing services or receiving dental care.</p>
        </section>

        <section aria-labelledby="privacy-7">
          <h2 id="privacy-7">7. Mobile information sharing</h2>
          <p>No mobile information will be shared with third parties or affiliates for their marketing or promotional purposes.</p>
          <p>Information sharing with subcontractors providing operational support services, such as customer service and messaging delivery, is permitted as necessary.</p>
          <p>Text messaging opt-in data and consent will not be shared with third parties for their own purposes.</p>
        </section>

        <section aria-labelledby="privacy-8">
          <h2 id="privacy-8">8. Children's privacy</h2>
          <p>Although Kidz &amp; Family Dental Center provides dental services to children, our websites and online appointment request forms are intended for use by adults, parents, and legal guardians.</p>
        </section>
      </article>
    </main>
    <SiteFooter />
    {modal}
  </div>;
}
