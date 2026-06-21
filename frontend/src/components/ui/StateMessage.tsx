import type { ReactNode } from 'react';

interface StateMessageProps {
  title: string;
  description?: string;
  /** Action optionnelle (ex: bouton réessayer). */
  action?: ReactNode;
  /** Variante visuelle. */
  tone?: 'neutral' | 'error';
}

/** Message centré pour les états vides ou en erreur. */
export function StateMessage({
  title,
  description,
  action,
  tone = 'neutral',
}: StateMessageProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-4 py-16 text-center">
      <p
        className={
          tone === 'error'
            ? 'font-serif text-xl text-red-600'
            : 'font-serif text-xl text-noir'
        }
      >
        {title}
      </p>
      {description && <p className="max-w-md text-sm text-gray-500">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
