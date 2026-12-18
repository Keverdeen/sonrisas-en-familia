import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { DentalLanding } from '@/components/dental-landing';
afterEach(cleanup);
describe('Pending booking action', () => {
  it.each(['Agenda la cita', 'Agenda la cita de tu hijo', 'Agenda tu chequeo dental por $150'])('%s shows the shared pending notice instead of claiming an appointment', (label) => {
    render(<DentalLanding />);
    fireEvent.click(screen.getByRole('button', { name: label }));
    expect(screen.getByRole('dialog')).toHaveTextContent('Reservas en línea pendientes');
    expect(screen.getByRole('dialog')).toHaveTextContent('La integración de reservas está pendiente.');
  });
  it('uses a configured offer URL without changing the primary booking buttons', () => {
    render(<DentalLanding offerHref="https://booking.example.test/chequeo" />);
    expect(screen.getByRole('link', { name: 'Agenda tu chequeo dental por $150' })).toHaveAttribute('href', 'https://booking.example.test/chequeo');
    expect(screen.getByRole('button', { name: 'Agenda la cita' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Agenda la cita de tu hijo' })).toBeInTheDocument();
  });
});
