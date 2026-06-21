import { cn } from '../../lib/cn';

interface SpinnerProps {
  /** Diamètre en pixels. */
  size?: number;
  className?: string;
  /** Libellé accessible pour les lecteurs d'écran. */
  label?: string;
}

/** Loader circulaire élégant aux couleurs de l'institut (or). */
export function Spinner({ size = 40, className, label = 'Chargement…' }: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cn('inline-block', className)}
      style={{ width: size, height: size }}
    >
      <svg
        className="animate-spin"
        width={size}
        height={size}
        viewBox="0 0 50 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="25"
          cy="25"
          r="20"
          stroke="#F3E9C9"
          strokeWidth="5"
          fill="none"
        />
        <circle
          cx="25"
          cy="25"
          r="20"
          stroke="#B8860B"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="90 150"
        />
      </svg>
    </span>
  );
}

/** Conteneur centré pour afficher le spinner pendant un chargement de page. */
export function SpinnerOverlay({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20 text-or">
      <Spinner size={48} label={label} />
      {label && <p className="text-sm text-gray-500">{label}</p>}
    </div>
  );
}
