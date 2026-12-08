"use client";

import { Fragment, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { commun } from "@/content/texts";
import type { MdLine } from "@/lib/markdown";
import type { MethodeBlock, MethodeDefinitionGroup, MethodeElement, MethodePageContent } from "@/lib/methode";
import { HeaderImage } from "../HeaderImage";
import { IconButton } from "../IconButton";
import { RichLines } from "../RichText";
import { TextualButton } from "../TextualButton";
import { ImageLightboxGroup } from "../ImageLightbox";
import { ProjectLink } from "../ProjetHubContainer/ProjectLink";
import { MethodePartView, methodeDivider as divider, methodeSpacing } from "./MethodeBody";
import { MethodeProjectIntro } from "./MethodeProjectIntro";
import { isPartRead, savePartRead } from "./reading-store";
import { FloatingScrollBar } from "../FloatingScrollBar";

/*
 * Méthode, modèle de page — frame Figma « methode 01 » (fichier content, node 6291:11332), desktop et mobile.
 * Textes et images : content/methode/sections/<page>.md et content/methode/projets/<projet>.md.
 * Variantes Figma → props : device → device ; la page choisie → le fichier lu (content).
 *
 * Desktop : remplit son parent (conteneur à la hauteur de l'écran sous l'en-tête en usage) et son contenu défile à l'intérieur,
 * avec la barre de défilement discrète (8 de large, choix de l'utilisateur).
 *   Traits du haut et du bas ; image d'en-tête (hauteur --header-image-height-desktop : bas aligné sur celui
 *   de la 3e tuile de la liste, demande de l'utilisateur ; mobile : --header-image-height) et trait ;
 *   « En quelques mots » (headings/H4, puis groupes de paragraphes body/regular, demande de l'utilisateur
 *   au lieu de captionText, 71 caractères par ligne au plus (--methode-text-max-width) : groupes à spacing/lg,
 *   paragraphes à spacing/sm) ; trait ; « Utilisation dans un projet » (headings/H4, introduction au projet,
 *   parties séparées par un trait) ; trait ; boutons secondary black (projet) et primary brand (étape suivante).
 *   Écarts spacing/xxl entre blocs, titre → contenu spacing/lg (essai, demande de l'utilisateur), marges spacing/lg ; sous les boutons spacing/xxl (sans l'écart de textContainer, demande de l'utilisateur).
 * Mobile : la page défile normalement ; « En quelques mots » et « Utilisation dans un projet » en accordéon
 *   (ouvertes à l'arrivée et refermables chacune ; une partie déjà lue arrive fermée, comme l'introduction au projet,
 *   demande de l'utilisateur), titres headings/H4, iconButton tertiary black
 *   CaretDown pour ouvrir / CaretUp pour fermer, sans texte au curseur (pas de curseur en tactile) ; une partie lue
 *   jusqu'en bas et fermée affiche Check à la place du CaretDown (comme les tuiles des pages), gardé le temps
 *   de la visite pour cette page (demandes de l'utilisateur).
 *   Écarts spacing/xl (en-tête → contenu, contenu → trait, trait → partie suivante), marges spacing/md ;
 *   groupes de « En quelques mots » à spacing/md, paragraphes à spacing/xs. Sous l'accordéon : boutons du projet
 *   et de l'étape suivante l'un sous l'autre, étape suivante (primary) au-dessus (écart spacing/md, demande de l'utilisateur).
 *
 * Agrandissement (desktop et mobile, demande de l'utilisateur) : un clic sur une image l'affiche en grand
 * par-dessus la page (ImageLightbox, carrousel des images de la page), « Agrandir » au curseur.
 *
 * Progression de lecture (onProgressChange, de 0 à 1, pour la ProgressBar de navSideTiles) :
 *   desktop : défilement du contenu ;
 *   mobile : chaque partie compte selon la longueur de son texte (demande de l'utilisateur),
 *   lue en défilant la page pendant qu'elle est ouverte ; une partie déjà lue compte entière ;
 *   la progression atteinte dans une partie est gardée quand elle se referme.
 */

export type MethodePageProps = {
  content: MethodePageContent;
  /** Propriété Figma « device ». */
  device?: "desktop" | "mobile";
  onProgressChange?: (progress: number) => void;
  /** Bouton « Voir la prochaine étape ». */
  onNext?: () => void;
  className?: string;
};

/**
 * « En quelques mots » : groupes de paragraphes, ou liste numérotée (frame Figma « methode03 », node 6297:14105) :
 * titre body/accentuation, éléments numérotés (numéro body/accentuation, texte body/regular, écart spacing/sm) ;
 * desktop : deux colonnes, écarts spacing/lg (titre → liste, rangées, gouttière) ; mobile : une colonne, écarts spacing/md.
 */
function Definition({ groups, mobile }: { groups: MethodeDefinitionGroup[]; mobile: boolean }) {
  const spacing = methodeSpacing(mobile);
  return (
    <div className={`flex flex-col ${spacing.sub}`}>
      {groups.map((group, i) =>
        group.kind === "text" ? (
          <div key={i} className={`flex flex-col ${spacing.line}`}>
            {group.lines.map((line, j) => (
              <p key={j} className="type-body-regular max-w-(--methode-text-max-width) text-pretty">
                <RichLines lines={[line]} size="body" linkCursorLabel={commun.curseur_voir_projet} newTab />
              </p>
            ))}
          </div>
        ) : (
          <div key={i} className={`flex flex-col ${spacing.sub}`}>
            {group.title && (
              <p className="type-body-accentuation text-pretty">
                <RichLines lines={[group.title]} size="body" newTab />
              </p>
            )}
            <ol className={mobile ? `flex flex-col ${spacing.sub}` : "grid grid-cols-2 gap-lg"}>
              {group.items.map(({ number, line }) => (
                <li key={number} className="flex items-start gap-sm">
                  <span className="type-body-accentuation w-(--p-number-20) shrink-0">{number}</span>
                  <p className="type-body-regular max-w-(--methode-text-max-width) min-w-0 flex-1 text-pretty">
                    <RichLines lines={[line]} size="body" linkCursorLabel={commun.curseur_voir_projet} newTab />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        ),
      )}
    </div>
  );
}

/** Nombre de caractères d'un texte, pour répartir la progression mobile entre les deux parties. */
const lengthOf = (lines: MdLine[]) => lines.reduce((sum, line) => sum + line.reduce((n, part) => n + part.text.length, 0), 0);

const definitionLength = (group: MethodeDefinitionGroup) =>
  group.kind === "text"
    ? lengthOf(group.lines)
    : lengthOf([...(group.title ? [group.title] : []), ...group.items.map((item) => item.line)]);

function elementLength(item: MethodeElement): number {
  switch (item.kind) {
    case "subtitle":
      return lengthOf([item.line]);
    case "text":
    case "paragraphs":
    case "caption":
      return lengthOf(item.lines);
    case "numbered":
      return item.items.reduce((sum, { paragraphs }) => sum + lengthOf(paragraphs), 0);
    case "bullets":
      return lengthOf(item.items);
    case "figure":
      return item.value.length + lengthOf([item.label]);
    case "titled":
      return lengthOf([item.title, ...item.lines]);
    case "audio":
      return item.caption.length;
    case "image":
    case "embed":
      return 0;
  }
}

const blocksLength = (blocks: MethodeBlock[]) =>
  blocks.reduce(
    (sum, rows) => sum + rows.reduce((n, row) => n + row.columns.flat().reduce((m, item) => m + elementLength(item), 0), 0),
    0,
  );

/** Part de « En quelques mots » dans la page (le reste revient à « Utilisation dans un projet »). */
function definitionShare(content: MethodePageContent) {
  const definition = content.definition.reduce((sum, group) => sum + definitionLength(group), 0);
  const projet =
    (content.intro ? content.intro.title.length + blocksLength(content.intro.blocks) : 0) +
    content.parts.reduce(
      (sum, part) =>
        sum +
        (part.title ? lengthOf([part.title]) : 0) +
        part.subparts.reduce((n, sub) => n + (sub.title ? lengthOf([sub.title]) : 0) + blocksLength(sub.blocks), 0),
      0,
    );
  return definition + projet > 0 ? definition / (definition + projet) : 0.5;
}

/**
 * Lecture d'un élément dans la page : part de sa hauteur apparue à l'écran par le bas
 * (0 quand son haut entre par le bas de l'écran, 1 quand son bas apparaît).
 */
function readOf(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  return rect.height > 0 ? progressOf(window.innerHeight - rect.top, rect.height) : 0;
}

/**
 * Avancée (0 à 1) sur une distance. À moins de deux pixels de la fin, c'est terminé : avec un zoom navigateur
 * (pixels d'écran fractionnaires) et les traits arrondis au pixel d'écran (--divider-width), le défilement s'arrête
 * avant le bout de la distance calculée (scrollHeight et clientHeight sont arrondis chacun à l'entier).
 */
function progressOf(position: number, distance: number) {
  return position >= distance - 2 ? 1 : Math.min(1, Math.max(0, position / distance));
}

type Part = "definition" | "projet";

/* Parties lues jusqu'en bas (mobile) : gardées entre les visites (reading-store, localStorage), par page. */
function storedParts(slug: string) {
  return (["definition", "projet"] as const).filter((part) => isPartRead(slug, part)).join(" ");
}

const noSubscription = () => () => {};

function AccordionPart({
  title,
  open,
  read,
  onToggle,
  children,
  contentRef,
}: {
  title: string;
  open: boolean;
  /** Lue jusqu'en bas : fermée, Check à la place du CaretDown. */
  read: boolean;
  onToggle: () => void;
  children: ReactNode;
  contentRef: (el: HTMLDivElement | null) => void;
}) {
  return (
    <div className="flex flex-col gap-xl px-md">
      <div className="flex cursor-pointer items-center justify-between" onClick={onToggle}>
        <h3 className="type-h4 min-w-0 flex-1 text-pretty">{title}</h3>
        {/* Fermée et lue : Check à la place du CaretDown, comme les tuiles des pages (demande de l'utilisateur). */}
        <IconButton
          icon={open ? "CaretUp" : read ? "Check" : "CaretDown"}
          label={`${open ? commun.methode_fermer : commun.methode_ouvrir} ${title}`}
          cursorLabel={null}
          variant="tertiary"
          color="black"
          aria-expanded={open}
          onClick={(event) => {
            event.stopPropagation();
            onToggle();
          }}
        />
      </div>
      {open && <div ref={contentRef}>{children}</div>}
    </div>
  );
}

export function MethodePage({
  content,
  device = "desktop",
  onProgressChange,
  onNext,
  className = "",
}: MethodePageProps) {
  const mobile = device === "mobile";
  const { slug } = content;
  const scrollRef = useRef<HTMLDivElement>(null);
  /* Mobile : les deux parties arrivent ouvertes et se ferment chacune ; une partie déjà lue (plus tôt dans la visite)
     arrive fermée, comme l'introduction au projet (demande de l'utilisateur). */
  const [override, setOverride] = useState<Partial<Record<Part, boolean>>>({});
  const parts = useRef<Record<Part, HTMLDivElement | null>>({ definition: null, projet: null });
  const read = useRef<Record<Part, number>>({ definition: 0, projet: 0 });
  const share = definitionShare(content);
  const stored = useSyncExternalStore(noSubscription, () => storedParts(content.slug), () => "");
  const [readHere, setReadHere] = useState<Part[]>([]);
  const readBefore = (part: Part) => stored.split(" ").includes(part);
  const isRead = (part: Part) => readHere.includes(part) || readBefore(part);
  const isOpen = (part: Part) => override[part] ?? !(readBefore(part) && !readHere.includes(part));
  const openParts = (["definition", "projet"] as const).filter(isOpen).join(" ");
  const report = useRef(onProgressChange);
  useEffect(() => {
    report.current = onProgressChange;
  });

  /* Desktop : défilement du contenu. */
  useEffect(() => {
    const el = scrollRef.current;
    if (mobile || !el) return;
    const measure = () => {
      const distance = el.scrollHeight - el.clientHeight;
      report.current?.(distance > 0 ? progressOf(el.scrollTop, distance) : 1);
    };
    measure();
    /* Zone et contenu : le contenu change de hauteur sans défilement (introduction au projet fermée ou rouverte,
       images chargées) ; s'il tient alors entier à l'écran, la page est lue. */
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    for (const child of el.children) observer.observe(child);
    el.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, [mobile]);

  /* Mobile : lecture des parties ouvertes, chacune selon la longueur de son texte ; une partie déjà lue compte entière. */
  useEffect(() => {
    if (!mobile) return;
    const open = openParts ? (openParts.split(" ") as Part[]) : [];
    for (const part of storedParts(slug).split(" ")) if (part) read.current[part as Part] = 1;
    let frame = 0;
    const measure = () => {
      frame = 0;
      for (const part of open) {
        const el = parts.current[part];
        if (!el || el.getClientRects().length === 0 || el.closest("[inert]")) continue;
        read.current[part] = Math.max(read.current[part], readOf(el));
        if (read.current[part] >= 1) {
          savePartRead(slug, part);
          setReadHere((parts) => (parts.includes(part) ? parts : [...parts, part]));
        }
      }
      report.current?.(read.current.definition * share + read.current.projet * (1 - share));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [mobile, openParts, share, slug]);

  /*
   * Boutons de navigation, à toutes les tailles d'écran (choix de l'utilisateur) : si le texte de l'un d'eux ne tient
   * pas sur une ligne à côté de son icône, les deux boutons prennent leur texte court ; si un texte court ne tient
   * toujours pas, les deux boutons perdent aussi leur icône.
   *   0 : texte + icône · 1 : texte court + icône · 2 : texte court sans icône.
   */
  const navRef = useRef<HTMLDivElement>(null);
  const iconSpace = useRef(0);
  const [navFit, setNavFit] = useState<0 | 1 | 2>(0);
  const shortLabels = navFit > 0;
  const compactNav = navFit === 2;
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const measure = () => {
      const labels = [...nav.querySelectorAll<HTMLElement>("[data-label]")];
      const icon = nav.querySelector<HTMLElement>("[style*='--icon-url']");
      if (icon) iconSpace.current = icon.getBoundingClientRect().width + parseFloat(getComputedStyle(icon.parentElement!).columnGap);
      // Largeur d'un texte sur une ligne, mesurée sur une copie invisible de la zone de texte du bouton.
      const width = (text: HTMLElement, value: string) => {
        const probe = text.cloneNode(false) as HTMLElement;
        probe.textContent = value;
        probe.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;width:auto;height:auto;flex:none";
        text.parentElement!.append(probe);
        const needed = probe.getBoundingClientRect().width;
        probe.remove();
        return needed;
      };
      const fits = (key: "label" | "short") =>
        labels.every((label) => {
          const text = label.parentElement!;
          const available = text.getBoundingClientRect().width - (icon ? 0 : iconSpace.current);
          return width(text, label.dataset[key]!) <= available;
        });
      setNavFit(fits("label") ? 0 : fits("short") ? 1 : 2);
    };
    // ResizeObserver mesure aussi au premier affichage.
    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [mobile, content.project.label, content.project.labelShort]);

  const header = (
    <div className="flex w-full flex-col">
      <div className={`w-full ${mobile ? "h-(--header-image-height)" : "h-(--header-image-height-desktop)"}`}>
        <HeaderImage
          keywords={content.header.keywords}
          image={content.header.image}
          background={content.header.background}
          layout={mobile ? "mobile" : "desktop"}
          placement={content.header.placement}
          texts={content.header.texts}
        />
      </div>
      {divider}
    </div>
  );

  /* « Utilisation dans un projet » : introduction au projet puis parties, séparées par un trait. */
  const projet = (
    <ImageLightboxGroup>
      <div className={`flex flex-col ${methodeSpacing(mobile).part}`}>
        {content.intro && <MethodeProjectIntro intro={content.intro} mobile={mobile} scrollRoot={mobile ? undefined : scrollRef} />}
        {content.parts.map((part, i) => (
          <Fragment key={i}>
            {(i > 0 || content.intro) && divider}
            <MethodePartView part={part} mobile={mobile} zoomable />
          </Fragment>
        ))}
      </div>
    </ImageLightboxGroup>
  );

  const projectButtonBase = (
    <TextualButton
      variant="secondary"
      color="black"
      icon={compactNav ? undefined : "ArrowRight"}
      iconPosition="right"
      href={content.project.href}
      // Renvoi vers une autre page : nouvel onglet (demande de l'utilisateur).
      newTab
      // Projet pas encore accessible (« off » dans content/projects/ordre.yaml) : bouton grisé (demande de l'utilisateur).
      disabled={!content.project.available}
    >
      <span data-label={content.project.label} data-short={content.project.labelShort}>
        {shortLabels ? content.project.labelShort : content.project.label}
      </span>
    </TextualButton>
  );
  // Bouton grisé : « Bientôt disponible » au curseur (demande de l'utilisateur), comme les cartes projet.
  const projectButton = content.project.available ? (
    projectButtonBase
  ) : (
    <ProjectLink href={content.project.href} available={false} className="min-w-0">
      {projectButtonBase}
    </ProjectLink>
  );
  const nextButton = (
    <TextualButton
      variant="primary"
      color="brand"
      icon={compactNav ? undefined : "ArrowRight"}
      iconPosition="right"
      onClick={onNext}
    >
      <span data-label={commun.methode_etape_suivante} data-short={commun.methode_etape_suivante_court}>
        {shortLabels ? commun.methode_etape_suivante_court : commun.methode_etape_suivante}
      </span>
    </TextualButton>
  );

  if (mobile) {
    const toggle = (part: Part) => setOverride((current) => ({ ...current, [part]: !isOpen(part) }));
    return (
      <div className={`flex w-full flex-col text-text-neutral-black ${className}`}>
        <div className="flex flex-col gap-xxl pb-xxl">
          {header}
          <div className="flex flex-col gap-xl">
            <AccordionPart
              title={commun.methode_definition_titre}
              open={isOpen("definition")}
              read={isRead("definition")}
              onToggle={() => toggle("definition")}
              contentRef={(el) => {
                parts.current.definition = el;
              }}
            >
              <Definition groups={content.definition} mobile />
            </AccordionPart>
            {divider}
            <AccordionPart
              title={commun.methode_projet_titre}
              open={isOpen("projet")}
              read={isRead("projet")}
              onToggle={() => toggle("projet")}
              contentRef={(el) => {
                parts.current.projet = el;
              }}
            >
              {projet}
            </AccordionPart>
            {divider}
            {/* Boutons l'un sous l'autre, primary au-dessus (demande de l'utilisateur). Sans onNext (methodeContainer
                mobile : la page suivante s'ouvre au bas de celle-ci), pas de bouton d'étape suivante (demande de l'utilisateur). */}
            <div ref={navRef} className="flex flex-col gap-md px-md">
              {onNext && nextButton}
              {projectButton}
            </div>
          </div>
        </div>
        {divider}
      </div>
    );
  }

  return (
    <div className={`relative flex size-full flex-col text-text-neutral-black ${className}`}>
      {divider}
      <div
        ref={scrollRef}
        tabIndex={0}
        className="scroll-bar-none min-h-0 flex-1 overflow-x-clip overflow-y-auto overscroll-contain outline-none"
      >
        <div className="flex flex-col gap-xxl pb-xxl">
          {header}
          <div className="flex flex-col gap-lg px-lg">
            <h3 className="type-h4 text-pretty">{commun.methode_definition_titre}</h3>
            <Definition groups={content.definition} mobile={false} />
          </div>
          {divider}
          <div className="flex flex-col gap-lg px-lg">
            <h3 className="type-h4 text-pretty">{commun.methode_projet_titre}</h3>
            {projet}
          </div>
          {divider}
          <div ref={navRef} className="grid grid-cols-2 gap-x-lg px-lg">
            {projectButton}
            {nextButton}
          </div>
        </div>
      </div>
      <FloatingScrollBar target={scrollRef} />
      {divider}
    </div>
  );
}
