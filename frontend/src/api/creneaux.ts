import type { Creneau } from '../types';

const API_URL = import.meta.env.VITE_API_URL;

/**
 * Récupère les créneaux d'une prestation pour une date donnée.
 * @param prestationId Identifiant de la prestation.
 * @param date Date au format ISO (YYYY-MM-DD).
 */
export async function fetchCreneaux(
  prestationId: string,
  date: string,
): Promise<Creneau[]> {
  const res = await fetch(
    `${API_URL}/creneaux?prestationId=${encodeURIComponent(
      prestationId,
    )}&date=${encodeURIComponent(date)}`,
  );
  if (!res.ok) throw new Error('Erreur chargement créneaux');
  return res.json();
}

/**
 * Récupère les jours qui possèdent au moins un créneau disponible
 * pour une prestation sur un mois donné. Sert à griser les jours vides
 * dans le calendrier de réservation.
 * @param prestationId Identifiant de la prestation.
 * @param mois Mois au format YYYY-MM.
 * @returns Liste de dates ISO (YYYY-MM-DD) disponibles.
 */
export async function fetchJoursDisponibles(
  prestationId: string,
  mois: string,
): Promise<string[]> {
  const res = await fetch(
    `${API_URL}/creneaux/jours?prestationId=${encodeURIComponent(
      prestationId,
    )}&mois=${encodeURIComponent(mois)}`,
  );
  if (!res.ok) throw new Error('Erreur chargement des disponibilités');
  return res.json();
}
