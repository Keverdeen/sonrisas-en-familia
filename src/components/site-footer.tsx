import { Container } from '@/components/dental-design';

/** Bottom legal row shared by every page: copyright line and the links to both legal pages. */
export function FooterLegalRow() {
  return <p className="footer-legal"><span>© Kidz &amp; Family Dental Center</span><a href="/privacy-policy">Privacy Policy</a><a href="/terms-and-conditions">Terms &amp; Conditions</a></p>;
}

/** The minimal footer used by pages other than the homepage, whose final panel already carries the clinic details. */
export function SiteFooter() {
  return <footer className="thanks-footer"><Container>
    <p className="thanks-footer-name">Kidz &amp; Family Dental Center</p>
    <p>Kensington, Maryland</p>
    <FooterLegalRow />
  </Container></footer>;
}
