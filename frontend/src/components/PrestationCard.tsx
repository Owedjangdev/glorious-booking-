import type { ReactNode } from 'react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { ClockIcon, TagIcon } from './ui/icons';
import { formatDuree, formatPrix } from '../lib/format';
import type { Prestation } from '../types';

interface PrestationCardProps {
  prestation: Prestation;
  /** Zone d'action en bas de carte (ex: bouton Réserver). */
  footer?: ReactNode;
  /** Variante compacte (réservation) : pas de photo. */
  compact?: boolean;
  /** Rend la carte cliquable dans son ensemble. */
  onClick?: () => void;
  /** Met en évidence la carte (sélection). */
  selected?: boolean;
}

/** Image de repli si la prestation n'a pas de photo. */
const PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='225'%3E%3Crect width='400' height='225' fill='%23F3E9C9'/%3E%3Ctext x='50%25' y='50%25' fill='%23B8860B' font-family='Georgia' font-size='22' text-anchor='middle' dominant-baseline='middle'%3EInstitut de Beaut%C3%A9%3C/text%3E%3C/svg%3E";

export function PrestationCard({
  prestation,
  footer,
  compact = false,
  onClick,
  selected = false,
}: PrestationCardProps) {
  const { nom, description, categorie, dureeMin, prix, photos } = prestation;

  return (
    <Card
      noPadding
      hoverable={!!onClick}
      onClick={onClick}
      className={cnSelected(onClick, selected)}
    >
      {!compact && (
        <div className="aspect-video w-full overflow-hidden bg-or-pale">
          <img
            src={photos?.[0] || PLACEHOLDER}
            alt={nom}
            loading="lazy"
            className="h-full w-full rounded-t-xl object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = PLACEHOLDER;
            }}
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <div>
          <Badge>{categorie}</Badge>
        </div>
        <h3 className="mt-3 font-serif text-lg font-semibold text-noir">{nom}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-gray-600">{description}</p>

        <div className="mt-4 flex items-center gap-5 text-sm text-noir">
          <span className="flex items-center gap-1.5 text-gray-700">
            <ClockIcon width={16} height={16} className="text-or" />
            {formatDuree(dureeMin)}
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-or">
            <TagIcon width={16} height={16} />
            {formatPrix(prix)}
          </span>
        </div>

        {footer && <div className="mt-5">{footer}</div>}
      </div>
    </Card>
  );
}

/** Classes additionnelles selon l'état cliquable/sélectionné. */
function cnSelected(onClick?: () => void, selected?: boolean): string {
  const classes = ['flex flex-col h-full'];
  if (onClick) classes.push('cursor-pointer text-left');
  if (selected) classes.push('ring-2 ring-or border-or');
  return classes.join(' ');
}
