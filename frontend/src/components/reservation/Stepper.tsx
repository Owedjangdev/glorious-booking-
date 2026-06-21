import { cn } from '../../lib/cn';
import { CheckIcon } from '../ui/icons';
import type { ReservationStep } from '../../hooks/useReservation';

const etapes: { num: ReservationStep; label: string }[] = [
  { num: 1, label: 'Prestation' },
  { num: 2, label: 'Créneau' },
  { num: 3, label: 'Confirmation' },
];

/** Indicateur visuel d'avancement du parcours de réservation. */
export function Stepper({ current }: { current: ReservationStep }) {
  return (
    <ol className="mx-auto flex max-w-xl items-center">
      {etapes.map((etape, index) => {
        const fait = current > etape.num;
        const actif = current === etape.num;
        return (
          <li
            key={etape.num}
            className={cn('flex items-center', index < etapes.length - 1 && 'flex-1')}
          >
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors',
                  actif && 'border-or bg-or text-white',
                  fait && 'border-or bg-or text-white',
                  !actif && !fait && 'border-or-pale bg-white text-gray-400',
                )}
              >
                {fait ? <CheckIcon width={18} height={18} /> : etape.num}
              </span>
              <span
                className={cn(
                  'mt-2 text-xs font-medium',
                  actif || fait ? 'text-or' : 'text-gray-400',
                )}
              >
                {etape.label}
              </span>
            </div>
            {index < etapes.length - 1 && (
              <div
                className={cn(
                  'mx-2 h-0.5 flex-1 transition-colors',
                  current > etape.num ? 'bg-or' : 'bg-or-pale',
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
