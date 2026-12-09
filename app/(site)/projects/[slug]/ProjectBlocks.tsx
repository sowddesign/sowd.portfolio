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

/** Numéro de bloc « 01 », suivi d'un trait vertical (Figma 6503:9456, headings/H4) : compteur CSS « project-block »,
    remis à zéro par la page projet, donc numéros continus sur tout le projet (demande de l'utilisateur).
    Écart de 10 sans variable dans Figma → spacing/sm (validé par l'utilisateur) : à placer dans un conteneur gap-sm. */
export function BlockNumber() {
  return (
    <>
      <span
        aria-hidden
        className="type-h4 shrink-0 [counter-increment:project-block] before:content-[counter(project-block,decimal-leading-zero)]"
      />
      <Divider vertical />
    </>
  );
}

/** Titre de bloc numéroté « 01 | titre » (headings/H4), puis sous-titre facultatif (captionText/small/italic) sous la
    rangée, écart spacing/xs ; suivi d'un trait sur toute la largeur (demande de l'utilisateur, Figma 6468:9021), placé
    dans la colonne du bloc (écart spacing/lg de part et d'autre). */
/** actions : boutons à droite du titre, placés comme ceux du persona : deux moitiés exactes, boutons alignés sur
    « précédente » de l'en-tête de phase (moitié de l'écran + spacing/lg, demande de l'utilisateur). */
export function BlockTitle({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  const heading = (
    /* Pas de flex-1 : dans une colonne de texte plus basse que le média voisin, le titre s'étirerait sur toute la
       hauteur et pousserait la suite en bas. */
    <div className="flex min-w-0 flex-col gap-xs">
      <div className="flex items-center gap-sm">
        <BlockNumber />
        <h3 className="type-h4 min-w-0 flex-1">{title}</h3>
      </div>
      {subtitle && <p className="type-caption-small-italic">{subtitle}</p>}
    </div>
  );
  return (
    <>
      {actions ? (
        <div className="grid w-full grid-cols-2 items-end">
          {heading}
          <div className="flex min-w-0 items-end gap-sm px-lg">{actions}</div>
        </div>
      ) : (
        heading
      )}
      <Divider />
    </>
  );
}

/** Petit titre (headings/subheading, comme C-Média, demande de l'utilisateur) puis son contenu, écart spacing/sm ;
    labelStyle « accentuation » : libellé body/accentuation (titres des actions de C-Média) ; subtitle : précision en
    captionText/italic sous le titre, écart spacing/xs (demande de l'utilisateur). */
export function Field({
  label,
  labelStyle = "subheading",
  subtitle,
  labelClassName = "",
  className = "",
  children,
}: {
  label: string;
  labelStyle?: "subheading" | "accentuation";
  subtitle?: string;
  labelClassName?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-sm ${className}`}>
      {subtitle ? (
        <div className="flex flex-col gap-xs">
          <p className={`${labelStyle === "subheading" ? "type-subheading" : "type-body-accentuation"} ${labelClassName}`}>{label}</p>
          <p className="type-caption-italic">{subtitle}</p>
        </div>
      ) : (
        <p className={`${labelStyle === "subheading" ? "type-subheading" : "type-body-accentuation"} ${labelClassName}`}>{label}</p>
      )}
      {children}
    </div>
  );
}

/** Bloc : texte (écarts spacing/lg, marges haut et bas spacing/xxl en desktop, spacing/xl en mobile, comme la méthode,
    demande de l'utilisateur), trait vertical, média ; mediaFirst : média à gauche. */
/*  Mobile (demande de l'utilisateur) : titre et texte, trait, puis média dessous, quel que soit mediaFirst. */
export function Block({ text, media, mediaFirst = false }: { text: ReactNode; media: ReactNode; mediaFirst?: boolean }) {
  return (
    <div
      className={`flex w-full flex-col project-desktop:flex-row project-desktop:gap-lg ${mediaFirst ? "project-desktop:flex-row-reverse" : ""}`}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-lg py-xl project-desktop:py-xxl">{text}</div>
      <span
        aria-hidden
        className="w-full shrink-0 self-stretch border-t border-shape-neutral-white project-desktop:w-0 project-desktop:border-t-0 project-desktop:border-l"
      />
      {media}
    </div>
  );
}

/** Colonne média : remplit la hauteur du bloc, donnée par le texte (marges haut et bas spacing/xxl).
    Mobile : à la hauteur de son contenu, marges spacing/xl. */
export function Media({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-w-0 flex-1 self-stretch py-xl project-desktop:py-none">
      <div className="flex flex-col project-desktop:absolute project-desktop:inset-x-none project-desktop:inset-y-xxl">{children}</div>
    </div>
  );
}

/** Colonne média à la hauteur de son contenu (marges haut et bas spacing/xxl, spacing/xl en mobile).
    Desktop : le contenu suit le défilement tant que le texte voisin est plus haut (demande de l'utilisateur). */
export function FixedMedia({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col self-stretch py-xl project-desktop:py-xxl">
      <div className="project-desktop:sticky project-desktop:top-(--project-flash-sticky-top)">{children}</div>
    </div>
  );
}

/** Blocs d'une phase séparés par un trait (trait entre deux phases et avant le pied de page : Phases).
    Mobile : 48 après le trait (spacing/lg ajouté au spacing/lg du haut de chaque bloc, demande de l'utilisateur). */
export function PhaseBlocks({ blocks }: { blocks: ReactNode[] }) {
  return (
    <div className="flex w-full flex-col px-md project-desktop:px-lg">
      {blocks.map((block, i) => (
        <div key={i} className="flex w-full flex-col">
          {i > 0 && <Divider />}
          {/* Mobile : même grand espacement avant le trait qu'après (spacing/lg en plus), fin de phase comprise
              (demande de l'utilisateur). */}
          <div className={`${i > 0 ? "pt-lg" : ""} pb-lg project-desktop:py-none`}>{block}</div>
        </div>
      ))}
    </div>
  );
}
