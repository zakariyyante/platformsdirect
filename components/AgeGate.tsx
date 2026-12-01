'use client';

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'pd-age-gate-ack';

export default function AgeGate() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!window.sessionStorage.getItem(STORAGE_KEY)) {
      setIsOpen(true);
    }
  }, []);

  const dismiss = () => {
    window.sessionStorage.setItem(STORAGE_KEY, '1');
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-end justify-center bg-black/60 p-4 sm:items-center" role="presentation">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="age-gate-title"
        aria-describedby="age-gate-description"
        className="w-full max-w-sm rounded-2xl border border-border bg-card-bg p-5 shadow-2xl"
      >
        <h2 id="age-gate-title" className="text-base font-extrabold text-foreground">Accès 18+</h2>
        <p id="age-gate-description" className="mt-1 text-xs leading-relaxed text-muted-foreground">
          Cette plateforme jeux en ligne s&apos;adresse aux personnes majeures. Le classement reste accessible. Aide : 09 74 75 13 13, joueurs-info-service.fr.
        </p>
        <button
          type="button"
          onClick={dismiss}
          className="mt-4 w-full rounded-full bg-primary py-2.5 text-sm font-bold text-primary-foreground transition-all hover:brightness-110"
        >
          Continuer
        </button>
      </div>
    </div>
  );
}
