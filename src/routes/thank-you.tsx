import { createFileRoute } from '@tanstack/react-router';
import { ThankYouPage } from '@/components/thank-you';

const title = '¡Gracias por tu solicitud! | KIDZ & Family Dental Center';
export const Route = createFileRoute('/thank-you')({
  head: () => ({ meta: [
    { title },
    { name: 'description', content: 'Hemos recibido tu solicitud de cita en KIDZ & Family Dental Center.' },
    { name: 'robots', content: 'noindex' },
  ] }),
  component: ThankYouPage,
});
