import { BookingAction, Container, Heading } from '@/components/dental-design';
import { checkupPhoto } from '@/assets/images';

/** Section 3: preventive care. DOM order is the mobile order (heading, photo, text); the desktop grid places the photo on the left. */
export function DentalPreventionSection({ bookingHref, onBook }: { bookingHref: string | undefined; onBook: () => void }) {
  return <section className="prevention-section" aria-labelledby="prevention-heading"><Container className="prevention-container"><div className="prevention-grid">
    <Heading level={2} id="prevention-heading" className="prevention-heading">No esperes a que <span className="prevention-accent">le duela un diente</span></Heading>
    <div className="prevention-photo">
      <img src={checkupPhoto.src} srcSet={checkupPhoto.srcSet} sizes="(min-width: 1440px) 580px, (min-width: 960px) 42vw, (min-width: 768px) calc(100vw - 64px), calc(100vw - 40px)" alt="Una niña recostada en el sillón dental junto a una profesional de KIDZ & Family Dental Center." width={checkupPhoto.width} height={checkupPhoto.height} loading="lazy" decoding="async" />
    </div>
    <div className="prevention-body">
      <p>Las caries pueden avanzar sin causar dolor ni presentar síntomas visibles. Cuando tu hijo empieza a sentir dolor, el tratamiento puede ser más complicado y costoso.</p>
      <p>La Academia Americana de Odontología Pediátrica recomienda la primera visita al dentista cuando aparece el primer diente o al cumplir un año, lo que ocurra primero. Después, se recomiendan chequeos regulares, generalmente cada seis meses.</p>
      <p className="prevention-note">Un chequeo dental a tiempo puede ayudar a prevenir problemas mayores.</p>
      <BookingAction className="prevention-booking" href={bookingHref} onBook={onBook}>Agenda el chequeo dental de tu hijo</BookingAction>
    </div>
  </div></Container></section>;
}
