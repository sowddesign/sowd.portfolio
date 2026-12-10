import { commun } from "@/content/texts";
import Link from "next/link";
import { Icon } from "../Icon";

/*
 * Message vers la démarche UX — composant Figma « messageContainer » (fichier portfolio, node 4187:20393).
 * La variante Figma « device » passe par les breakpoints, pas par une prop (seul le padding horizontal change ;
 * la taille du texte H4 suit déjà les breakpoints).
 * Tout le bloc (textes et flèche) est un lien vers l'ancre Démarche UX.
 * Textes sur une ligne tant qu'ils tiennent ; sur un écran plus étroit que la maquette (402), ils passent à la ligne
 * au lieu de pousser la flèche hors de l'écran (défilement horizontal de la page).
 * Ombre dropshadow/low sur le groupe texte + flèche ; au survol elle disparaît en fondu
 * (--motion-duration-fast, --motion-ease-out ; choix de l'utilisateur, pas d'état dans Figma).
 */

export type MessageContainerProps = {
  className?: string;
};

export function MessageContainer({ className = "" }: MessageContainerProps) {
  return (
    <div className={`flex w-full flex-col items-center justify-end gap-sm px-md py-sm tablet:px-lg ${className}`}>
      <Link
        href="/#ux-process"
        className="flex w-full items-end gap-sm [filter:var(--dropshadow-low-filter)] transition-[filter] duration-(--motion-duration-fast) ease-(--motion-ease-out) hover:[filter:none] motion-reduce:transition-none"
      >
        {/* Mobile : taille sub-heading (police du H4 gardée) pour « Découvre comment je travaille » sur une ligne
            (demande de l'utilisateur) ; H4 dès la tablette. */}
        <span className="type-h4 flex min-w-0 flex-col justify-center gap-xxs [font-size:var(--typography-size-sub-heading)] [line-height:var(--typography-line-height-sub-heading)] tablet:[font-size:var(--typography-size-h4)] tablet:[line-height:var(--typography-line-height-h4)]">
          <span className="text-text-neutral-white">{commun.message_curieux}</span>
          <span className="text-text-brand-brand">{commun.message_decouvre}</span>
        </span>
        <Icon name="ArrowBendRightDown" size="var(--icon-md)" className="text-shape-brand-brand" />
      </Link>
    </div>
  );
}
