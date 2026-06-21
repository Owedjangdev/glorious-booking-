import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Active l'effet d'élévation au survol (cartes cliquables). */
  hoverable?: boolean;
  /** Désactive le padding interne par défaut (ex: carte avec image en haut). */
  noPadding?: boolean;
  children: ReactNode;
}

export function Card({
  hoverable = false,
  noPadding = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'bg-white border border-or-pale rounded-xl shadow-sm overflow-hidden',
        hoverable && 'hover:shadow-md transition-shadow',
        !noPadding && 'p-6',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
