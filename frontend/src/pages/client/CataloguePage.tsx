import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchPrestations } from '../../api/prestations';
import { PrestationCard } from '../../components/PrestationCard';
import { PrestationCardSkeleton } from '../../components/ui/Skeleton';
import { StateMessage } from '../../components/ui/StateMessage';
import { Button } from '../../components/ui/Button';
import { cn } from '../../lib/cn';
import type { Prestation } from '../../types';

const TOUS = 'Tous';

export function CataloguePage() {
  const [categorie, setCategorie] = useState<string>(TOUS);

  // On charge toutes les prestations une fois, puis on filtre côté client
  // pour un changement de catégorie instantané (sans rechargement réseau).
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['prestations', 'catalogue'],
    queryFn: () => fetchPrestations(),
  });

  const prestations = useMemo<Prestation[]>(() => data ?? [], [data]);

  // Catégories dérivées des données, dans l'ordre d'apparition.
  const categories = useMemo<string[]>(() => {
    const set: string[] = [];
    for (const p of prestations) {
      if (p.categorie && !set.includes(p.categorie)) set.push(p.categorie);
    }
    return [TOUS, ...set];
  }, [prestations]);

  const filtrees = useMemo(
    () =>
      categorie === TOUS
        ? prestations
        : prestations.filter((p) => p.categorie === categorie),
    [prestations, categorie],
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      {/* En-tête */}
      <header className="mb-10 text-center">
        <h1 className="font-serif text-4xl text-noir sm:text-5xl">
          Nos Prestations
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-gray-600">
          Découvrez l’ensemble de nos soins et réservez celui qui vous
          ressemble.
        </p>
        <div className="mx-auto mt-5 h-px w-24 bg-or-pale" />
      </header>

      {/* Filtres par catégorie */}
      {!isLoading && !isError && prestations.length > 0 && (
        <div className="no-scrollbar mb-10 flex gap-3 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center">
          {categories.map((cat) => {
            const actif = cat === categorie;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategorie(cat)}
                className={cn(
                  'whitespace-nowrap rounded-full border px-5 py-2 text-sm font-medium transition-colors',
                  actif
                    ? 'border-or bg-or text-white'
                    : 'border-or text-or hover:bg-or-pale',
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {/* États */}
      {isLoading && (
        <div className="grid gap-8 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <PrestationCardSkeleton key={i} />
          ))}
        </div>
      )}

      {isError && (
        <StateMessage
          tone="error"
          title="Impossible de charger les prestations"
          description="Une erreur est survenue lors du chargement."
          action={
            <Button variant="secondary" onClick={() => refetch()}>
              Réessayer
            </Button>
          }
        />
      )}

      {!isLoading && !isError && prestations.length === 0 && (
        <StateMessage
          title="Aucune prestation disponible"
          description="Le catalogue sera bientôt mis en ligne."
        />
      )}

      {!isLoading && !isError && prestations.length > 0 && filtrees.length === 0 && (
        <StateMessage
          title="Aucune prestation dans cette catégorie"
          description="Essayez une autre catégorie pour découvrir nos soins."
          action={
            <Button variant="secondary" onClick={() => setCategorie(TOUS)}>
              Voir toutes les prestations
            </Button>
          }
        />
      )}

      {!isLoading && !isError && filtrees.length > 0 && (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {filtrees.map((p) => (
            <PrestationCard
              key={p.id}
              prestation={p}
              footer={
                <Link to={`/reservation?prestation=${p.id}`}>
                  <Button fullWidth>Réserver</Button>
                </Link>
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
