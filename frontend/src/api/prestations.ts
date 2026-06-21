import type { Prestation } from '../types';

const API_URL = import.meta.env.VITE_API_URL;

/**
 * Récupère la liste des prestations actives.
 * @param categorie Filtre optionnel par catégorie.
 */
export async function fetchPrestations(categorie?: string): Promise<Prestation[]> {
  const url =
    categorie && categorie !== 'Tous'
      ? `${API_URL}/prestations?categorie=${encodeURIComponent(categorie)}`
      : `${API_URL}/prestations`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Erreur chargement prestations');
  return res.json();
}

/** Récupère uniquement les prestations mises en avant (page d'accueil). */
export async function fetchPrestationsVedettes(): Promise<Prestation[]> {
  const res = await fetch(`${API_URL}/prestations?featured=true`);
  if (!res.ok) throw new Error('Erreur chargement prestations vedettes');
  return res.json();
}

/** Récupère une prestation par son identifiant. */
export async function fetchPrestation(id: string): Promise<Prestation> {
  const res = await fetch(`${API_URL}/prestations/${id}`);
  if (!res.ok) throw new Error('Erreur chargement prestation');
  return res.json();
}
