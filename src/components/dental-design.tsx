import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

export function PrimaryButton({ className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`button-primary ${className}`} {...props} />;
}
export function SecondaryButton({ children, className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`button-secondary ${className}`} {...props}>{children}<ArrowRight size={20} strokeWidth={2} aria-hidden="true" /></button>;
}
export function Container({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`page-container ${className}`} {...props} />;
}
export function Card({ tone, children, className = '', ...props }: HTMLAttributes<HTMLElement> & { tone: 'yellow' | 'lavender' | 'blue'; children: ReactNode }) {
  return <article className={`info-card card-${tone} ${className}`} {...props}>{children}</article>;
}
export function Tag({ children, highlighted = false }: { children: ReactNode; highlighted?: boolean }) {
  return <span className={`location-tag${highlighted ? ' tag-highlighted' : ''}`}>{children}</span>;
}
export function Heading({ level, children, className = '', id }: { level: 1 | 2 | 3; children: ReactNode; className?: string; id?: string }) {
  const Element = level === 1 ? 'h1' : level === 2 ? 'h2' : 'h3';
  return <Element className={`heading heading-${level} ${className}`} id={id}>{children}</Element>;
}
export function AccentStrokes({ className = '' }: { className?: string }) {
  return <svg className={`accent-strokes ${className}`} width="62" height="62" viewBox="0 0 62 62" fill="none" aria-hidden="true"><path d="M10 29L20 8M28 37L46 20M37 51L57 44" stroke="currentColor" strokeWidth="7" strokeLinecap="round" /></svg>;
}
/** A primary booking CTA: a link once a destination is configured, otherwise the shared pending action. */
export function BookingAction({ href, onBook, className = '', children }: { href: string | undefined; onBook: () => void; className?: string; children: ReactNode }) {
  return href
    ? <a className={`button-primary ${className}`} href={href}>{children}</a>
    : <PrimaryButton className={className} onClick={onBook}>{children}</PrimaryButton>;
}
