"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { HyperLink } from "@/components/ui/HyperLink";
import { PAGE_HEADER_SLOT_ID } from "@/components/ui/PageHeader/PageHeader";
import { pageHrefs } from "@/components/ui/pages";
import { projectQuery, useMediaQuery } from "@/components/ui/use-media-query";
import { commun } from "@/content/texts";

/*
 * En-tête du projet qui se tasse en fil d'Ariane — Figma « pageHead » de body/projetDescription (fichier content,
 * node 6511:9818) pour la barre finale : « Projets/ » captionSwiss/regular (lien HyperLink), nom du projet
 * captionSwiss/accentuation (choix de l'utilisateur), text/neutral/white sur background/neutral/black, marges
 * spacing/md (spacing/lg dès la tablette) × spacing/sm, trait shape/neutral/white dessous.
 *
 * Desktop (demandes de l'utilisateur, absent de Figma) : deux états, ouvert et fermé, sans entre-deux lié au
 * défilement. Dès que la page défile vers le bas, l'en-tête passe d'un coup à l'état fermé ; en remontant, il se rouvre
 * un peu avant le haut (à moins de la hauteur qu'il regagne).
 * Le passage est une animation (--motion-duration-base, --motion-ease-out) : l'en-tête, collé sous l'en-tête du site,
 * prend la hauteur de la barre et la page remonte avec lui ; « Projets/ » monte à sa place dans la barre ; le titre
 * rapetisse et se pose après lui, puis laisse la place au nom en captionSwiss/accentuation (fondu croisé,
 * --motion-duration-fast) ; photo et trait vertical s'effacent. Fermé : la hauteur de la barre s'ajoute à
 * --page-header-height (emplacement de PageHeader), pour que les en-têtes de phase se collent dessous.
 * L'état est posé directement sur le DOM dans l'écouteur de défilement (data-closed), sans rendu React : l'animation
 * démarre à l'image même où la page commence à défiler.
 *
 * Mobile et format restreint (jusqu'à project-desktop, demande de l'utilisateur) : la hauteur de l'en-tête ne change
 * pas (le contenu du dessous n'est ni coupé ni décalé, aucun vide) : il défile avec la page et se colle quand seule sa
 * hauteur de barre reste visible. À cet instant, il passe d'un coup à l'état fermé, sans entre-deux, avec les mêmes
 * animations qu'en desktop (« Projets/ » et titre jusqu'à la barre, en bas de l'en-tête ; fondus) ; il se rouvre dès
 * qu'il se décolle.
 */

type Geometry = {
  /** Hauteurs de l'en-tête ouvert et de la barre. */
  open: number;
  bar: number;
  /** Décalage de « Projets/ » jusqu'à sa place dans la barre. */
  details: { x: number; y: number };
  /** Décalage et échelle du titre jusqu'au nom de la barre (origine en haut à gauche). */
  title: { x: number; y: number; scale: number };
};

export function ProjectBreadcrumb({ title, children }: { title: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const wide = useMediaQuery(projectQuery);

  useLayoutEffect(() => {
    const rootEl = root.current;
    const el = content.current;
    const barEl = bar.current;
    if (!rootEl || !el || !barEl) return;
    const details = el.querySelector<HTMLElement>("[data-breadcrumb-details]");
    const heading = el.querySelector<HTMLElement>("h1");
    const barDetails = barEl.querySelector<HTMLElement>("[data-bar-details]");
    const barTitle = barEl.querySelector<HTMLElement>("[data-bar-title]");
    if (!details || !heading || !barDetails || !barTitle) return;
    const slot = document.getElementById(PAGE_HEADER_SLOT_ID);
    const html = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let geometry: Geometry | null = null;
    let closed = false;
    const fade = "opacity var(--motion-duration-fast) var(--motion-ease-out)";

    // Desktop : pose l'état sur le DOM (hauteur, déplacements, fondu du titre, hauteur réservée sous l'en-tête).
    const applyWide = (animate: boolean) => {
      if (!geometry) return;
      const g = geometry;
      const motion = "var(--motion-duration-base) var(--motion-ease-out)";
      // Fondu du titre : en fin de fermeture, dès le début de l'ouverture.
      const swapDelay = closed ? "calc(var(--motion-duration-base) - var(--motion-duration-fast))" : "0s";
      const on = animate && !reduce.matches;
      rootEl.style.transition = on ? `height ${motion}` : "none";
      details.style.transition = on ? `transform ${motion}` : "none";
      heading.style.transition = on ? `transform ${motion}, ${fade} ${swapDelay}` : "none";
      rootEl.toggleAttribute("data-closed", closed);
      rootEl.style.height = `${closed ? g.bar : g.open}px`;
      details.style.transform = closed ? `translate(${g.details.x}px, ${g.details.y}px)` : "";
      heading.style.transform = closed ? `translate(${g.title.x}px, ${g.title.y}px) scale(${g.title.scale})` : "";
      heading.style.opacity = closed ? "0" : "";
      if (slot) slot.style.height = closed ? `${g.bar}px` : "";
    };

    // Mobile : la hauteur ne change pas ; l'en-tête défile avec la page et passe d'un coup à l'état fermé quand il se
    // colle (seule sa hauteur de barre reste visible), mêmes animations qu'en desktop.
    const applyNarrow = (animate: boolean) => {
      if (!geometry) return;
      const g = geometry;
      const base = parseFloat(getComputedStyle(html).getPropertyValue("--page-header-base")) || 0;
      const next = rootEl.getBoundingClientRect().top <= base - (g.open - g.bar) + 0.5;
      if (next === closed && animate) return;
      closed = next;
      const motion = "var(--motion-duration-base) var(--motion-ease-out)";
      const swapDelay = closed ? "calc(var(--motion-duration-base) - var(--motion-duration-fast))" : "0s";
      const on = animate && !reduce.matches;
      details.style.transition = on ? `transform ${motion}` : "none";
      heading.style.transition = on ? `transform ${motion}, ${fade} ${swapDelay}` : "none";
      rootEl.toggleAttribute("data-closed", closed);
      details.style.transform = closed ? `translate(${g.details.x}px, ${g.details.y}px)` : "";
      heading.style.transform = closed ? `translate(${g.title.x}px, ${g.title.y}px) scale(${g.title.scale})` : "";
      heading.style.opacity = closed ? "0" : "";
      if (slot) slot.style.height = closed ? `${g.bar}px` : "";
    };

    // Mesure en position d'origine (sans transformation) : hauteurs et écarts jusqu'à la barre.
    const measure = () => {
      // Mobile : la barre visible est en bas de l'en-tête collé, son repère aussi.
      barEl.style.top = wide ? "" : "auto";
      barEl.style.bottom = wide ? "" : "0px";
      details.style.transition = heading.style.transition = "none";
      details.style.transform = heading.style.transform = "";
      const d = details.getBoundingClientRect();
      const h = heading.getBoundingClientRect();
      const bd = barDetails.getBoundingClientRect();
      const bt = barTitle.getBoundingClientRect();
      geometry = {
        open: el.offsetHeight,
        bar: barEl.offsetHeight,
        details: { x: bd.left - d.left, y: bd.top - d.top },
        title: { x: bt.left - h.left, y: bt.top - h.top, scale: bt.height / h.height },
      };
      if (wide) {
        applyWide(false);
      } else {
        // Collé quand seule la hauteur de la barre dépasse sous l'en-tête du site.
        rootEl.style.top = `calc(var(--page-header-base) - ${geometry.open - geometry.bar}px)`;
        applyNarrow(false);
      }
    };

    // Desktop : fermé dès que la page défile vers le bas. En remontant, il se rouvre un peu avant le haut : dès que la
    // page est à moins de la hauteur qu'il regagne (ouvert − barre), sans attendre la fin lente du défilement (demande
    // de l'utilisateur, l'attente paraissait être un bug).
    let lastY = window.scrollY;
    const onScroll = () => {
      if (!wide) return applyNarrow(true);
      const y = window.scrollY;
      const direction = Math.sign(y - lastY);
      lastY = y;
      const reopenAt = geometry ? geometry.open - geometry.bar : 0;
      const next = direction > 0 ? y > 0 : direction < 0 ? y > reopenAt : closed;
      if (next === closed) return;
      closed = next;
      applyWide(true);
    };

    // Ancrage du défilement coupé : sinon, quand l'en-tête raccourcit, le navigateur remonte la page pour garder le
    // contenu en place, revient en haut et rouvre l'en-tête.
    if (wide) html.style.overflowAnchor = "none";
    closed = wide && window.scrollY > 0;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      html.style.overflowAnchor = "";
      if (slot) slot.style.height = "";
      // Changement de format : en-tête remis à plat avant la mise en place de l'autre comportement.
      rootEl.removeAttribute("data-closed");
      rootEl.style.height = rootEl.style.top = rootEl.style.transition = "";
      barEl.style.top = barEl.style.bottom = "";
      details.style.transform = details.style.transition = "";
      heading.style.transform = heading.style.transition = heading.style.opacity = "";
    };
  }, [wide]);

  return (
    <>
    {/* Fond noir fixe jusqu'à --page-header-height, sous l'en-tête et la barre : aucun contenu ne peut apparaître
        entre la barre et les éléments collés dessous, même si la barre mesurée diffère d'une fraction ou de quelques
        pixels (zoom, arrondis ; demande de l'utilisateur). Les éléments collés (z-1) passent dessous. */}
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-none top-none z-2 h-(--page-header-height) bg-background-neutral-black"
    />
    <div
      ref={root}
      className={[
        "sticky top-(--page-header-base) z-2 w-full overflow-hidden bg-background-neutral-black",
        // Photo et trait vertical : fondu ; photo inactive une fois fermé.
        "[&_[data-intro-defer]]:transition-opacity [&_[data-intro-defer]]:duration-(--motion-duration-base) [&_[data-intro-defer]]:ease-(--motion-ease-out)",
        "[&_[data-head-divider]]:transition-opacity [&_[data-head-divider]]:duration-(--motion-duration-base) [&_[data-head-divider]]:ease-(--motion-ease-out)",
        "motion-reduce:[&_[data-intro-defer]]:transition-none motion-reduce:[&_[data-head-divider]]:transition-none",
        "[&[data-closed]_[data-intro-defer]]:pointer-events-none [&[data-closed]_[data-intro-defer]]:opacity-0 [&[data-closed]_[data-head-divider]]:opacity-0",
      ].join(" ")}
    >
      {/* En-tête du projet : « Projets/ » et le titre se placent dans la barre. */}
      <div ref={content} className="[&_[data-breadcrumb-details]]:relative [&_[data-breadcrumb-details]]:z-1 [&_h1]:origin-top-left">
        {children}
      </div>

      {/* Barre finale : repère de position (en haut ; en mobile, en bas de l'en-tête, où est la barre une fois collé) ;
          seul le nom du projet y apparaît (fondu croisé avec le titre). */}
      <nav
        ref={bar}
        aria-hidden
        className="pointer-events-none absolute inset-x-none top-none flex flex-col text-text-neutral-white"
      >
        <p className="type-swiss-regular px-md py-sm whitespace-nowrap tablet:px-lg">
          <span data-bar-details className="invisible inline-block">
            <HyperLink href={pageHrefs.projects} background="dark" className="type-swiss-regular!">
              {commun.projet_fil_ariane_lien}
            </HyperLink>
            /
          </span>
          <span
            data-bar-title
            className="type-swiss-accentuation inline-block opacity-0 transition-opacity duration-(--motion-duration-fast) ease-(--motion-ease-out) [[data-closed]_&]:opacity-100 [[data-closed]_&]:delay-[calc(var(--motion-duration-base)-var(--motion-duration-fast))] motion-reduce:transition-none"
          >
            {title}
          </span>
        </p>
        <span aria-hidden className="w-full shrink-0 border-t border-transparent" />
      </nav>

      {/* Trait du bas, au bord de la partie visible. */}
      <span aria-hidden className="absolute inset-x-none bottom-none border-t border-shape-neutral-white" />
    </div>
    </>
  );
}
