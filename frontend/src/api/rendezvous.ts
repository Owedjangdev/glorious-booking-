import type { CreateRendezVousInput, RendezVous } from '../types';

const API_URL = import.meta.env.VITE_API_URL;

/**
 * Crée un rendez-vous. Le backend identifie/crée la cliente à partir
 * du numéro de téléphone et déclenche les messages WhatsApp.
 */
export async function createRendezVous(
  data: CreateRendezVousInput,
): Promise<RendezVous> {
  const res = await fetch(`${API_URL}/rendezvous`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Erreur lors de la réservation');
  return res.json();
}
