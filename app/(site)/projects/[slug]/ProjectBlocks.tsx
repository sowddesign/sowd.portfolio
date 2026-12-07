import type { ReactNode } from "react";

/*
 * Blocs communs aux pages projet construites sur le modèle de Flash Invaders (Figma « body/projetDescription ») :
 * trait, titre de bloc, libellé et contenu, bloc texte | média, colonnes média, blocs d'une phase.
 */

export function Divider({ vertical = false }: { vertical?: boolean }) {
  return vertical ? (
    <span aria-hidden className="w-0 shrink-0 self-stretch border-l border-shape-neutral-white" />
  ) : (
    <span aria-hidden className="w-full shrink-0 border-t border-shape-neutral-white" />
  );
}

/** Titre de bloc (headings/H4) et sous-titre facultatif (captionText/small/italic), écart spacing/xs. */
export function BlockTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="flex flex-col gap-xs">
      <h3 className="type-h4">{title}</h3>
      {subtitle && <p className="type-caption-small-italic">{subtitle}</p>}
    </div>
  );
}

/** Libellé (body/accentuation) puis son contenu, écart spacing/sm. */
export function Field({ label, labelClassName = "", children }: { label: string; labelClassName?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-sm">
      <p className={`type-body-accentuation ${labelClassName}`}>{label}</p>
      {children}
    </div>
  );
}

/** Bloc : texte (écarts spacing/lg, marges haut et bas spacing/lg), trait vertical, média ; mediaFirst : média à gauche. */
/*  Mobile (demande de l'utilisateur) : titre et texte, trait, puis média dessous, quel que soit mediaFirst. */
/* textSpacing : marges haut et bas du texte (lg par défaut ; xxl en test sur C-Média : 48 en desktop, 32 en mobile comme la méthode, demande de l'utilisateur). */
export function Block({
  text,
  media,
  mediaFirst = false,
  textSpacing = "lg",
}: { text: ReactNode; media: ReactNode; mediaFirst?: boolean; textSpacing?: "lg" | "xxl" }) {
  return (
    <div className={`flex w-full flex-col project-desktop:flex-row project-desktop:gap-lg ${mediaFirst ? "project-desktop:flex-row-reverse" : ""}`}>
      <div className={`flex min-w-0 flex-1 flex-col gap-lg ${textSpacing === "xxl" ? "py-xl project-desktop:py-xxl" : "py-lg"}`}>{text}</div>
      <span aria-hidden className="w-full shrink-0 self-stretch border-t border-shape-neutral-white project-desktop:w-0 project-desktop:border-t-0 project-desktop:border-l" />
      {media}
    </div>
  );
}

/** Colonne média : remplit la hauteur du bloc, donnée par le texte (marges haut et bas spacing/lg).
    Mobile : à la hauteur de son contenu, mêmes marges. spacing xxl : marges de 48 en desktop, 32 en mobile (test sur C-Média). */
export function Media({ children, spacing = "lg" }: { children: ReactNode; spacing?: "lg" | "xxl" }) {
  return (
    <div className={`relative min-w-0 flex-1 self-stretch project-desktop:py-none ${spacing === "xxl" ? "py-xl" : "py-lg"}`}>
      <div
        className={`flex flex-col project-desktop:absolute project-desktop:inset-x-none ${
          spacing === "xxl" ? "project-desktop:inset-y-xxl" : "project-desktop:inset-y-lg"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

/** Colonne média à la hauteur de son contenu (marges haut et bas spacing/lg ; spacing xxl en test sur C-Média : 48 en desktop, 32 en mobile). */
export function FixedMedia({ children, spacing = "lg" }: { children: ReactNode; spacing?: "lg" | "xxl" }) {
  return <div className={`min-w-0 flex-1 ${spacing === "xxl" ? "py-xl project-desktop:py-xxl" : "py-lg"}`}>{children}</div>;
}

/** Blocs d'une phase séparés par un trait (trait entre deux phases et avant le pied de page : Phases).
    Mobile : 48 après le trait (spacing/lg ajouté au spacing/lg du haut de chaque bloc, demande de l'utilisateur). */
export function PhaseBlocks({ blocks }: { blocks: ReactNode[] }) {
  return (
    <div className="flex w-full flex-col px-md project-desktop:px-lg">
      {blocks.map((block, i) => (
        <div key={i} className="flex w-full flex-col">
          {i > 0 && <Divider />}
          {i > 0 ? <div className="pt-lg project-desktop:pt-none">{block}</div> : block}
        </div>
      ))}
    </div>
  );
}
