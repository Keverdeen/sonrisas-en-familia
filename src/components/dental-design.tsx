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
export function Card({ tone, children, className = '', ...props }: HTMLAttributes<HTMLElement> & { tone: 'yellow' | 'lavender'; children: ReactNode }) {
  return <article className={`info-card card-${tone} ${className}`} {...props}>{children}</article>;
}
export function Tag({ children, highlighted = false }: { children: ReactNode; highlighted?: boolean }) {
  return <span className={`location-tag${highlighted ? ' tag-highlighted' : ''}`}>{children}</span>;
}
export function Heading({ level, children, className = '', id }: { level: 1 | 2 | 3; children: ReactNode; className?: string; id?: string }) {
  const Element = level === 1 ? 'h1' : level === 2 ? 'h2' : 'h3';
  return <Element className={`heading heading-${level} ${className}`} id={id}>{children}</Element>;
}
