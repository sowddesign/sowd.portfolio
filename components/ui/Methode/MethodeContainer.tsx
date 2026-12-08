"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { commun } from "@/content/texts";
import type { MethodeIntroContent, MethodePageContent, MethodePageEntry, MethodeStep } from "@/lib/methode";
import { useCursorLabel } from "../CursorLabel";
import { IconButton } from "../IconButton";
import { NavSideMenus } from "../NavSideMenus";
import type { NavSideTileLayout } from "../NavSideTiles";
import { TextualButton } from "../TextualButton";
import { StepSwap } from "./StepSwap";
import { tabletQuery, useMediaQuery } from "../use-media-query";
import { MethodeFinish } from "./MethodeFinish";
import { MethodeIntro } from "./MethodeIntro";
import { MethodePage } from "./MethodePage";
import { readingServerSnapshot, readingSnapshot, saveReading, subscribeReading } from "./reading-store";

/*
 * Méthode, conteneur des étapes — composant Figma « methodeContainer » (fichier portfolio, node 4284:4168).
 * Étapes et pages : content/methode/ordre.yaml (getMethode). Variantes Figma → props :
 *   device → largeur d'écran : mobile sous le seuil tablette (740), desktop au-delà ;
 *            l'affichage tablette suit la liste des pages : quand ses tuiles passent en réduit,
 *            l'en-tête passe en disposition tablette (décision de l'utilisateur, à l'essai) ;
 *   etape  → étape affichée (state).
 *
 * Desktop et tablette : hauteur --methode-container-height.
 *   En-tête : à gauche description (captionSwiss/regular) et titre H3 suivi du numéro (captionSwiss/small/regular),
 *   à droite boutons « précédente » et « suivante » (textualButton tertiary black, désactivés aux extrémités),
 *   qui mènent à l'introduction de l'étape voisine (décision de l'utilisateur) ; exception : « suivante » avec une page
 *   ouverte la fait glisser vers la première page pas encore lue de l'étape suivante (sinon la page 01),
 *   même mouvement que l'introduction (PageGlide),
 *   comme « Voir la prochaine étape » sur la dernière page d'une étape ;
 *   la liste et l'en-tête changent à l'arrivée (demande de l'utilisateur, à l'essai).
 *   Contenu : liste des pages (navSideMenus), trait, puis introduction (aucune page choisie) ou page choisie.
 *   Desktop : deux moitiés. La colonne de la liste rétrécit avec l'écran (colonne du numéro, puis Main text)
 *   jusqu'au passage en réduit ; la mesure se fait toujours à la largeur d'une moitié pour pouvoir en revenir.
 *   Avant cela, quand une moitié ne laisse plus à la page sa largeur de lecture (--methode-text-max-width et ses
 *   marges spacing/lg), la liste rétrécit au profit de la page (demande de l'utilisateur).
 *   Tablette : description au-dessus du titre, liste réduite, la page prend le reste.
 *   Introduction : au premier cran de défilement vers le bas, elle remonte lentement d'un peu (fausse résistance,
 *   sur --methode-pull-delay, comme s'il fallait deux crans) en laissant voir le haut de la page 01,
 *   puis glisse d'elle-même jusqu'à la page 01 ; à l'arrivée, le défilement de la page est bloqué
 *   --methode-pull-lock pour que l'élan de la molette ne la fasse pas défiler tout de suite
 *   (demande de l'utilisateur ; --methode-pull-resistance et --methode-pull-delay à l'essai,
 *   --motion-duration-base, --motion-ease-out). Remonter pendant l'attente annule. Mouvement réduit : passage direct.
 * Mobile : étapes en accordéon (plusieurs ouvertes, la page suivante s'ouvre au bas de chaque page, comme les phases
 *   des pages projet : voir MethodeContainerMobile, demande de l'utilisateur), iconButton tertiary black Plus / X
 *   (Figma : brand, black demandé par l'utilisateur ; le Plus tourne en X, IconButton « turned »),
 *   sans texte au curseur (tactile). Étape ouverte : liste des pages ; la page choisie s'ouvre sous sa tuile
 *   et repousse les suivantes (variante Figma 01Demo). La tuile choisie reste collée sous l'en-tête du site
 *   (--page-header-height) ; la ligne de l'étape ouverte aussi selon STICKY_STEP_ROW (A/B test), et toujours quand aucune
 *   page n'est ouverte (tuiles fermées ou page Bonus ouverte, demande de l'utilisateur : « Découvrir » reste à l'écran) ; choisir une tuile ramène en haut de celle-ci,
 *   défilement doux et court (--motion-duration-base, --motion-ease-out) ; refermer la tuile ouverte ou ouvrir une autre étape ramène au choix de la page,
 *   sans animation (demandes de l'utilisateur).
 * Desktop et tablette : choisir une tuile (clic ou glisse depuis l'introduction) cale le haut du conteneur
 *   sous l'en-tête du site, défilement doux natif (demande de l'utilisateur).
 * Page « Bonus » (desktop et tablette) : tuile qui remplace le compteur « Terminés » quand toutes les pages de l'étape
 *   sont lues (NavSideMenus) ; elle ouvre MethodeFinish (variante Figma finish) à la place de la page.
 *   Mobile : la page Bonus s'ouvre sous la tuile, comme les autres pages (choix de l'utilisateur).
 * Progression de lecture : gardée par page (la plus grande valeur atteinte), affichée dans les tuiles,
 *   et gardée entre les visites (localStorage, demande de l'utilisateur ; pas l'intro, qui reste par visite).
 * Lien vers l'introduction d'une étape : /?methode=<intro> (nom du fichier dans content/methode/intros/, ex. definir),
 *   même défilement doux jusqu'au conteneur (desktop) ou jusqu'à la ligne de l'étape (mobile).
 * Lien vers une page de la méthode depuis une autre page du site : /?methode=<nom de la page>
 *   (nom du fichier dans content/methode/sections/, ex. design-system). L'étape et la page s'ouvrent dès l'arrivée,
 *   puis un seul défilement doux mène à la page ouverte (desktop : haut du conteneur sous l'en-tête ; mobile :
 *   tuile choisie sous l'en-tête et la ligne de l'étape), pour un mouvement continu (demande de l'utilisateur).
 *   L'adresse suit la page ouverte (useAddressSync) : rechargement et lien partagé rouvrent cette page.
 */

export { methodeHref } from "./methode-href";

/** Page visée par l'adresse (?methode=…) : ouverte (étape, page) à l'image suivante, une fois l'affichage
    desktop ou mobile choisi (l'autre affichage, monté un instant, est annulé).
    Renvoie un repère levé au moment de cette ouverture (à baisser par qui le lit). */
function useLinkedPage(steps: MethodeStep[], openPage: (step: number, page: number | null) => void) {
  const linked = useRef(false);
  const openRef = useRef(openPage);
  useLayoutEffect(() => {
    openRef.current = openPage;
  });
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("methode");
    if (!slug) return;
    const intro = steps.findIndex((item) => item.introSlug === slug);
    const step = intro >= 0 ? intro : steps.findIndex((item) => item.pages.some((page) => page.slug === slug));
    if (step < 0) return;
    const page = intro >= 0 ? null : steps[step].pages.findIndex((item) => item.slug === slug);
    const frame = requestAnimationFrame(() => {
      linked.current = true;
      openRef.current(step, page);
    });
    return () => cancelAnimationFrame(frame);
  }, [steps]);
  return linked;
}

/**
 * Adresse tenue à jour avec la page ouverte (?methode=<page>, retirée quand aucune page n'est ouverte), sans entrée
 * d'historique : un rechargement ou un lien partagé rouvre la même page (demande de l'utilisateur).
 * Tant qu'aucune page n'a été ouverte, l'adresse est laissée telle quelle : useLinkedPage la lit (effets rejoués en
 * développement, affichage desktop ou mobile monté un instant).
 */
function useAddressSync(slug: string | null) {
  const opened = useRef(false);
  useEffect(() => {
    if (slug) opened.current = true;
    if (!opened.current) return;
    const url = new URL(window.location.href);
    if (slug) url.searchParams.set("methode", slug);
    else url.searchParams.delete("methode");
    if (url.href !== window.location.href) window.history.replaceState(window.history.state, "", url);
  }, [slug]);
}

const divider = <span aria-hidden className="block w-full shrink-0 border-t border-shape-neutral-black" />;

/**
 * Mobile, à l'essai (A/B test, demande de l'utilisateur) : la ligne de l'étape ouverte (ex. « Découvrir ») reste-t-elle
 * collée sous l'en-tête du site ? false : elle défile avec la page, et la tuile choisie se colle seule sous l'en-tête.
 * Repasser à true pour revenir au comportement précédent.
 */
const STICKY_STEP_ROW = false;

/** Titre H3 de l'étape suivi de son numéro entre parenthèses (Figma : Hug, sur une ligne). */
function StepTitle({ step, swap = false }: { step: MethodeStep; swap?: boolean }) {
  return (
    <div className="flex items-start">
      <h2 className="type-h3 whitespace-nowrap">{swap ? <StepSwap step={step.title} index={1}>{step.title}</StepSwap> : step.title}</h2>
      <p className="type-swiss-small-regular whitespace-nowrap">
        {swap ? <StepSwap step={step.title} index={2}>({step.number})</StepSwap> : `(${step.number})`}
      </p>
    </div>
  );
}

/* Progression gardée entre les visites (reading-store, localStorage). */
function useProgress() {
  const progress = useSyncExternalStore(subscribeReading, readingSnapshot, readingServerSnapshot);
  const update = saveReading;
  const stepsOf = (pages: MethodePageEntry[]) =>
    pages.map((page) => ({
      number: page.number,
      label: page.label,
      labelShort: page.labelShort,
      progress: progress[page.slug] ?? 0,
    }));
  return { update, stepsOf, progress };
}

export type MethodeContainerProps = {
  steps: MethodeStep[];
  className?: string;
};

export function MethodeContainer({ steps, className = "" }: MethodeContainerProps) {
  const desktop = useMediaQuery(tabletQuery);
  return desktop ? (
    <MethodeContainerDesktop steps={steps} className={className} />
  ) : (
    <MethodeContainerMobile steps={steps} className={className} />
  );
}

function MethodeContainerDesktop({ steps, className }: MethodeContainerProps) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelectedPage] = useState<number | null>(null);
  /* Page « Bonus » ouverte (aucune page choisie alors). */
  const [bonusOpen, setBonusOpen] = useState(false);
  const setSelected = (index: number | null) => {
    setBonusOpen(false);
    setSelectedPage(index);
  };
  const toggleBonus = () => {
    setSelectedPage(null);
    setBonusOpen((open) => !open);
  };
  const [layout, setLayout] = useState<NavSideTileLayout>("desktop");
  /* Largeur de la liste (desktop) : une moitié, tant que la page garde sa largeur de lecture
     (--methode-text-max-width et ses marges spacing/lg) ; en dessous, la liste rétrécit pour la lui laisser,
     puis passe en réduit quand ses tuiles ne tiennent plus (demande de l'utilisateur). Mesurée même quand la liste
     est réduite, pour pouvoir en revenir. Ref en état : le bloc n'existe pas au premier rendu, la mesure démarre
     à son arrivée. */
  const [body, setBody] = useState<HTMLDivElement | null>(null);
  const readingRef = useRef<HTMLDivElement>(null);
  const [listWidth, setListWidth] = useState<number>();
  useEffect(() => {
    if (!body) return;
    const divider = body.children[1] as HTMLElement;
    const observer = new ResizeObserver(() => {
      const inner = body.clientWidth - divider.offsetWidth;
      const reading = readingRef.current?.offsetWidth ?? 0;
      setListWidth(Math.max(0, inner - Math.max(inner / 2, reading)));
    });
    observer.observe(body);
    return () => observer.disconnect();
  }, [body]);
  const { update, stepsOf, progress } = useProgress();
  /* Toutes les tuiles de la méthode, mesurées ensemble : même colonne du numéro et même passage en réduit
     dans chaque étape (demande de l'utilisateur). */
  const allTiles = useMemo(
    () => steps.flatMap((item) => item.pages.map((p) => ({ number: p.number, label: p.label, labelShort: p.labelShort, progress: 0 }))),
    [steps],
  );
  /* Arrivée sur la page 01 depuis l'introduction : défilement bloqué jusqu'à cet instant. */
  const pageRef = useRef<HTMLDivElement>(null);
  const lockUntil = useRef(0);
  useEffect(() => {
    const column = pageRef.current;
    if (!column) return;
    const onWheel = (event: WheelEvent) => {
      if (performance.now() < lockUntil.current) event.preventDefault();
    };
    column.addEventListener("wheel", onWheel, {
      capture: true,
      passive: false,
    });
    return () => column.removeEventListener("wheel", onWheel, { capture: true });
  }, []);
  /* Tuile choisie (clic ou glisse depuis l'introduction) : le haut du conteneur se cale sous l'en-tête
     du site, défilement doux natif (demande de l'utilisateur) ; mouvement réduit : passage direct. */
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = rootRef.current;
    if ((selected === null && !bonusOpen) || !root) return;
    const top = root.getBoundingClientRect().top + window.scrollY - cssNumber("--page-header-height");
    if (Math.abs(window.scrollY - top) < 1) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduce ? "instant" : "smooth" });
  }, [selected, bonusOpen, current]);
  const step = steps[current];
  const tablet = layout === "reduced";
  /* Texte au curseur des boutons « précédente » et « suivante » : « Étape : » et le nom de l'étape visée
     (demande de l'utilisateur), sur le curseur ; rien sur un bouton désactivé. */
  const stepCursor = (index: number) =>
    steps[index] ? `${commun.curseur_methode_etape} ${steps[index].title}` : undefined;
  const prevCursor = useCursorLabel(stepCursor(current - 1));
  const nextCursor = useCursorLabel(stepCursor(current + 1));
  const page = selected === null ? null : step.pages[selected];

  /* Étape visée par la glisse de la page ouverte vers l'étape suivante (« suivante »), et la page d'arrivée :
     la première pas encore lue, sinon la page 01 (demande de l'utilisateur). */
  const [glide, setGlide] = useState<number | null>(null);
  const firstUnread = (index: number) => {
    const pages = steps[index].pages;
    const found = pages.findIndex((entry) => entry.content && (progress[entry.slug] ?? 0) < 1);
    return found === -1 ? 0 : found;
  };
  const glidePage = glide === null ? 0 : firstUnread(glide);
  const goToStep = (index: number) => {
    setGlide(null);
    setCurrent(index);
    setSelected(null);
  };
  /* « suivante » : page ouverte → glisse vers la première page pas encore lue de l'étape suivante (sinon la 01) ;
     introduction → introduction de l'étape suivante, sans animation (demande de l'utilisateur). */
  const nextStep = () => {
    if (glide !== null) return;
    if (page && steps[current + 1].pages[firstUnread(current + 1)]?.content) setGlide(current + 1);
    else goToStep(current + 1);
  };
  useLinkedPage(steps, (stepIndex, pageIndex) => {
    setCurrent(stepIndex);
    setSelected(pageIndex);
    /* Introduction visée par l'adresse : défilement doux jusqu'au haut du conteneur, sous l'en-tête du site. */
    const root = rootRef.current;
    if (pageIndex !== null || !root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = root.getBoundingClientRect().top + window.scrollY - cssNumber("--page-header-height");
    window.scrollTo({ top, behavior: reduce ? "instant" : "smooth" });
  });
  useAddressSync(page?.slug ?? null);
  const next = () => {
    if (selected !== null && selected < step.pages.length - 1) setSelected(selected + 1);
    /* Dernière page de l'étape : même glisse que « suivante » vers la page 01 de l'étape suivante
       (demande de l'utilisateur). */
    else if (current < steps.length - 1) nextStep();
  };

  return (
    <div
      ref={rootRef}
      className={`flex h-(--methode-container-height) w-full flex-col bg-background-neutral-white text-text-neutral-black ${className}`}
    >
      <div className="flex w-full items-end">
        {tablet ? (
          <div className="flex shrink-0 flex-col gap-xxs px-lg py-sm">
            <p className="type-swiss-regular whitespace-nowrap">
              <StepSwap step={step.title}>{step.description}</StepSwap>
            </p>
            <StepTitle step={step} swap />
          </div>
        ) : (
          <div className="flex min-w-0 flex-1 items-center justify-between self-stretch px-lg py-sm">
            <div className="flex flex-col justify-end self-stretch py-sm">
              <p className="type-swiss-regular whitespace-nowrap">
                <StepSwap step={step.title}>{step.description}</StepSwap>
              </p>
            </div>
            <StepTitle step={step} swap />
          </div>
        )}
        <div className={`flex min-w-0 flex-1 items-end gap-sm self-stretch py-sm ${tablet ? "" : "px-lg"}`}>
          {/* Boutons à la largeur de leur contenu (Figma : Hug). */}
          <div className={`shrink-0 ${prevCursor.className}`} {...prevCursor.handlers}>
            {prevCursor.node}
            {current === 0 ? (
              <TextualButton variant="tertiary" color="black" icon="ArrowLeft" disabled>
                {commun.methode_precedente}
              </TextualButton>
            ) : (
              <TextualButton variant="tertiary" color="black" icon="ArrowLeft" onClick={() => goToStep(current - 1)}>
                {commun.methode_precedente}
              </TextualButton>
            )}
          </div>
          <div className={`shrink-0 ${nextCursor.className}`} {...nextCursor.handlers}>
            {nextCursor.node}
            {current === steps.length - 1 ? (
              <TextualButton variant="tertiary" color="black" icon="ArrowRight" iconPosition="right" disabled>
                {commun.methode_suivante}
              </TextualButton>
            ) : (
              <TextualButton
                variant="tertiary"
                color="black"
                icon="ArrowRight"
                iconPosition="right"
                onClick={nextStep}
              >
                {commun.methode_suivante}
              </TextualButton>
            )}
          </div>
        </div>
      </div>
      <div ref={setBody} className="flex min-h-0 w-full flex-1">
        <div
          style={!tablet && listWidth !== undefined ? { width: listWidth } : undefined}
          className={`flex min-w-0 shrink-0 flex-col ${!tablet && listWidth === undefined ? "flex-1" : ""}`}
        >
          <NavSideMenus
            key={step.number}
            steps={stepsOf(step.pages)}
            selected={selected}
            onSelectedChange={setSelected}
            bonus={Boolean(step.finish)}
            bonusSelected={bonusOpen}
            onBonusToggle={toggleBonus}
            measureWidth={listWidth}
            measureSteps={allTiles}
            onLayoutChange={setLayout}
            className="grow"
          />
        </div>
        <span aria-hidden className="block shrink-0 border-l border-shape-neutral-black" />
        <div
          ref={readingRef}
          aria-hidden
          className="invisible absolute box-content w-(--methode-text-max-width) px-lg"
        />
        <div ref={pageRef} className="min-w-0 flex-1">
          {bonusOpen && step.finish ? (
            <MethodeFinish content={step.finish} onNext={next} />
          ) : page ? (
            <PageGlide
              nextPage={glide === null ? null : (steps[glide].pages[glidePage]?.content ?? null)}
              onLand={() => {
                if (glide === null) return;
                lockUntil.current = performance.now() + cssDuration("--methode-pull-lock");
                setGlide(null);
                setCurrent(glide);
                setSelected(glidePage);
              }}
            >
              {page.content && (
                <MethodePage
                  key={page.slug}
                  content={page.content}
                  onProgressChange={(value) => update(page.slug, value)}
                  onNext={next}
                />
              )}
            </PageGlide>
          ) : (
            step.intro && (
                <IntroPull
                  key={step.number}
                  intro={step.intro}
                  nextPage={step.pages[0]?.content ?? null}
                  onLand={() => {
                    lockUntil.current = performance.now() + cssDuration("--methode-pull-lock");
                    setSelected(0);
                  }}
                />
              )
          )}
        </div>
      </div>
    </div>
  );
}

/** Page ouverte en mobile : étape et page (index). */
type OpenPage = { step: number; page: number };

/** Demande de défilement traitée après l'affichage (methodeContainer mobile). */
type ScrollRequest =
  | { kind: "tile"; step: number; page: number | "bonus"; mode: "quick" | "smooth" }
  | { kind: "row"; step: number; mode: "instant" | "smooth" }
  | { kind: "keep"; el: Element; top: number };

/**
 * Mobile : étapes en accordéon, plusieurs ouvertes à la fois, comme les phases des pages projet (demande de
 * l'utilisateur) ; à l'arrivée « Découvrir » est ouverte, aucune page choisie. Arrivé au bas d'une page ouverte,
 * la suivante s'ouvre sous sa tuile pour continuer le défilement (la dernière d'une étape ouvre l'étape suivante et
 * sa première page), une seule fois par page ; les pages déjà ouvertes le restent. Pages sans contenu sautées.
 * Toucher une tuile ou une ligne n'ouvre ou ne ferme que la sienne.
 */
function MethodeContainerMobile({ steps, className }: MethodeContainerProps) {
  /* À l'arrivée : « Découvrir » ouverte, aucune page choisie (demande de l'utilisateur). */
  const [openSteps, setOpenSteps] = useState<number[]>([0]);
  /* Pages ouvertes et pages « Bonus » ouvertes, par étape. */
  const [openPages, setOpenPages] = useState<Record<number, number[]>>({});
  const [bonusOpen, setBonusOpen] = useState<number[]>([]);
  /* Dernière page ouverte : l'adresse la suit. */
  const [last, setLast] = useState<OpenPage | null>(null);
  const { update, stepsOf } = useProgress();
  const rootRef = useRef<HTMLDivElement>(null);
  const pagesOf = (step: number) => openPages[step] ?? [];
  const isPageOpen = (step: number, page: number) => pagesOf(step).includes(page);

  /* Hauteur des lignes des étapes : la tuile ouverte se colle juste dessous quand la ligne est collée. */
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [rowHeights, setRowHeights] = useState<number[]>([]);
  useEffect(() => {
    const measure = () => setRowHeights(rowRefs.current.map((row) => row?.offsetHeight ?? 0));
    const observer = new ResizeObserver(measure);
    rowRefs.current.forEach((row) => row && observer.observe(row));
    return () => observer.disconnect();
  }, [steps.length]);
  /* Ligne d'une étape ouverte collée sous l'en-tête : STICKY_STEP_ROW, ou aucune page de l'étape ouverte
     (demande de l'utilisateur : « Découvrir » reste à l'écran). */
  const stickyRowOf = (step: number) => STICKY_STEP_ROW || (pagesOf(step).length === 0 && !bonusOpen.includes(step));
  const stickyTopOf = (step: number) =>
    `calc(var(--page-header-height, 0px) + ${stickyRowOf(step) ? (rowHeights[step] ?? 0) : 0}px)`;

  const stepBlock = (step: number) => rootRef.current?.children[step] as HTMLElement | undefined;
  const tileBlock = (step: number, page: number | "bonus") =>
    stepBlock(step)?.querySelector<HTMLElement>(
      page === "bonus" ? "[data-selected-tile]:not([data-nav-tile])" : `[data-nav-tile="${page}"]`,
    ) ?? null;

  /* Défilement demandé par la dernière action, fait avant l'affichage (aucun état intermédiaire visible). */
  const scrollRef = useRef<ScrollRequest | null>(null);
  /* Défilement fait par l'utilisateur (toucher, molette, clavier) depuis le dernier défilement automatique :
     seul celui-là ouvre la page suivante (un défilement automatique vers une page courte ne doit pas enchaîner). */
  const userScrolled = useRef(false);
  useEffect(() => {
    const mark = () => {
      userScrolled.current = true;
    };
    const events = ["touchmove", "wheel", "keydown", "pointerdown"] as const;
    events.forEach((name) => window.addEventListener(name, mark, { passive: true }));
    return () => events.forEach((name) => window.removeEventListener(name, mark));
  }, []);
  useLayoutEffect(() => {
    const request = scrollRef.current;
    scrollRef.current = null;
    if (!request) return;
    userScrolled.current = false;
    const header = cssNumber("--page-header-height");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (request.kind === "keep") {
      /* Tuile refermée : elle garde sa place à l'écran (le contenu retiré ne fait pas sauter la page). */
      window.scrollTo({ top: window.scrollY + request.el.getBoundingClientRect().top - request.top, behavior: "instant" });
      return;
    }
    if (request.kind === "row") {
      /* Retour au choix de la page : la ligne de l'étape sous l'en-tête du site (demande de l'utilisateur). */
      const block = stepBlock(request.step);
      if (!block) return;
      window.scrollTo({
        top: block.getBoundingClientRect().top + window.scrollY - header,
        behavior: request.mode === "smooth" && !reduce ? "smooth" : "instant",
      });
      return;
    }
    /* Tuile choisie : ramenée en haut, sous l'en-tête (et la ligne de l'étape quand elle reste collée). */
    const tile = tileBlock(request.step, request.page);
    if (!tile) return;
    const row = stickyRowOf(request.step) ? (rowHeights[request.step] ?? 0) : 0;
    const tileTop = tile.getBoundingClientRect().top + window.scrollY - header - row;
    /* Page « Bonus » : son bas (trait sous les boutons) calé en bas de l'écran, les tuiles au-dessus restent visibles
       (demande de l'utilisateur) ; plus haute que l'écran : tuile Bonus en haut, comme les autres pages. */
    const top =
      request.page === "bonus"
        ? Math.min(tileTop, tile.getBoundingClientRect().bottom + window.scrollY - window.innerHeight)
        : tileTop;
    /* Ouverture par l'adresse : défilement doux natif. Tuile choisie : défilement doux et court
       (--motion-duration-base, --motion-ease-out, demande de l'utilisateur). */
    if (request.mode === "smooth") window.scrollTo({ top, behavior: reduce ? "instant" : "smooth" });
    else return quickScrollTo(top);
  });

  /* Ouverture par l'adresse : étape et page ouvertes, puis défilement doux jusqu'à la tuile (ou la ligne). */
  useLinkedPage(steps, (stepIndex, pageIndex) => {
    setOpenSteps([stepIndex]);
    setOpenPages(pageIndex === null ? {} : { [stepIndex]: [pageIndex] });
    setBonusOpen([]);
    setLast(pageIndex === null ? null : { step: stepIndex, page: pageIndex });
    scrollRef.current =
      pageIndex === null
        ? { kind: "row", step: stepIndex, mode: "smooth" }
        : { kind: "tile", step: stepIndex, page: pageIndex, mode: "smooth" };
  });
  useAddressSync(last && isPageOpen(last.step, last.page) ? (steps[last.step].pages[last.page]?.slug ?? null) : null);

  const openPage = (step: number, page: number) => {
    setOpenSteps((current) => (current.includes(step) ? current : [...current, step]));
    setOpenPages((current) => {
      const list = current[step] ?? [];
      return list.includes(page) ? current : { ...current, [step]: [...list, page] };
    });
    setLast({ step, page });
  };

  /* Tuile refermée : retour au choix de la page (ligne de l'étape sous l'en-tête) quand plus rien n'est ouvert
     dans l'étape ; sinon la tuile garde sa place à l'écran. */
  const closeTarget = (step: number, page: number | "bonus"): ScrollRequest | null => {
    const others = pagesOf(step).filter((p) => p !== page).length + (page !== "bonus" && bonusOpen.includes(step) ? 1 : 0);
    if (others === 0) return { kind: "row", step, mode: "instant" };
    const tile = tileBlock(step, page);
    return tile ? { kind: "keep", el: tile, top: tile.getBoundingClientRect().top } : null;
  };

  const toggleTile = (step: number, page: number) => {
    if (isPageOpen(step, page)) {
      scrollRef.current = closeTarget(step, page);
      setOpenPages((current) => ({ ...current, [step]: (current[step] ?? []).filter((p) => p !== page) }));
      return;
    }
    scrollRef.current = { kind: "tile", step, page, mode: "quick" };
    openPage(step, page);
  };

  /* Tuile Bonus : même geste qu'une tuile de page. */
  const toggleBonus = (step: number) => {
    if (bonusOpen.includes(step)) {
      scrollRef.current = closeTarget(step, "bonus");
      setBonusOpen((current) => current.filter((s) => s !== step));
      return;
    }
    scrollRef.current = { kind: "tile", step, page: "bonus", mode: "quick" };
    setBonusOpen((current) => [...current, step]);
  };

  /* « Prochaine étape » de la page Bonus : l'étape suivante s'ouvre, sa ligne sous l'en-tête, sans défilement visible
     (demande de l'utilisateur). */
  const nextStep = (step: number) => {
    if (step >= steps.length - 1) return;
    setOpenSteps((current) => (current.includes(step + 1) ? current : [...current, step + 1]));
    scrollRef.current = { kind: "row", step: step + 1, mode: "instant" };
  };

  /* Bas d'une page ouverte atteint en défilant (haut de la page passé sous l'en-tête) : la suivante s'ouvre dessous,
     une seule fois par page (une page refermée à la main ne se rouvre pas d'elle-même). Défilement seulement :
     une page courte ouverte d'un toucher n'enchaîne pas toutes les suivantes. */
  const triggered = useRef(new Set<string>());
  const nextOf = (step: number, page: number): OpenPage | null => {
    for (let s = step, p = page + 1; s < steps.length; s++, p = 0) {
      for (; p < steps[s].pages.length; p++) if (steps[s].pages[p].content) return { step: s, page: p };
    }
    return null;
  };
  const chain = useRef({ openPages, openPage, nextOf });
  useLayoutEffect(() => {
    chain.current = { openPages, openPage, nextOf };
  });
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      if (!userScrolled.current) return;
      const header = cssNumber("--page-header-height");
      const { openPages: open, openPage: openNext, nextOf: next } = chain.current;
      for (const [key, pages] of Object.entries(open)) {
        const step = Number(key);
        for (const page of pages) {
          const id = `${step}-${page}`;
          if (triggered.current.has(id)) continue;
          const block = rootRef.current?.children[step]?.querySelector(`[data-nav-tile="${page}"]`);
          if (!block || block.children.length < 2) continue;
          const box = block.getBoundingClientRect();
          if (box.top >= header || box.bottom > window.innerHeight) continue;
          triggered.current.add(id);
          const target = next(step, page);
          if (target) openNext(target.step, target.page);
        }
      }
    };
    const onScroll = () => void (frame ||= requestAnimationFrame(check));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  /* Étape refermée : la ligne garde sa place à l'écran ; plus aucune étape ouverte : retour aux lignes des étapes,
     toutes visibles, la dernière (« Livrer ») calée en bas de l'écran (sinon on arrive sur le haut de la section et
     ses boutons) ; une autre encore ouverte : retour à la ligne refermée si elle est passée sous l'en-tête. Défilement
     doux et court (quickScrollTo, demandes de l'utilisateur) ; lignes déjà toutes à l'écran : pas de défilement. */
  const closedRow = useRef<{ index: number; top: number } | null>(null);
  /* Repli en cours : un second clic est ignoré. */
  const closingRef = useRef(false);
  useLayoutEffect(() => {
    const before = closedRow.current;
    closedRow.current = null;
    const block = rootRef.current;
    if (!before || !block) return;
    /* Avant l'affichage : la ligne refermée garde sa place à l'écran (sinon le contenu retiré fait sauter la page,
       qui semble descendre puis remonter) ; le défilement doux part ensuite de là (demande de l'utilisateur). */
    const row = block.children[before.index];
    if (row) window.scrollTo({ top: window.scrollY + row.getBoundingClientRect().top - before.top, behavior: "instant" });
    const header = cssNumber("--page-header-height");
    if (openSteps.length > 0) {
      const top = row ? row.getBoundingClientRect().top + window.scrollY - header : window.scrollY;
      if (top < window.scrollY) return quickScrollTo(top);
      return;
    }
    /* Marge spacing/lg sous « Livrer » (demande de l'utilisateur). */
    const gap = cssPx("--spacing-lg");
    const box = block.getBoundingClientRect();
    if (box.top >= header && box.bottom + gap <= window.innerHeight) return;
    return quickScrollTo(() => block.getBoundingClientRect().bottom + gap + window.scrollY - window.innerHeight);
  }, [openSteps]);

  const toggleStep = (index: number) => {
    if (!openSteps.includes(index)) {
      setOpenSteps((current) => [...current, index]);
      return;
    }
    if (closingRef.current) return;
    const wrapper = stepBlock(index);
    const row = rowRefs.current[index];
    const content = wrapper?.children[1];
    const close = () => {
      closingRef.current = false;
      const top = wrapper?.getBoundingClientRect().top;
      if (top !== undefined) closedRow.current = { index, top };
      setOpenSteps((current) => current.filter((s) => s !== index));
      setOpenPages((current) => {
        const rest = { ...current };
        delete rest[index];
        return rest;
      });
      setBonusOpen((current) => current.filter((s) => s !== index));
    };
    if (!(content instanceof HTMLElement)) return close();
    closingRef.current = true;
    const clipTop = Math.max(cssNumber("--page-header-height"), row?.getBoundingClientRect().bottom ?? 0);
    collapseContent(content, clipTop, close, (height) => {
      /* Dernière étape refermée : les lignes visibles, « Livrer » calée en bas (même règle qu'après la fermeture). */
      const block = rootRef.current;
      if (!block || openSteps.length > 1) return null;
      const gap = cssPx("--spacing-lg");
      const box = block.getBoundingClientRect();
      const bottom = box.bottom - height;
      if (box.top >= cssNumber("--page-header-height") && bottom + gap <= window.innerHeight) return null;
      return window.scrollY + bottom + gap - window.innerHeight;
    });
  };

  return (
    <div ref={rootRef} className={`flex w-full flex-col bg-background-neutral-white text-text-neutral-black ${className}`}>
      {steps.map((step, i) => {
        const isOpen = openSteps.includes(i);
        const panels: Partial<Record<number, ReactNode>> = {};
        for (const p of pagesOf(i)) {
          const page = step.pages[p];
          panels[p] = page?.content && (
            <MethodePage
              key={page.slug}
              content={page.content}
              device="mobile"
              onProgressChange={(value) => update(page.slug, value)}
            />
          );
        }
        const selected = last?.step === i && isPageOpen(i, last.page) ? last.page : null;
        return (
          <div key={step.number} className="flex flex-col">
            <div
              ref={(el) => {
                rowRefs.current[i] = el;
              }}
              className={
                isOpen && stickyRowOf(i) ? "sticky top-(--page-header-height,0px) z-2 bg-background-neutral-white" : ""
              }
            >
              <div className="flex cursor-pointer items-center gap-md px-md" onClick={() => toggleStep(i)}>
                <div className="flex min-w-0 flex-1 flex-col gap-xs py-sm">
                  <StepTitle step={step} />
                  <p className="type-swiss-regular">{step.description}</p>
                </div>
                <IconButton
                  icon="Plus"
                  turned={isOpen}
                  label={`${isOpen ? commun.methode_fermer : commun.methode_ouvrir} ${step.title}`}
                  cursorLabel={null}
                  variant="tertiary"
                  color="black"
                  aria-expanded={isOpen}
                  onClick={(event) => {
                    event.stopPropagation();
                    toggleStep(i);
                  }}
                />
              </div>
              {divider}
            </div>
            {isOpen && (
              <NavSideMenus
                steps={stepsOf(step.pages)}
                selected={selected}
                onSelectedChange={() => {}}
                panels={panels}
                onTileToggle={(page) => toggleTile(i, page)}
                bonus={Boolean(step.finish)}
                bonusSelected={bonusOpen.includes(i)}
                onBonusToggle={() => toggleBonus(i)}
                bonusPanel={
                  step.finish && <MethodeFinish content={step.finish} device="mobile" onNext={() => nextStep(i)} />
                }
                mobile
                stickyTop={stickyTopOf(i)}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

/** Réglage numérique lu dans un token CSS (ex. « 120px », « 0.4 », « 200ms »). */
function cssNumber(name: string) {
  return parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name)) || 0;
}

/** Longueur lue dans un token CSS, en px (« 24px » ou « 1.5rem »). */
export function cssPx(name: string) {
  const root = document.documentElement;
  const value = getComputedStyle(root).getPropertyValue(name).trim();
  const number = parseFloat(value) || 0;
  return value.endsWith("rem") ? number * parseFloat(getComputedStyle(root).fontSize) : number;
}

/** Courbe cubic-bezier(x1, y1, x2, y2) lue dans un token CSS : progression (0 à 1) selon le temps (0 à 1). */
function cssEasing(name: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name);
  const match = value.match(/cubic-bezier\(([^)]+)\)/);
  if (!match) return (t: number) => t;
  const [x1, y1, x2, y2] = match[1].split(",").map(Number);
  const at = (a: number, b: number, t: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
  return (time: number) => {
    // Paramètre de la courbe dont l'abscisse vaut time (dichotomie : la courbe est croissante en x).
    let low = 0;
    let high = 1;
    for (let i = 0; i < 20; i++) {
      const mid = (low + high) / 2;
      if (at(x1, x2, mid) < time) low = mid;
      else high = mid;
    }
    return at(y1, y2, (low + high) / 2);
  };
}

/**
 * Défilement de la page jusqu'à top, doux et court : --motion-duration-base, --motion-ease-out
 * (le défilement doux natif est trop long). Interrompu si l'utilisateur fait défiler ; mouvement réduit : direct.
 * target : position, ou fonction relue à chaque image (cible qui bouge pendant le défilement, ex. une ligne qui
 * s'agrandit au-dessus). Renvoie l'annulation.
 * options.interruptible (par défaut oui) : non, le geste de l'utilisateur ne coupe pas le défilement ;
 * options.onEnd : appelé à la fin (ou à l'annulation).
 */
export function quickScrollTo(
  target: number | (() => number),
  { interruptible = true, onEnd }: { interruptible?: boolean; onEnd?: () => void } = {},
) {
  const read = typeof target === "number" ? () => target : target;
  const from = window.scrollY;
  const duration = cssDuration("--motion-duration-base");
  if (Math.abs(read() - from) < 1 || duration <= 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo({ top: read(), behavior: "instant" });
    onEnd?.();
    return () => {};
  }
  const ease = cssEasing("--motion-ease-out");
  const start = performance.now();
  let frame = requestAnimationFrame(function step(now) {
    const t = Math.min(1, (now - start) / duration);
    window.scrollTo({ top: from + (read() - from) * ease(t), behavior: "instant" });
    if (t < 1) frame = requestAnimationFrame(step);
    else stop();
  });
  let stopped = false;
  const stop = () => {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(frame);
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
    onEnd?.();
  };
  if (interruptible) {
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
  }
  return stop;
}

export function collapseContent(
  content: HTMLElement,
  clipTop: number,
  done: () => void,
  finalScroll?: (height: number) => number | null,
) {
  const duration = cssDuration("--motion-duration-base");
  const box = content.getBoundingClientRect();
  const top = Math.max(box.top, clipTop);
  const bottom = Math.min(box.bottom, window.innerHeight);
  const height = bottom - top;
  if (height <= 0 || duration <= 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return done();
  const offset = top - box.top;
  const rest = box.bottom - bottom;
  /* Hauteur figée : le contenu ne doit plus changer de taille pendant le repli (ex. hauteurs liées à l'en-tête bloqué). */
  content.style.height = `${box.height}px`;
  content.style.overflow = "clip";
  content.style.marginTop = `${-offset}px`;
  content.style.marginBottom = `${-rest}px`;
  content.style.clipPath = `inset(${offset}px 0 ${rest}px 0)`;
  window.scrollTo({ top: window.scrollY + content.getBoundingClientRect().top + offset - top, behavior: "instant" });
  const easing = getComputedStyle(document.documentElement).getPropertyValue("--motion-ease-out").trim() || "ease-out";
  const animation = content.animate(
    [
      { marginBottom: `${-rest}px`, clipPath: `inset(${offset}px 0 ${rest}px 0)`, opacity: 1 },
      { marginBottom: `${-(rest + height)}px`, clipPath: `inset(${offset}px 0 ${rest + height}px 0)`, opacity: 0 },
    ],
    { duration, easing, fill: "forwards" },
  );
  animation.onfinish = done;
  const end = finalScroll?.(height);
  if (end !== null && end !== undefined) quickScrollTo(end);
}

/** Durée lue dans un token CSS, en ms (le CSS compilé peut l'écrire en secondes, ex. « .3s »). */
function cssDuration(name: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value.endsWith("ms") ? parseFloat(value) : (parseFloat(value) || 0) * 1000;
}

/**
 * Page ouverte (desktop) qui glisse vers la page 01 de l'étape suivante (« suivante » cliqué) :
 * même mouvement que l'introduction vers sa page 01 (remontée lente sur --methode-pull-delay, puis glisse
 * sur --motion-duration-base), sans attendre la molette. La page ouverte reste montée (sa position de lecture
 * est gardée pendant la glisse) ; la page d'arrivée est ajoutée dessous le temps du mouvement.
 */
function PageGlide({
  children,
  nextPage,
  onLand,
}: {
  children: ReactNode;
  nextPage: MethodePageContent | null;
  onLand: () => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const land = useRef(onLand);
  useEffect(() => {
    land.current = onLand;
  });

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const move = (value: string, duration: string | null) => {
      track.style.transition = duration ? `transform ${duration} var(--motion-ease-out)` : "none";
      track.style.transform = value;
    };
    if (!nextPage) return move("", null);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return land.current();
    let landing = false;
    const onEnd = (event: TransitionEvent) => {
      if (event.target !== track) return;
      if (landing) return land.current();
      landing = true;
      move("translateY(-100%)", "var(--motion-duration-base)");
    };
    /* Remontée lente : un cran de molette (100, plafond de l'introduction) réduit par la résistance.
       Lecture de la mise en page d'abord, pour que la transition parte bien de la position de départ. */
    void track.offsetHeight;
    move(`translateY(${-100 * cssNumber("--methode-pull-resistance")}px)`, "var(--methode-pull-delay)");
    track.addEventListener("transitionend", onEnd);
    return () => track.removeEventListener("transitionend", onEnd);
  }, [nextPage]);

  return (
    <div className="relative size-full overflow-hidden">
      <span aria-hidden className="absolute inset-x-0 top-0 z-1 block border-t border-shape-neutral-black" />
      <div ref={trackRef} className="flex size-full flex-col">
        <div className="size-full shrink-0">{children}</div>
        {nextPage && (
          <div aria-hidden inert className="pointer-events-none size-full shrink-0">
            <MethodePage content={nextPage} />
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Introduction d'une étape (desktop) qui s'étire vers la page 01 quand on continue de défiler vers le bas.
 * Défilement capturé tant qu'on tire vers le bas ou que l'introduction est déjà étirée.
 * Le déplacement est appliqué directement au style (suit la molette sans rendu React).
 */
function IntroPull({
  intro,
  nextPage,
  onLand,
}: {
  intro: MethodeIntroContent;
  nextPage: MethodePageContent | null;
  onLand: () => void;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const land = useRef(onLand);
  useEffect(() => {
    land.current = onLand;
  });

  useEffect(() => {
    const frame = frameRef.current;
    const track = trackRef.current;
    if (!frame || !track || !nextPage) return;
    let pull = 0;
    let landing = false;
    /* Durée de la transition : remontée lente (résistance), puis glisse et retour à --motion-duration-base. */
    const move = (value: string, duration: string | null) => {
      track.style.transition = duration ? `transform ${duration} var(--motion-ease-out)` : "none";
      track.style.transform = value;
    };
    const onEnd = (event: TransitionEvent) => {
      if (event.target !== track) return;
      if (landing) return land.current();
      /* Fin de la remontée : glisse jusqu'à la page 01, sans attendre d'autre cran. */
      if (pull > 0) {
        landing = true;
        move("translateY(-100%)", "var(--motion-duration-base)");
      }
    };
    const onWheel = (event: WheelEvent) => {
      if (landing) return event.preventDefault();
      /* Remonter pendant la remontée : l'introduction revient et rien ne se passe. */
      if (event.deltaY <= 0) {
        if (pull === 0) return;
        event.preventDefault();
        pull = 0;
        return move("translateY(0)", "var(--motion-duration-base)");
      }
      event.preventDefault();
      if (pull > 0) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        landing = true;
        return land.current();
      }
      /* Premier cran : remontée lente (un cran de molette, 100 au plus, réduit par la résistance). */
      pull = Math.min(event.deltaY, 100) * cssNumber("--methode-pull-resistance");
      move(`translateY(${-pull}px)`, "var(--methode-pull-delay)");
    };
    frame.addEventListener("wheel", onWheel, { passive: false });
    track.addEventListener("transitionend", onEnd);
    return () => {
      frame.removeEventListener("wheel", onWheel);
      track.removeEventListener("transitionend", onEnd);
    };
  }, [nextPage]);

  return (
    <div ref={frameRef} className="relative size-full overflow-hidden">
      {/* Trait du haut fixe pendant la glisse, sous les boutons « précédente » et « suivante » (demande de l'utilisateur) :
          les traits de l'introduction et de la page passent dessous. */}
      <span aria-hidden className="absolute inset-x-0 top-0 z-1 block border-t border-shape-neutral-black" />
      <div ref={trackRef} className="flex size-full flex-col">
        <div className="size-full shrink-0">
          <MethodeIntro content={intro} />
        </div>
        {nextPage && (
          <div aria-hidden inert className="pointer-events-none size-full shrink-0">
            <MethodePage content={nextPage} />
          </div>
        )}
      </div>
    </div>
  );
}
