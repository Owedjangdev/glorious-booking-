/**
 * Types partagés de l'interface cliente.
 * Reflètent les modèles exposés par l'API NestJS (Prisma).
 */

/** Catégorie d'une prestation. Le backend reste la source de vérité. */
export type CategoriePrestation = 'Visage' | 'Corps' | 'Ongles' | 'Cheveux' | 'Maquillage';

/** Statut d'un rendez-vous côté métier. */
export type StatutRendezVous =
  | 'EN_ATTENTE'
  | 'CONFIRME'
  | 'ANNULE'
  | 'TERMINE';

/** Origine d'une fiche cliente. */
export type SourceCliente = 'EN_LIGNE' | 'MANUEL';

export interface Prestation {
  id: string;
  nom: string;
  description: string;
  /** Durée du soin en minutes. */
  dureeMin: number;
  /** Prix en FCFA (entier). */
  prix: number;
  categorie: string;
  /** URLs des photos de la prestation. */
  photos: string[];
  actif: boolean;
  /** Ordre d'affichage dans le catalogue. */
  ordre: number;
}

export interface Creneau {
  id: string;
  /** Date au format ISO (YYYY-MM-DD). */
  date: string;
  /** Heure de début au format HH:mm. */
  heureDebut: string;
  /** Heure de fin au format HH:mm. */
  heureFin: string;
  disponible: boolean;
  prestationId: string;
}

export interface RendezVous {
  id: string;
  clienteId: string;
  creneauId: string;
  statut: StatutRendezVous;
  /** Date de création au format ISO. */
  createdAt: string;
}

export interface Cliente {
  id: string;
  nom: string;
  /** Numéro au format international (+229XXXXXXXX). */
  telephone: string;
  source: SourceCliente;
  createdAt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  reponse: string;
  /** Ordre d'affichage. */
  ordre: number;
}

/** Données envoyées pour créer un rendez-vous. */
export interface CreateRendezVousInput {
  creneauId: string;
  nom: string;
  telephone: string;
}
