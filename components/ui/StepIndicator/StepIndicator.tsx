"use client";

import { colorTransition } from "../button-tones";
import { IconButton } from "../IconButton";

/*
 * Indicateur d'étapes (mobile, sans maquette Figma) : créé pour le schéma Double Diamant / tournesol (DoubleFlower),
 * réutilisé par l'User journey de Flash Invaders (demande de l'utilisateur).
 * Précédent et suivant : iconButton tertiary white CaretLeft / CaretRight, sans texte au curseur (tactile).
 * Repères en pastilles (--step-indicator-dot, shape/brand/bright pour l'étape montrée, faded/white/40 sinon), centrés
 * entre les deux boutons ; zone d'appui de la taille d'une icône (--icon-lg), plus étroite s'il faut tenir dans la
 * largeur. Les pastilles peuvent être réparties en
 * groupes, séparés par spacing/sm.
 * Un bouton n'est désactivé que si previousDisabled / nextDisabled le demandent (le schéma tourne en boucle).
 */

export type StepIndicatorStep = { key: string; label: string };

export type StepIndicatorProps = {
  /** Étapes, en un ou plusieurs groupes. */
  groups: StepIndicatorStep[][];
  /** Clé de l'étape montrée (aucune pastille allumée si absente des groupes). */
  current: string | null;
  onSelect: (key: string) => void;
  previousLabel: string;
  nextLabel: string;
  onPrevious: () => void;
  onNext: () => void;
  previousDisabled?: boolean;
  nextDisabled?: boolean;
  className?: string;
};

export function StepIndicator({
  groups,
  current,
  onSelect,
  previousLabel,
  nextLabel,
  onPrevious,
  onNext,
  previousDisabled = false,
  nextDisabled = false,
  className = "",
}: StepIndicatorProps) {
  return (
    <div className={`flex items-center gap-xs ${className}`}>
      {previousDisabled ? (
        <IconButton icon="CaretLeft" label={previousLabel} cursorLabel={null} variant="tertiary" color="white" disabled />
      ) : (
        <IconButton icon="CaretLeft" label={previousLabel} cursorLabel={null} variant="tertiary" color="white" onClick={onPrevious} />
      )}
      {/* Beaucoup d'étapes : les zones d'appui rétrécissent pour tenir entre les boutons (pastilles inchangées). */}
      <div className="flex min-w-0 flex-1 justify-center gap-sm">
        {groups.map((group, g) => (
          <div key={g} className="flex min-w-0">
            {group.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                aria-label={label}
                aria-current={current === key ? "step" : undefined}
                onClick={() => onSelect(key)}
                className="flex h-(--icon-lg) w-(--icon-lg) min-w-0 shrink cursor-pointer items-center justify-center"
              >
                <span
                  aria-hidden
                  className={`size-(--step-indicator-dot) rounded-full ${colorTransition} ${current === key ? "bg-shape-brand-bright" : "bg-faded-white-40"}`}
                />
              </button>
            ))}
          </div>
        ))}
      </div>
      {nextDisabled ? (
        <IconButton icon="CaretRight" label={nextLabel} cursorLabel={null} variant="tertiary" color="white" disabled />
      ) : (
        <IconButton icon="CaretRight" label={nextLabel} cursorLabel={null} variant="tertiary" color="white" onClick={onNext} />
      )}
    </div>
  );
}
