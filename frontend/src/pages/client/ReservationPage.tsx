import { useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { fetchPrestations } from '../../api/prestations';
import { useReservation } from '../../hooks/useReservation';
import { Stepper } from '../../components/reservation/Stepper';
import { Calendar } from '../../components/reservation/Calendar';
import { TimeSlots } from '../../components/reservation/TimeSlots';
import { PrestationCard } from '../../components/PrestationCard';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';
import { Spinner, SpinnerOverlay } from '../../components/ui/Spinner';
import { StateMessage } from '../../components/ui/StateMessage';
import { CheckIcon } from '../../components/ui/icons';
import { formatDateLongue, formatDuree, formatPrix } from '../../lib/format';
import { cn } from '../../lib/cn';
import type { Prestation } from '../../types';

/** Validation d'un numéro WhatsApp béninois au format international. */
const TEL_REGEX = /^\+229\d{8,10}$/;

interface FormValues {
  nom: string;
  telephone: string;
  consentement: boolean;
}

export function ReservationPage() {
  const [searchParams] = useSearchParams();
  const prestationParam = searchParams.get('prestation');

  // Liste des prestations (étape 1 + résolution de la prestation de l'URL).
  const {
    data: prestations,
    isLoading: prestationsLoading,
    isError: prestationsError,
    refetch,
  } = useQuery({
    queryKey: ['prestations', 'catalogue'],
    queryFn: () => fetchPrestations(),
  });

  const reservation = useReservation();
  const {
    step,
    prestation,
    date,
    creneau,
    setPrestation,
    setDate,
    setCreneau,
    next,
    back,
    goToStep,
    submit,
    isSubmitting,
    isSuccess,
    error,
    reset,
  } = reservation;

  // Pré-sélection depuis l'URL (?prestation=id) : une seule fois.
  const autoSelected = useRef(false);
  useEffect(() => {
    if (autoSelected.current) return;
    if (!prestationParam || !prestations) return;
    const match = prestations.find((p) => p.id === prestationParam);
    if (match) {
      autoSelected.current = true;
      setPrestation(match);
      goToStep(2);
    }
  }, [prestationParam, prestations, setPrestation, goToStep]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <header className="mb-10 text-center">
        <h1 className="font-serif text-3xl text-noir sm:text-4xl">
          Prendre rendez-vous
        </h1>
      </header>

      {!isSuccess && (
        <div className="mb-12">
          <Stepper current={step} />
        </div>
      )}

      {/* Confirmation finale */}
      {isSuccess ? (
        <ConfirmationSuccess
          prestation={prestation}
          date={date}
          heure={creneau?.heureDebut ?? ''}
          onReset={reset}
        />
      ) : (
        <>
          {step === 1 && (
            <Step1
              prestations={prestations ?? []}
              isLoading={prestationsLoading}
              isError={prestationsError}
              onRetry={() => refetch()}
              selected={prestation}
              onSelect={setPrestation}
              onContinue={next}
            />
          )}

          {step === 2 && prestation && (
            <Step2
              prestation={prestation}
              date={date}
              creneau={creneau}
              onSelectDate={setDate}
              onSelectCreneau={setCreneau}
              onBack={back}
              onContinue={next}
            />
          )}

          {step === 3 && prestation && creneau && date && (
            <Step3
              prestation={prestation}
              date={date}
              heure={creneau.heureDebut}
              onBack={back}
              onSubmit={submit}
              isSubmitting={isSubmitting}
              error={error}
            />
          )}
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Étape 1 — Choix de la prestation                                    */
/* ------------------------------------------------------------------ */

function Step1({
  prestations,
  isLoading,
  isError,
  onRetry,
  selected,
  onSelect,
  onContinue,
}: {
  prestations: Prestation[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  selected: Prestation | null;
  onSelect: (p: Prestation) => void;
  onContinue: () => void;
}) {
  if (isLoading) return <SpinnerOverlay label="Chargement des prestations…" />;

  if (isError) {
    return (
      <StateMessage
        tone="error"
        title="Impossible de charger les prestations"
        action={
          <Button variant="secondary" onClick={onRetry}>
            Réessayer
          </Button>
        }
      />
    );
  }

  if (prestations.length === 0) {
    return (
      <StateMessage
        title="Aucune prestation disponible"
        description="Le catalogue sera bientôt mis en ligne."
      />
    );
  }

  return (
    <div>
      <h2 className="mb-6 font-serif text-xl text-noir">
        Choisissez votre prestation
      </h2>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {prestations.map((p) => (
          <PrestationCard
            key={p.id}
            prestation={p}
            compact
            selected={selected?.id === p.id}
            onClick={() => onSelect(p)}
          />
        ))}
      </div>
      <div className="mt-8 flex justify-end">
        <Button disabled={!selected} onClick={onContinue}>
          Continuer
        </Button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Étape 2 — Choix du créneau                                          */
/* ------------------------------------------------------------------ */

function Step2({
  prestation,
  date,
  creneau,
  onSelectDate,
  onSelectCreneau,
  onBack,
  onContinue,
}: {
  prestation: Prestation;
  date: string | null;
  creneau: ReturnType<typeof useReservation>['creneau'];
  onSelectDate: (d: string) => void;
  onSelectCreneau: (c: NonNullable<ReturnType<typeof useReservation>['creneau']>) => void;
  onBack: () => void;
  onContinue: () => void;
}) {
  return (
    <div>
      <RecapPrestation prestation={prestation} />

      <h2 className="mb-4 mt-8 font-serif text-xl text-noir">
        Choisissez une date
      </h2>
      <Calendar
        prestationId={prestation.id}
        selected={date}
        onSelect={onSelectDate}
      />

      {date && (
        <div className="mt-8 animate-fade-in">
          <h2 className="mb-4 font-serif text-xl text-noir">
            Choisissez un horaire
          </h2>
          <TimeSlots
            prestationId={prestation.id}
            date={date}
            selected={creneau}
            onSelect={onSelectCreneau}
          />
        </div>
      )}

      <div className="mt-10 flex justify-between">
        <Button variant="ghost" onClick={onBack}>
          ← Retour
        </Button>
        <Button disabled={!creneau} onClick={onContinue}>
          Continuer
        </Button>
      </div>
    </div>
  );
}

/** Récapitulatif compact de la prestation choisie. */
function RecapPrestation({ prestation }: { prestation: Prestation }) {
  return (
    <Card className="flex items-center justify-between gap-4 bg-white p-4">
      <div>
        <p className="font-serif text-lg text-noir">{prestation.nom}</p>
        <p className="text-sm text-gray-500">
          {formatDuree(prestation.dureeMin)} · {prestation.categorie}
        </p>
      </div>
      <span className="shrink-0 font-semibold text-or">
        {formatPrix(prestation.prix)}
      </span>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Étape 3 — Coordonnées et confirmation                               */
/* ------------------------------------------------------------------ */

function Step3({
  prestation,
  date,
  heure,
  onBack,
  onSubmit,
  isSubmitting,
  error,
}: {
  prestation: Prestation;
  date: string;
  heure: string;
  onBack: () => void;
  onSubmit: (coordonnees: { nom: string; telephone: string }) => void;
  isSubmitting: boolean;
  error: Error | null;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: { nom: '', telephone: '', consentement: false },
  });

  const submitForm = handleSubmit((values) =>
    onSubmit({ nom: values.nom.trim(), telephone: values.telephone.trim() }),
  );

  return (
    <div>
      {/* Récapitulatif */}
      <Card className="bg-or-pale">
        <h2 className="mb-3 font-serif text-lg text-noir">
          Récapitulatif de votre réservation
        </h2>
        <dl className="space-y-1.5 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-gray-600">Prestation</dt>
            <dd className="text-right font-medium text-noir">{prestation.nom}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-gray-600">Date</dt>
            <dd className="text-right font-medium capitalize text-noir">
              {formatDateLongue(date)}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-gray-600">Heure</dt>
            <dd className="text-right font-medium text-noir">{heure}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-or/20 pt-2">
            <dt className="text-gray-600">Prix</dt>
            <dd className="text-right font-semibold text-or">
              {formatPrix(prestation.prix)}
            </dd>
          </div>
        </dl>
      </Card>

      {/* Formulaire */}
      <form onSubmit={submitForm} className="mt-8 space-y-5" noValidate>
        <Input
          label="Votre prénom et nom"
          placeholder="Ex : Awa Koutché"
          error={errors.nom?.message}
          {...register('nom', {
            required: 'Veuillez indiquer votre prénom et nom.',
            minLength: { value: 2, message: 'Nom trop court.' },
          })}
        />

        <Input
          label="Numéro WhatsApp"
          type="tel"
          inputMode="tel"
          placeholder="+229XXXXXXXX"
          error={errors.telephone?.message}
          {...register('telephone', {
            required: 'Veuillez indiquer votre numéro WhatsApp.',
            pattern: {
              value: TEL_REGEX,
              message: 'Format attendu : +229 suivi de votre numéro.',
            },
          })}
        />

        <label className="flex items-start gap-3 text-sm text-gray-700">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#B8860B]"
            {...register('consentement', {
              required:
                'Votre accord est nécessaire pour recevoir la confirmation.',
            })}
          />
          <span>
            J’accepte de recevoir des messages WhatsApp de confirmation et de
            rappel.
          </span>
        </label>
        {errors.consentement && (
          <p className={cn('-mt-3 text-sm text-red-500')}>
            {errors.consentement.message}
          </p>
        )}

        {error && (
          <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
            Une erreur est survenue lors de la réservation. Le créneau n’est
            peut-être plus disponible — veuillez réessayer.
          </p>
        )}

        <Button
          type="submit"
          fullWidth
          size="lg"
          disabled={isSubmitting}
          className="py-4"
        >
          {isSubmitting ? (
            <>
              <Spinner size={22} className="text-white" />
              Réservation en cours…
            </>
          ) : (
            'Confirmer ma réservation'
          )}
        </Button>
      </form>

      <div className="mt-6 flex justify-start">
        <Button variant="ghost" onClick={onBack} disabled={isSubmitting}>
          ← Retour
        </Button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Écran de succès                                                     */
/* ------------------------------------------------------------------ */

function ConfirmationSuccess({
  prestation,
  date,
  heure,
  onReset,
}: {
  prestation: Prestation | null;
  date: string | null;
  heure: string;
  onReset: () => void;
}) {
  return (
    <div className="animate-fade-in text-center">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-or-pale text-or">
        <CheckIcon width={44} height={44} />
      </div>
      <h2 className="mt-6 font-serif text-2xl text-noir sm:text-3xl">
        Réservation confirmée !
      </h2>

      {prestation && date && (
        <p className="mt-3 text-gray-600">
          <span className="font-medium text-noir">{prestation.nom}</span>
          <br />
          <span className="capitalize">{formatDateLongue(date)}</span> à {heure}
        </p>
      )}

      <p className="mx-auto mt-6 max-w-md text-gray-600">
        Vous allez recevoir un message WhatsApp de confirmation dans quelques
        instants.
      </p>

      <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link to="/">
          <Button variant="secondary">Retour à l’accueil</Button>
        </Link>
        <Button variant="ghost" onClick={onReset}>
          Prendre un autre rendez-vous
        </Button>
      </div>
    </div>
  );
}
