import type { FaqItem } from '../types';

const API_URL = import.meta.env.VITE_API_URL;

/** Récupère les questions fréquentes triées par ordre d'affichage. */
export async function fetchFaq(): Promise<FaqItem[]> {
  const res = await fetch(`${API_URL}/faq`);
  if (!res.ok) throw new Error('Erreur chargement FAQ');
  return res.json();
}
