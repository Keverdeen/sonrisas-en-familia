import { fireEvent, render, screen, cleanup, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { DentalLanding } from '@/components/dental-landing';
afterEach(cleanup);
const items: [string, string][] = [
  ['Chequeo dental', '¿No tienes seguro dental?¡No hay problema!'],
  ['Nuestro consultorio', '¿Qué puedes esperar de nuestro consultorio?'],
  ['Seguros dentales', 'Descubre qué cubretu seguro dental'],
  ['Ubicación', 'Una ubicación convenienteen Kensington'],
];
describe('Header navigation', () => {
  it('lists the four sections in order, without the FAQ item', () => {
    render(<DentalLanding />);
    const links = within(screen.getByRole('navigation', { name: 'Navegación principal' })).getAllByRole('link');
    expect(links.map(link => link.textContent)).toEqual(items.map(([label]) => label));
    expect(screen.queryByText('Preguntas frecuentes')).not.toBeInTheDocument();
  });
  it.each(items)('%s points at its section heading', (label, heading) => {
    const { container } = render(<DentalLanding />);
    const link = within(screen.getByRole('navigation', { name: 'Navegación principal' })).getByRole('link', { name: label });
    const target = container.querySelector(link.getAttribute('href') ?? '');
    expect(target?.tagName).toBe('H2');
    expect(target).toHaveTextContent(heading);
  });
  it('closes the mobile menu after a section is chosen', () => {
    render(<DentalLanding />);
    fireEvent.click(screen.getByRole('button', { name: 'Abrir menú' }));
    const menu = screen.getByRole('navigation', { name: 'Navegación móvil' });
    fireEvent.click(within(menu).getByRole('link', { name: 'Ubicación' }));
    expect(screen.queryByRole('navigation', { name: 'Navegación móvil' })).not.toBeInTheDocument();
  });
  it('links the logo back to the top of the page', () => {
    const { container } = render(<DentalLanding />);
    const logo = screen.getByRole('link', { name: 'KIDZ & Family Dental Center — Inicio' });
    expect(container.querySelector(logo.getAttribute('href') ?? '')).toBe(container.firstElementChild);
  });
});
