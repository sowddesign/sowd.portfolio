"use client";

import { commun } from "@/content/texts";
import { useEffect, useId, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { IconButton } from "../IconButton";
import { LogoButton } from "../LogoButton";
import { MeContacterContent } from "../MeContacterContent";
import { NavigationContent } from "../NavigationContent";
import { TextualButton } from "../TextualButton";
import { pageHrefs, useActivePage, type PageKey } from "../navigation";

/*
 * En-tête de page — composant Figma « pageHeader » (fichier portfolio, section 5030:42743).
 * La variante Figma « device » passe par les breakpoints ; « state » (default / opened) est l'état du menu ;
 * « activePage » est déduite de l'URL (ou forcée par la prop dans le UI kit).
 * Fixé en haut de l'écran sur tous les appareils. Sa hauteur est publiée dans --page-header-height (sur la racine)
 * pour les éléments collés juste dessous (étapes de methodeContainer en mobile).
 *
 * Menu (mobile seulement ; tablette et desktop affichent les pages) : panneau plein écran sous l'en-tête, espace automatique entre les deux blocs.
 * Ouverture : rideau du haut vers le bas (--motion-duration-base), puis les lignes de texte apparaissent
 * une à une à partir de la moitié du rideau (animate-menu-line, décalage --motion-menu-stagger).
 * Fermeture : le rideau remonte sur la même durée et masque le texte.
 * Intro du site (SiteIntro) : les boutons (data-intro-hide) restent masqués et apparaissent peu après l'arrivée du logo.
 */

export type PageHeaderProps = {
  /** Force la page active (UI kit) ; par défaut, déduite de l'URL. */
  activePage?: PageKey;
  /** Mobile : bouton à la place de « contact » (éditeur de dessin de la 404 : « Terminer »). */
  mobileAction?: ReactNode;
  /** Mobile : boutons après le menu (éditeur de dessin de la 404 : annuler, refaire). */
  mobileStart?: ReactNode;
  /** Fond noir, boutons et trait blancs (éditeur de dessin de la 404 sur mobile, comme son en-tête desktop). */
  dark?: boolean;
  className?: string;
};

/** Identifiant de l'emplacement sous l'en-tête (barre propre à une page, ex. fil d'Ariane des pages projet). */
export const PAGE_HEADER_SLOT_ID = "page-header-slot";

/** Lignes de texte animées une à une, dans l'ordre du document. */
const menuLines = "p, a, button";

export function PageHeader({ activePage, mobileAction, mobileStart, dark = false, className = "" }: PageHeaderProps) {
  const active = useActivePage(activePage);
  const colorFor = (page: PageKey) => (active === page ? "active" : "black");
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const menuRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Hauteur de l'en-tête (barre et trait, le menu est en dehors du flux) pour les éléments collés dessous.
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const root = document.documentElement;
    // Hauteur exacte arrondie vers le bas : offsetHeight arrondit au plus proche et peut dépasser la hauteur réelle
    // d'une fraction de pixel, ce qui laissait un jour entre l'en-tête et les éléments collés dessous.
    // L'emplacement sous l'en-tête (hors du flux) s'ajoute à la hauteur : les éléments collés descendent avec sa barre.
    const slot = document.getElementById(PAGE_HEADER_SLOT_ID);
    // --page-header-base : l'en-tête seul ; --page-header-height : avec la barre de l'emplacement.
    const publish = () => {
      const base = header.getBoundingClientRect().height;
      root.style.setProperty("--page-header-base", `${Math.floor(base)}px`);
      root.style.setProperty("--page-header-height", `${Math.floor(base + (slot?.getBoundingClientRect().height ?? 0))}px`);
    };
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(header);
    if (slot) observer.observe(slot);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--page-header-height");
      root.style.removeProperty("--page-header-base");
    };
  }, []);

  // Rang de chaque ligne (--line-index), utilisé pour décaler son apparition.
  useEffect(() => {
    menuRef.current
      ?.querySelectorAll<HTMLElement>(menuLines)
      .forEach((line, index) => {
        line.style.setProperty("--line-index", String(index));
      });
  }, []);

  // Menu ouvert : la page ne défile plus (le menu lui-même reste défilable s'il dépasse l'écran).
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  // Boutons ajoutés (mobileStart, mobileAction) : masqués en fondu pendant que le menu est ouvert, remis ensuite
  // (demande de l'utilisateur), sur la durée du rideau.
  const slot = [
    "transition-opacity duration-(--motion-duration-base) ease-(--motion-ease-out) motion-reduce:transition-none",
    open ? "pointer-events-none opacity-0" : "opacity-100",
  ].join(" ");

  // Un lien du menu referme le menu (y compris les ancres de la page courante).
  const closeOnLink = (event: MouseEvent<HTMLDivElement>) => {
    if ((event.target as Element).closest("a")) setOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-10 flex w-full flex-col ${dark ? "bg-background-neutral-black" : "bg-background-neutral-white"} ${className}`}
    >
      <div className="grid-layout h-(--button-size-sm) tablet:h-auto">
        {/* Mobile : bouton menu (List / X) et contact. */}
        <div data-intro-hide className="col-span-1 flex items-center tablet:hidden">
          <IconButton
            variant="tertiary"
            color={dark ? "white" : "black"}
            icon={open ? "X" : "List"}
            label={open ? commun.menu_fermer : commun.menu_ouvrir}
            cursorLabel={open ? commun.curseur_menu_fermer : commun.curseur_menu_ouvrir}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          />
        </div>
        {/* Colonne 2 (éditeur de la 404 : annuler, refaire) ; deux boutons débordent un peu dans la gouttière. */}
        {mobileStart && (
          <div data-intro-hide inert={open} className={`col-start-2 flex items-center tablet:hidden ${slot}`}>
            {mobileStart}
          </div>
        )}
        {/* Bouton à la place de « contact » : une colonne, la dernière (éditeur de dessin de la 404). */}
        <div
          data-intro-hide
          inert={open && !!mobileAction}
          className={`${mobileAction ? `col-start-4 ${slot}` : "col-span-2 col-start-3"} tablet:hidden`}
        >
          {mobileAction ?? (
            <TextualButton
              variant="tertiary"
              color={colorFor("contact")}
              icon="ArrowRight"
              iconPosition="right"
              href={pageHrefs.contact}
            >
              {commun.entete_contact}
            </TextualButton>
          )}
        </div>

        {/* Tablette et desktop : logo, pages et contact, un bouton par colonne (choix de l'utilisateur : plus de menu
            dès la tablette). Tablette (8 colonnes) : pages en colonnes 4, 5, 6 et contact en 8, comme le desktop
            (12 colonnes : 8, 9, 10 et 12). La flèche de contact disparaît quand elle ne tient plus sur la ligne.
            Libellés toujours sur une ligne, quitte à déborder un peu de leur colonne (demande de l'utilisateur). */}
        <div className="col-span-2 hidden tablet:block">
          <LogoButton />
        </div>
        <div data-intro-hide className="hidden whitespace-nowrap tablet:col-start-4 tablet:block desktop:col-start-8">
          <TextualButton
            variant="secondary"
            showDivider={false}
            color={colorFor("home")}
            href={pageHrefs.home}
          >
            {commun.entete_accueil}
          </TextualButton>
        </div>
        <div data-intro-hide className="hidden whitespace-nowrap tablet:col-start-5 tablet:block desktop:col-start-9">
          <TextualButton
            variant="secondary"
            showDivider={false}
            color={colorFor("projects")}
            href={pageHrefs.projects}
          >
            {commun.entete_projets}
          </TextualButton>
        </div>
        <div data-intro-hide className="hidden whitespace-nowrap tablet:col-start-6 tablet:block desktop:col-start-10">
          <TextualButton
            variant="secondary"
            showDivider={false}
            color={colorFor("about")}
            href={pageHrefs.about}
          >
            {commun.entete_a_propos}
          </TextualButton>
        </div>
        <div data-intro-hide className="hidden tablet:col-start-8 tablet:block desktop:col-start-12">
          <TextualButton
            variant="secondary"
            showDivider={false}
            color={colorFor("contact")}
            icon="ArrowRight"
            iconPosition="right"
            iconOptional
            href={pageHrefs.contact}
          >
            {commun.entete_contact}
          </TextualButton>
        </div>
      </div>

      {/* dividerBar sous l'en-tête. */}
      <span
        aria-hidden
        className={`w-full shrink-0 border-t ${dark ? "border-shape-neutral-white" : "border-shape-neutral-black"}`}
      />

      {/* Emplacement sous le trait, vide : une page y réserve la hauteur d'une barre collée sous l'en-tête (fil d'Ariane
          des pages projet, ProjectBreadcrumb). Hors du flux (la page ne bouge pas), mais compté dans la hauteur publiée :
          les éléments collés sous l'en-tête descendent d'autant. */}
      <div id={PAGE_HEADER_SLOT_ID} aria-hidden className="pointer-events-none absolute inset-x-none top-full" />

      {/* Menu ouvert (mobile) : toute la hauteur restante de l'écran sous l'en-tête. */}
      <div
        id={menuId}
        ref={menuRef}
        onClick={closeOnLink}
        className={[
          "absolute top-full left-0 flex h-[calc(100dvh-100%)] w-full flex-col overflow-y-auto bg-background-neutral-white pb-md tablet:hidden",
          "transition-[clip-path,visibility] duration-(--motion-duration-base) ease-(--motion-ease-out)",
          open
            ? "visible [clip-path:inset(0)]"
            : "invisible [clip-path:inset(0_0_100%_0)]",
        ].join(" ")}
      >
        <div
          className={[
            "flex flex-1 flex-col justify-between px-(--grid-spacing) tablet:gap-lg",
            open
              ? "[&_:is(p,a,button)]:animate-menu-line [&_:is(p,a,button)]:[animation-delay:calc(var(--motion-duration-base)/2+var(--line-index,0)*var(--motion-menu-stagger))]"
              : "",
          ].join(" ")}
        >
          <NavigationContent activePage={activePage} showTitle={false} />
          <MeContacterContent />
        </div>
      </div>
    </header>
  );
}
