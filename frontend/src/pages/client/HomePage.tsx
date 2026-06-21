import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchPrestationsVedettes } from '../../api/prestations';
import { PrestationCard } from '../../components/PrestationCard';
import { PrestationCardSkeleton } from '../../components/ui/Skeleton';
import { StateMessage } from '../../components/ui/StateMessage';
import { Button } from '../../components/ui/Button';
import { Logo } from '../../components/ui/Logo';
import { AwardIcon, LeafIcon, SparkleIcon } from '../../components/ui/icons';
import type { Prestation } from '../../types';

const atouts = [
  {
    icon: AwardIcon,
    titre: 'Expertise',
    texte:
      'Des soins réalisés par une esthéticienne diplômée, à l’écoute de vos besoins et de votre peau.',
  },
  {
    icon: SparkleIcon,
    titre: 'Qualité',
    texte:
      'Des produits sélectionnés avec soin et un protocole rigoureux pour des résultats visibles.',
  },
  {
    icon: LeafIcon,
    titre: 'Sérénité',
    texte:
      'Un cadre calme et raffiné, pensé comme une parenthèse de bien-être loin du tumulte.',
  },
];

export function HomePage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['prestations', 'vedettes'],
    queryFn: fetchPrestationsVedettes,
  });

  const vedettes: Prestation[] = (data ?? []).slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-noir">
        {/* Halos dorés */}
        <div className="absolute inset-0 bg-gradient-to-br from-noir via-noir to-or/20" />
        <div className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(circle_at_25%_20%,#D4A017_0,transparent_40%),radial-gradient(circle_at_80%_70%,#B8860B_0,transparent_45%)]" />
        {/* Poussière scintillante */}
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(#D4A017_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />

        <div className="relative mx-auto flex min-h-[82vh] max-w-4xl items-center justify-center px-4 py-24 sm:px-6">
          {/* Cadre or façon distinction */}
          <div className="relative w-full rounded-2xl border border-or/30 px-6 py-16 text-center sm:px-12 sm:py-20">
            {/* Coins dorés */}
            <span className="absolute -left-px -top-px h-10 w-10 rounded-tl-2xl border-l-2 border-t-2 border-or" />
            <span className="absolute -right-px -top-px h-10 w-10 rounded-tr-2xl border-r-2 border-t-2 border-or" />
            <span className="absolute -bottom-px -left-px h-10 w-10 rounded-bl-2xl border-b-2 border-l-2 border-or" />
            <span className="absolute -bottom-px -right-px h-10 w-10 rounded-br-2xl border-b-2 border-r-2 border-or" />

            <p className="mb-6 text-xs uppercase tracking-[0.4em] text-or/80">
              Institut de Beauté · Cotonou
            </p>

            <Logo size="xl" tone="light" />

            <p className="mx-auto mt-8 max-w-xl text-lg text-white/80">
              Révélez votre éclat naturel — soins du visage, du corps et des
              ongles dans un écrin d’élégance et de sérénité.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Link to="/reservation">
                <Button size="lg" className="w-full sm:w-auto">
                  Prendre rendez-vous
                </Button>
              </Link>
              <Link to="/catalogue">
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full border-white/40 text-white hover:bg-white/10 sm:w-auto"
                >
                  Découvrir nos soins
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Prestations vedettes */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-or">Sélection</p>
          <h2 className="mt-2 font-serif text-3xl text-noir sm:text-4xl">
            Nos prestations vedettes
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-or-pale" />
        </div>

        {isLoading && (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <PrestationCardSkeleton key={i} />
            ))}
          </div>
        )}

        {isError && (
          <StateMessage
            tone="error"
            title="Impossible de charger les prestations"
            description="Veuillez réessayer dans quelques instants."
          />
        )}

        {!isLoading && !isError && vedettes.length === 0 && (
          <StateMessage
            title="Bientôt disponibles"
            description="Nos prestations vedettes seront affichées ici très prochainement."
          />
        )}

        {!isLoading && !isError && vedettes.length > 0 && (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {vedettes.map((p) => (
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

        <div className="mt-12 text-center">
          <Link to="/catalogue">
            <Button variant="ghost">Voir toutes les prestations →</Button>
          </Link>
        </div>
      </section>

      {/* Pourquoi nous choisir */}
      <section className="border-y border-or-pale bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="font-serif text-3xl text-noir sm:text-4xl">
              Pourquoi nous choisir
            </h2>
            <div className="mx-auto mt-4 h-px w-24 bg-or-pale" />
          </div>
          <div className="grid gap-10 md:grid-cols-3">
            {atouts.map(({ icon: Icon, titre, texte }) => (
              <div key={titre} className="flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-or-pale text-or">
                  <Icon width={28} height={28} />
                </div>
                <h3 className="mt-5 font-serif text-xl text-noir">{titre}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-gray-600">
                  {texte}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA finale */}
      <section className="bg-or">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
          <h2 className="font-serif text-3xl text-noir sm:text-4xl">
            Prête à vous offrir un moment rien qu’à vous ?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-noir/80">
            Réservez votre soin en quelques clics. Vous recevrez une confirmation
            par WhatsApp.
          </p>
          <Link to="/reservation" className="mt-8 inline-block">
            <Button
              size="lg"
              className="bg-noir text-white hover:bg-noir/90"
            >
              Réserver maintenant
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
