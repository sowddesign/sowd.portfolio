"use client";

import { useState, type ReactNode } from "react";

/*
 * Texte de l'en-tête d'étape (méthode de l'accueil, phases des pages projet) qui change quand on passe d'une étape à
 * l'autre : il réapparaît comme les lignes du menu mobile (animate-menu-line : fondu et légère remontée,
 * --motion-duration-fast / --motion-ease-out), morceau par morceau (index × --motion-menu-stagger), demande de
 * l'utilisateur. Rien à l'arrivée sur la page : seulement après un changement d'étape.
 */
export function StepSwap({ step, index = 0, children }: { step: string; index?: number; children: ReactNode }) {
  const [previous, setPrevious] = useState(step);
  const [changed, setChanged] = useState(false);
  if (previous !== step) {
    setPrevious(step);
    setChanged(true);
  }
  return (
    <span
      key={step}
      className={changed ? "inline-block animate-menu-line motion-reduce:animate-none" : "inline-block"}
      style={changed ? { animationDelay: `calc(${index} * var(--motion-menu-stagger))` } : undefined}
    >
      {children}
    </span>
  );
}
