/** Utilitaires de formatage pour l'affichage côté cliente. */

/** Formate un prix en FCFA avec séparateur de milliers. Ex: 15000 → "15 000 FCFA". */
export function formatPrix(prix: number): string {
  return `${prix.toLocaleString('fr-FR')} FCFA`;
}

/** Formate une durée en minutes. Ex: 90 → "1 h 30", 45 → "45 min". */
export function formatDuree(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const heures = Math.floor(minutes / 60);
  const reste = minutes % 60;
  return reste === 0 ? `${heures} h` : `${heures} h ${reste}`;
}

/** Convertit une Date en clé ISO locale (YYYY-MM-DD) sans décalage UTC. */
export function toISODate(date: Date): string {
  const an = date.getFullYear();
  const mois = String(date.getMonth() + 1).padStart(2, '0');
  const jour = String(date.getDate()).padStart(2, '0');
  return `${an}-${mois}-${jour}`;
}

/** Clé de mois ISO (YYYY-MM). */
export function toISOMonth(date: Date): string {
  const an = date.getFullYear();
  const mois = String(date.getMonth() + 1).padStart(2, '0');
  return `${an}-${mois}`;
}

/** Formate une date ISO (YYYY-MM-DD) en français lisible. Ex: "jeudi 19 juin 2026". */
export function formatDateLongue(iso: string): string {
  const date = new Date(`${iso}T00:00:00`);
  return date.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
