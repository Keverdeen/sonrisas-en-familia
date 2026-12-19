import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { DentalLanding } from '@/components/dental-landing';
afterEach(cleanup);
describe('Pending booking action', () => {
  it.each(['Agenda la cita', 'Agenda la cita de tu hijo', 'Agenda el chequeo dental de tu hijo', 'Agenda una cita para tu hijo', 'Agenda una cita hoy'])('%s shows the shared pending notice instead of claiming an appointment', (label) => {
    render(<DentalLanding />);
    fireEvent.click(screen.getByRole('button', { name: label }));
    expect(screen.getByRole('dialog')).toHaveTextContent('Reservas en línea pendientes');
    expect(screen.getByRole('dialog')).toHaveTextContent('La integración de reservas está pendiente.');
  });
  it.each([0, 1])('$150 checkup action %i shows the shared pending notice while no destination exists', (index) => {
    render(<DentalLanding />);
    const actions = screen.getAllByRole('button', { name: 'Agenda tu chequeo dental por $150' });
    expect(actions).toHaveLength(2);
    const action = actions[index];
    if (!action) throw new Error('missing $150 action');
    fireEvent.click(action);
    expect(screen.getByRole('dialog')).toHaveTextContent('La integración de reservas está pendiente.');
  });
  it('coverage check shows its own pending notice, not the booking one', () => {
    render(<DentalLanding />);
    fireEvent.click(screen.getByRole('button', { name: 'Verifica tu cobertura dental' }));
    expect(screen.getByRole('dialog')).toHaveTextContent('Verificación de cobertura pendiente');
    expect(screen.getByRole('dialog')).not.toHaveTextContent('reservas');
  });
  it('coverage check uses its own configured URL, independent of booking', () => {
    render(<DentalLanding destinations={{ coverage: "https://coverage.example.test/verificar" }} />);
    expect(screen.getByRole('link', { name: 'Verifica tu cobertura dental' })).toHaveAttribute('href', 'https://coverage.example.test/verificar');
    expect(screen.getAllByRole('button', { name: 'Agenda tu chequeo dental por $150' })).toHaveLength(2);
  });
  it('gives each button its own destination and never copies one link to the others', () => {
    render(<DentalLanding destinations={{ offerCard: 'https://booking.example.test/tarjeta', finalCta: 'https://booking.example.test/final' }} />);
    expect(screen.getByRole('link', { name: 'Agenda tu chequeo dental por $150' })).toHaveAttribute('href', 'https://booking.example.test/tarjeta');
    expect(screen.getByRole('link', { name: 'Agenda una cita hoy' })).toHaveAttribute('href', 'https://booking.example.test/final');
    expect(screen.getAllByRole('button', { name: 'Agenda tu chequeo dental por $150' })).toHaveLength(1);
    for (const label of ['Agenda la cita', 'Agenda la cita de tu hijo', 'Agenda el chequeo dental de tu hijo', 'Agenda una cita para tu hijo', 'Verifica tu cobertura dental']) {
      expect(screen.getByRole('button', { name: label })).toBeInTheDocument();
    }
  });
  it('ships with no destination configured, so no button links anywhere yet', () => {
    render(<DentalLanding />);
    expect(screen.queryByRole('link', { name: /Agenda|Verifica/ })).not.toBeInTheDocument();
  });
});
