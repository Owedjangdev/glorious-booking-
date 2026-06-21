import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

/** Badge de catégorie de prestation. */
export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-block bg-or-pale text-or text-xs font-medium px-3 py-1 rounded-full',
        className,
      )}
    >
      {children}
    </span>
  );
}
