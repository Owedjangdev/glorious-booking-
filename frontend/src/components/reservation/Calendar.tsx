import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchJoursDisponibles } from '../../api/creneaux';
import { Spinner } from '../ui/Spinner';
import { ChevronLeftIcon, ChevronRightIcon } from '../ui/icons';
import { cn } from '../../lib/cn';
import { toISODate, toISOMonth } from '../../lib/format';

interface CalendarProps {
  prestationId: string;
  /** Jour sélectionné (YYYY-MM-DD). */
  selected: string | null;
  onSelect: (date: string) => void;
}

const JOURS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
const MOIS = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
];

/** Calendrier mensuel : seuls les jours avec créneaux disponibles sont cliquables. */
export function Calendar({ prestationId, selected, onSelect }: CalendarProps) {
  // Premier jour du mois actuellement affiché.
  const [curseur, setCurseur] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const mois = toISOMonth(curseur);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['jours-disponibles', prestationId, mois],
    queryFn: () => fetchJoursDisponibles(prestationId, mois),
  });

  const disponibles = useMemo(() => new Set(data ?? []), [data]);

  // Aujourd'hui (sans l'heure) pour griser le passé.
  const aujourdHui = useMemo(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }, []);

  // Grille du mois : décalage du 1er jour (lundi = 0) + nombre de jours.
  const cells = useMemo(() => {
    const annee = curseur.getFullYear();
    const m = curseur.getMonth();
    const premier = new Date(annee, m, 1);
    const decalage = (premier.getDay() + 6) % 7; // lundi en tête
    const nbJours = new Date(annee, m + 1, 0).getDate();
    const result: (Date | null)[] = [];
    for (let i = 0; i < decalage; i++) result.push(null);
    for (let j = 1; j <= nbJours; j++) result.push(new Date(annee, m, j));
    return result;
  }, [curseur]);

  const moisPrecedentPossible =
    curseur.getFullYear() > aujourdHui.getFullYear() ||
    (curseur.getFullYear() === aujourdHui.getFullYear() &&
      curseur.getMonth() > aujourdHui.getMonth());

  const changerMois = (delta: number) =>
    setCurseur((c) => new Date(c.getFullYear(), c.getMonth() + delta, 1));

  return (
    <div className="rounded-xl border border-or-pale bg-white p-5">
      {/* Navigation */}
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => changerMois(-1)}
          disabled={!moisPrecedentPossible}
          aria-label="Mois précédent"
          className="rounded-lg p-2 text-or transition-colors hover:bg-or-pale disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronLeftIcon />
        </button>
        <span className="font-serif text-lg capitalize text-noir">
          {MOIS[curseur.getMonth()]} {curseur.getFullYear()}
        </span>
        <button
          type="button"
          onClick={() => changerMois(1)}
          aria-label="Mois suivant"
          className="rounded-lg p-2 text-or transition-colors hover:bg-or-pale"
        >
          <ChevronRightIcon />
        </button>
      </div>

      {/* Entêtes jours */}
      <div className="mb-2 grid grid-cols-7 gap-1 text-center text-xs font-medium text-gray-400">
        {JOURS.map((j, i) => (
          <span key={i}>{j}</span>
        ))}
      </div>

      {/* Grille */}
      <div className="relative grid grid-cols-7 gap-1">
        {isLoading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/70">
            <Spinner size={32} />
          </div>
        )}
        {cells.map((date, i) => {
          if (!date) return <span key={`v-${i}`} />;
          const iso = toISODate(date);
          const passe = date < aujourdHui;
          const dispo = disponibles.has(iso) && !passe;
          const estSelectionne = selected === iso;
          return (
            <button
              key={iso}
              type="button"
              disabled={!dispo}
              onClick={() => onSelect(iso)}
              className={cn(
                'flex h-10 items-center justify-center rounded-lg text-sm transition-colors',
                estSelectionne && 'bg-or font-semibold text-white',
                !estSelectionne && dispo && 'text-noir hover:bg-or-pale',
                !dispo && 'cursor-not-allowed text-gray-300',
              )}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>

      {isError && (
        <p className="mt-4 text-center text-sm text-red-500">
          Impossible de charger les disponibilités de ce mois.
        </p>
      )}
      {!isLoading && !isError && disponibles.size === 0 && (
        <p className="mt-4 text-center text-sm text-gray-500">
          Aucune disponibilité ce mois-ci. Essayez le mois suivant.
        </p>
      )}
    </div>
  );
}
