import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { DentalLanding } from '@/components/dental-landing';
afterEach(cleanup);
describe('Pending booking action', () => {
  it.each(['Agenda la cita', 'Agenda la cita de tu hijo'])('%s shows the shared pending notice instead of claiming an appointment', (label) => {
    render(<DentalLanding />);
    fireEvent.click(screen.getByRole('button', { name: label }));
    expect(screen.getByRole('dialog')).toHaveTextContent('Reservas en línea pendientes');
    expect(screen.getByRole('dialog')).toHaveTextContent('La integración de reservas está pendiente.');
  });
});
