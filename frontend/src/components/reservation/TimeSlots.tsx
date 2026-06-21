import { useQuery } from '@tanstack/react-query';
import { fetchCreneaux } from '../../api/creneaux';
import { Spinner } from '../ui/Spinner';
import { cn } from '../../lib/cn';
import { formatDateLongue } from '../../lib/format';
import type { Creneau } from '../../types';

interface TimeSlotsProps {
  prestationId: string;
  /** Jour sélectionné (YYYY-MM-DD). */
  date: string;
  selected: Creneau | null;
  onSelect: (creneau: Creneau) => void;
}

/** Liste des créneaux horaires disponibles d'un jour, en pills. */
export function TimeSlots({ prestationId, date, selected, onSelect }: TimeSlotsProps) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['creneaux', prestationId, date],
    queryFn: () => fetchCreneaux(prestationId, date),
  });

  const creneaux = (data ?? []).filter((c) => c.disponible);

  return (
    <div>
      <p className="mb-3 text-sm font-medium capitalize text-noir">
        {formatDateLongue(date)}
      </p>

      {isLoading && (
        <div className="flex justify-center py-6">
          <Spinner size={32} />
        </div>
      )}

      {isError && (
        <p className="text-sm text-red-500">
          Impossible de charger les créneaux. Veuillez réessayer.
        </p>
      )}

      {!isLoading && !isError && creneaux.length === 0 && (
        <p className="rounded-lg bg-or-pale/50 px-4 py-3 text-sm text-gray-600">
          Aucun créneau disponible ce jour. Choisissez une autre date.
        </p>
      )}

      {!isLoading && !isError && creneaux.length > 0 && (
        <div className="flex flex-wrap gap-2.5">
          {creneaux.map((c) => {
            const estSelectionne = selected?.id === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelect(c)}
                className={cn(
                  'rounded-lg border px-4 py-2 text-sm font-medium transition-colors',
                  estSelectionne
                    ? 'border-or bg-or text-white'
                    : 'border-or text-or hover:bg-or-pale',
                )}
              >
                {c.heureDebut}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
