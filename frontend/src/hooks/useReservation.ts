import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { createRendezVous } from '../api/rendezvous';
import type { Creneau, Prestation, RendezVous } from '../types';

/** Étapes du parcours de réservation. */
export type ReservationStep = 1 | 2 | 3;

export interface ReservationState {
  step: ReservationStep;
  prestation: Prestation | null;
  /** Jour sélectionné (YYYY-MM-DD). */
  date: string | null;
  creneau: Creneau | null;
}

export interface UseReservationResult extends ReservationState {
  setPrestation: (prestation: Prestation) => void;
  setDate: (date: string | null) => void;
  setCreneau: (creneau: Creneau | null) => void;
  goToStep: (step: ReservationStep) => void;
  next: () => void;
  back: () => void;
  /** Soumet le rendez-vous au backend. */
  submit: (coordonnees: { nom: string; telephone: string }) => void;
  /** Résultat de la mutation de création. */
  isSubmitting: boolean;
  isSuccess: boolean;
  error: Error | null;
  rendezVous: RendezVous | undefined;
  reset: () => void;
}

/**
 * Pilote l'état du parcours de réservation en 3 étapes
 * (prestation → créneau → coordonnées) et la création du rendez-vous.
 *
 * @param prestationInitiale Prestation pré-sélectionnée (depuis l'URL).
 */
export function useReservation(
  prestationInitiale?: Prestation | null,
): UseReservationResult {
  const [state, setState] = useState<ReservationState>({
    step: prestationInitiale ? 2 : 1,
    prestation: prestationInitiale ?? null,
    date: null,
    creneau: null,
  });

  const mutation = useMutation({
    mutationFn: createRendezVous,
  });

  const setPrestation = (prestation: Prestation) =>
    // Changer de prestation invalide le créneau précédemment choisi.
    setState((s) => ({ ...s, prestation, date: null, creneau: null }));

  const setDate = (date: string | null) =>
    setState((s) => ({ ...s, date, creneau: null }));

  const setCreneau = (creneau: Creneau | null) =>
    setState((s) => ({ ...s, creneau }));

  const goToStep = (step: ReservationStep) => setState((s) => ({ ...s, step }));

  const next = () =>
    setState((s) => ({
      ...s,
      step: Math.min(3, s.step + 1) as ReservationStep,
    }));

  const back = () =>
    setState((s) => ({
      ...s,
      step: Math.max(1, s.step - 1) as ReservationStep,
    }));

  const submit = (coordonnees: { nom: string; telephone: string }) => {
    if (!state.creneau) return;
    mutation.mutate({
      creneauId: state.creneau.id,
      nom: coordonnees.nom,
      telephone: coordonnees.telephone,
    });
  };

  const reset = () => {
    mutation.reset();
    setState({ step: 1, prestation: null, date: null, creneau: null });
  };

  return {
    ...state,
    setPrestation,
    setDate,
    setCreneau,
    goToStep,
    next,
    back,
    submit,
    isSubmitting: mutation.isPending,
    isSuccess: mutation.isSuccess,
    error: mutation.error,
    rendezVous: mutation.data,
    reset,
  };
}
