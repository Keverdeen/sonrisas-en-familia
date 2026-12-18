import { createFileRoute } from '@tanstack/react-router';
import { DentalLanding } from '@/components/dental-landing';

const title = 'KIDZ & Family Dental Center | Odontología infantil en Kensington';
const description = 'KIDZ & Family Dental Center en Kensington, Maryland. Chequeo dental de $150 para pacientes sin seguro dental. ¡Hablamos español!';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title }, { name: 'description', content: description },
    { property: 'og:title', content: title }, { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: DentalLanding,
});
