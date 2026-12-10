"use client";

import Link from "next/link";
import type { ButtonHTMLAttributes, CSSProperties } from "react";
import { useCursorLabel, type CursorLabelPlacement } from "../CursorLabel";
import { Icon, type IconName } from "../Icon";
import {
  buttonTones,
  colorTransition,
  disabledButtonTones,
  type ButtonColor,
  type ButtonDisabledColor,
  type ButtonVariant,
} from "../button-tones";

/*
 * Bouton icône — composant Figma « iconButton (new) » (fichier portfolio, node 5061:26772).
 * Avec href : rendu en lien (next/link), même apparence.
 * Curseur texte (décision de l'utilisateur, tous les boutons icône) : au survol à la souris, le curseur
 * est remplacé par cursorLabel (texte dédié, défini avec l'utilisateur pour chaque bouton). Rien si désactivé.
 */

export type IconButtonVariant = ButtonVariant;
export type IconButtonColor = ButtonColor;

type BaseProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color" | "disabled" | "children"> & {
  /** Icône interchangeable (propriété Figma « iconSelect »). */
  icon: IconName;
  /** Texte accessible : le bouton n'a pas de texte visible. */
  label: string;
  /** Texte qui remplace le curseur au survol (à définir avec l'utilisateur pour chaque bouton) ;
   *  null seulement pour un bouton qui n'apparaît qu'au toucher (jamais de curseur). */
  cursorLabel: string | null;
  /** Placement du texte du curseur (défaut : depuis la pointe) ; « above » : posé au-dessus du bouton (bouton Play du
   *  showreel, demande de l'utilisateur). */
  cursorPlacement?: CursorLabelPlacement;
  /** Propriété Figma « style ». */
  variant?: IconButtonVariant;
  /** Couleur de l'icône seule, sans changer le fond ni le contour (retour visuel : touche Contrôle dans l'éditeur de
   *  dessin, icône en couleur active, demande de l'utilisateur). */
  iconColor?: IconButtonColor;
  /** Couleur libre de l'icône (valeur CSS, ex. « var(--shape-brand-bright) » ou « #de70a7 »), à tous les états : outil
   *  Couleur de l'éditeur de dessin, icône à la couleur choisie (demande de l'utilisateur). Prioritaire sur iconColor. */
  iconTint?: string;
  /** Ombre dropshadow/mid sous l'icône (bouton sans fond posé sur un dessin coloré : zoom de l'éditeur, demande de
   *  l'utilisateur). Posée sur un conteneur de l'icône : le masque de l'icône la couperait. */
  iconShadow?: boolean;
  /** Destination : rend un lien (next/link) au lieu d'un bouton. */
  href?: string;
  /** Icône tournée de --motion-icon-turn (ex. Plus qui devient X), en --motion-duration-fast, --motion-ease-out
   *  (décision de l'utilisateur) ; mouvement réduit : sans animation. */
  turned?: boolean;
};

export type IconButtonProps = BaseProps &
  (
    | { disabled?: false; color?: IconButtonColor }
    | {
        /** Désactivé : color="black" sur fond clair, color="white" sur fond sombre. */
        disabled: true;
        color: ButtonDisabledColor;
      }
  );

/*
 * Contour animé (secondary) : 4 traits de 2px tracés l'un après l'autre
 * (bas → droite → haut → gauche), 400 ms au total (2 × --motion-duration-base), linéaire.
 * --border-trace va de 0 à 4 ; chaque trait affiche sa part (0 à 1), ce qui permet
 * de repartir en arrière à la même vitesse depuis n'importe quel point.
 * Chaque trait inclut son coin de départ et s'arrête 2px avant le coin suivant :
 * les coins ne sont jamais couverts deux fois, aucun bout de trait ne dépasse du contour.
 */
const traceSides = [
  "bottom-0 left-0 h-0.5 w-[calc(100%-0.125rem)] origin-left [scale:clamp(0,var(--border-trace),1)_1]",
  "right-0 bottom-0 h-[calc(100%-0.125rem)] w-0.5 origin-bottom [scale:1_clamp(0,calc(var(--border-trace)_-_1),1)]",
  "top-0 right-0 h-0.5 w-[calc(100%-0.125rem)] origin-right [scale:clamp(0,calc(var(--border-trace)_-_2),1)_1]",
  "top-0 left-0 h-[calc(100%-0.125rem)] w-0.5 origin-top [scale:1_clamp(0,calc(var(--border-trace)_-_3),1)]",
];

export function IconButton({
  icon,
  label,
  cursorLabel,
  cursorPlacement,
  variant = "primary",
  color = "brand",
  disabled = false,
  className = "",
  type = "button",
  href,
  turned,
  iconColor,
  iconTint,
  iconShadow = false,
  ...rest
}: IconButtonProps) {
  const baseTone = disabled
    ? disabledButtonTones[variant][color as ButtonDisabledColor]
    : buttonTones[variant][color];
  const tone =
    iconTint && !disabled
      ? { ...baseTone, icon: "text-(--icon-tint)" }
      : iconColor && !disabled
        ? { ...baseTone, icon: buttonTones[variant][iconColor].icon }
        : baseTone;
  const cursor = useCursorLabel(disabled ? undefined : (cursorLabel ?? undefined), cursorPlacement);

  const rootClassName = [
    "group relative flex size-(--button-size-sm) shrink-0 items-center justify-center",
    disabled ? "cursor-not-allowed" : "cursor-pointer",
    cursor.className,
    colorTransition,
    tone.root,
    className,
  ].join(" ");

  const content = (
    <>
      {turned === undefined ? (
        iconShadow ? (
          <span className="flex [filter:var(--dropshadow-mid-filter)]">
            <Icon name={icon} size="var(--icon-md)" className={`${colorTransition} ${tone.icon}`} />
          </span>
        ) : (
          <Icon name={icon} size="var(--icon-md)" className={`${colorTransition} ${tone.icon}`} />
        )
      ) : (
        <span
          className={`flex transition-transform duration-(--motion-duration-fast) ease-(--motion-ease-out) motion-reduce:transition-none ${
            turned ? "rotate-(--motion-icon-turn)" : ""
          }`}
        >
          <Icon name={icon} size="var(--icon-md)" className={`${colorTransition} ${tone.icon}`} />
        </span>
      )}

      {/* Contour 1px intérieur (secondary), même cadre que le tracé animé pour qu'il le recouvre exactement. */}
      {tone.border && <span aria-hidden className={`pointer-events-none absolute inset-0 border ${tone.border}`} />}

      {tone.bar && (
        <span
          aria-hidden
          className={[
            "pointer-events-none absolute inset-0",
            "transition-[--border-trace] duration-[calc(var(--motion-duration-base)*2)] ease-(--motion-ease-linear)",
            "group-hover:[--border-trace:4] group-active:[--border-trace:4]",
          ].join(" ")}
        >
          {traceSides.map((side) => (
            <span key={side} className={`absolute ${side} ${tone.bar}`} />
          ))}
        </span>
      )}

      {cursor.node}
    </>
  );

  if (href !== undefined && !disabled) {
    return (
      <Link href={href} aria-label={label} className={rootClassName} {...cursor.handlers}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      aria-label={label}
      className={rootClassName}
      {...rest}
      style={iconTint ? ({ ...rest.style, "--icon-tint": iconTint } as CSSProperties) : rest.style}
      {...cursor.handlers}
    >
      {content}
    </button>
  );
}
