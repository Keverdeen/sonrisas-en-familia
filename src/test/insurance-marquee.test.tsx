import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { InsuranceMarquee } from '@/components/insurance-marquee';

beforeEach(() => {
  vi.stubGlobal('ResizeObserver', class {
    observe() {}
    disconnect() {}
  });
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

describe('Insurance logo motion', () => {
  it('lets visitors stop and restart automatic movement', () => {
    render(<InsuranceMarquee />);
    expect(screen.getByRole('region', { name: 'Seguros dentales' })).toHaveAttribute('data-playing', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Pausar logos de seguros' }));
    expect(screen.getByRole('region', { name: 'Seguros dentales' })).toHaveAttribute('data-playing', 'false');
    fireEvent.click(screen.getByRole('button', { name: 'Reproducir logos de seguros' }));
    expect(screen.getByRole('region', { name: 'Seguros dentales' })).toHaveAttribute('data-playing', 'true');
  });
  it('does not auto-start for reduced motion, but supports explicit play', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation(query => ({
      matches: true, media: query, onchange: null,
      addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {},
      dispatchEvent: () => true,
    }));
    render(<InsuranceMarquee />);
    expect(screen.getByRole('region', { name: 'Seguros dentales' })).toHaveAttribute('data-playing', 'false');
    fireEvent.click(screen.getByRole('button', { name: 'Reproducir logos de seguros' }));
    expect(screen.getByRole('region', { name: 'Seguros dentales' })).toHaveAttribute('data-playing', 'true');
  });
});