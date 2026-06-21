import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchFaq } from '../../api/faq';
import { SpinnerOverlay } from '../../components/ui/Spinner';
import { StateMessage } from '../../components/ui/StateMessage';
import { Button } from '../../components/ui/Button';
import { PlusIcon, MinusIcon } from '../../components/ui/icons';
import { cn } from '../../lib/cn';
import type { FaqItem } from '../../types';

export function FaqPage() {
  const [ouvert, setOuvert] = useState<string | null>(null);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['faq'],
    queryFn: fetchFaq,
  });

  const items: FaqItem[] = data ?? [];

  const toggle = (id: string) => setOuvert((cur) => (cur === id ? null : id));

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <header className="mb-10 text-center">
        <h1 className="font-serif text-4xl text-noir sm:text-5xl">
          Questions fréquentes
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-gray-600">
          Tout ce que vous devez savoir avant votre rendez-vous.
        </p>
        <div className="mx-auto mt-5 h-px w-24 bg-or-pale" />
      </header>

      {isLoading && <SpinnerOverlay label="Chargement des questions…" />}

      {isError && (
        <StateMessage
          tone="error"
          title="Impossible de charger la FAQ"
          action={
            <Button variant="secondary" onClick={() => refetch()}>
              Réessayer
            </Button>
          }
        />
      )}

      {!isLoading && !isError && items.length === 0 && (
        <StateMessage
          title="Aucune question pour le moment"
          description="Cette rubrique sera bientôt enrichie."
        />
      )}

      {!isLoading && !isError && items.length > 0 && (
        <div className="space-y-3">
          {items.map((item) => {
            const isOpen = ouvert === item.id;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-xl border border-or-pale bg-white"
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-medium text-noir">{item.question}</span>
                  <span className="shrink-0 text-or">
                    {isOpen ? (
                      <MinusIcon width={22} height={22} />
                    ) : (
                      <PlusIcon width={22} height={22} />
                    )}
                  </span>
                </button>
                <div
                  className={cn(
                    'grid transition-all duration-300 ease-out',
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="bg-or-pale px-5 py-4 text-sm leading-relaxed text-gray-700">
                      {item.reponse}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
