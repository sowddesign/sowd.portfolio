"use client";

import { StepSwap } from "@/components/ui/Methode/StepSwap";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useCursorLabel } from "@/components/ui/CursorLabel";
import { IconButton } from "@/components/ui/IconButton";
import { projectQuery, useMediaQuery } from "@/components/ui/use-media-query";
import { TextualButton } from "@/components/ui/TextualButton";
import { collapseContent, cssPx, quickScrollTo } from "@/components/ui/Methode/MethodeContainer";
import { PhotosViewer } from "@/components/ui/PhotosViewer";
import { commun, flashInvaders as t } from "@/content/texts";

/*
 * Médias interactifs de la page d'essai FlashinvadersBis (Figma « body/projetDescription », fichier content, node 6412:6049).
 * Comportements tirés des annotations Figma et des réponses de l'utilisateur :
 *   - ScrollZoom (entretiens) : l'image reste à spacing/lg du haut de l'écran (sous l'en-tête du site) pendant le
 *     défilement, jusqu'en bas de son bloc ; elle grossit vers son centre de ×1 à --project-flash-zoom-max (×1,5)
 *     au fil du défilement. Mouvement réduit : pas de zoom.
 *   - AuditScreens : carrousel d'écrans de l'application, à la hauteur du bloc (donnée par le texte), même animation que le carrousel photos (PhotosViewer),
 *     chevrons iconButton tertiary white (Figma), image entière (Figma « Fit ») ; écrans dans l'ordre des onglets de
 *     l'application, départ sur le scan (Flash) : à gauche les onglets de gauche, à droite ceux de droite (en boucle).
 *   - BenchmarkZoom (essai, demande de l'utilisateur) : image entière, à spacing/lg des bords du bloc (trait et bord de page) ; au survol (ou focus)
 *     d'un écran, l'écran part de sa place et glisse au centre sur toute la hauteur, le fond se floute
 *     (--methode-zoom-blur), en --motion-duration-base / --motion-ease-out ; survoler un autre écran le montre à la place ;
 *     il revient à sa place quand le pointeur quitte l'image.
 *   - StepNav : boutons « précédente » / « suivante » de l'en-tête de phase, identiques à ceux de la méthode
 *     (MethodeContainer : textualButton tertiary, curseur « Étape : » + nom de l'étape visée, désactivé aux extrémités),
 *     couleurs inversées pour le fond noir (color="white"). Sans action pour l'instant (demande de l'utilisateur).
 */

/** En-tête de phase bloqué en haut de l'écran, sous l'en-tête du site (demande de l'utilisateur), fond noir et trait
    dessous ; sa hauteur est publiée dans --project-flash-step-height (sur la racine) pour placer l'image des entretiens dessous. */
export function StickyStep({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const root = document.documentElement;
    const publish = () =>
      root.style.setProperty(
        "--project-flash-step-height",
        `${el.offsetHeight}px`,
      );
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(el);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--project-flash-step-height");
    };
  }, []);
  return (
    <div
      ref={ref}
      className="sticky top-(--page-header-height) z-1 flex w-full flex-col bg-background-neutral-black"
    >
      {children}
      <span
        aria-hidden
        className="w-full shrink-0 border-t border-shape-neutral-white"
      />
    </div>
  );
}

/** Boutons « précédente » / « suivante » ; previous / next : nom de la phase visée, absent aux extrémités. */
export function StepNav({
  previous,
  next,
  onPrevious,
  onNext,
}: {
  previous?: string;
  next?: string;
  onPrevious?: () => void;
  onNext?: () => void;
}) {
  const prevCursor = useCursorLabel(
    previous ? `${commun.curseur_methode_etape} ${previous}` : undefined,
  );
  const nextCursor = useCursorLabel(
    next ? `${commun.curseur_methode_etape} ${next}` : undefined,
  );
  return (
    <>
      {/* Boutons à la largeur de leur contenu (Figma : Hug). */}
      <div
        className={`shrink-0 ${prevCursor.className}`}
        {...prevCursor.handlers}
      >
        {prevCursor.node}
        {previous ? (
          <TextualButton
            variant="tertiary"
            color="white"
            icon="ArrowLeft"
            onClick={onPrevious}
          >
            {commun.methode_precedente}
          </TextualButton>
        ) : (
          <TextualButton
            variant="tertiary"
            color="white"
            icon="ArrowLeft"
            disabled
          >
            {commun.methode_precedente}
          </TextualButton>
        )}
      </div>
      <div
        className={`shrink-0 ${nextCursor.className}`}
        {...nextCursor.handlers}
      >
        {nextCursor.node}
        {next ? (
          <TextualButton
            variant="tertiary"
            color="white"
            icon="ArrowRight"
            iconPosition="right"
            onClick={onNext}
          >
            {commun.methode_suivante}
          </TextualButton>
        ) : (
          <TextualButton
            variant="tertiary"
            color="white"
            icon="ArrowRight"
            iconPosition="right"
            disabled
          >
            {commun.methode_suivante}
          </TextualButton>
        )}
      </div>
    </>
  );
}

/** methode : nom de l'introduction de l'étape dans la méthode (content/methode/intros/<methode>.md).
    blocks : nombre de titres de bloc numérotés (BlockNumber) de la phase ; en mobile, les phases repliées ne sont pas
    affichées, ce nombre garde la suite des numéros « 01 | » juste (à mettre à jour si on ajoute ou retire un bloc). */
export type Phase = {
  title: string;
  number: string;
  subtitle: string;
  methode: string;
  blocks: number;
  content: ReactNode;
};

/** En-tête de phase (Figma « Desktop Step Header ») : même construction que l'en-tête de la méthode (MethodeContainer),
    description, titre et numéro à gauche ; boutons à droite. */
function StepHeader({ phase, nav }: { phase: Phase; nav: ReactNode }) {
  return (
    <div className="flex w-full items-end">
      <div className="flex min-w-0 flex-1 items-center justify-between self-stretch px-lg py-sm">
        <div className="flex flex-col justify-end self-stretch py-sm">
          <p className="type-swiss-regular whitespace-nowrap">
            <StepSwap step={phase.title}>{phase.subtitle}</StepSwap>
          </p>
        </div>
        {/* Changement de phase au défilement : textes qui réapparaissent (StepSwap, demande de l'utilisateur). */}
        <div className="flex items-start">
          <h2 className="type-h3 whitespace-nowrap">
            <StepSwap step={phase.title} index={1}>{phase.title}</StepSwap>
          </h2>
          <p className="type-swiss-small-regular whitespace-nowrap">
            <StepSwap step={phase.title} index={2}>{phase.number}</StepSwap>
          </p>
        </div>
      </div>
      <div className="flex min-w-0 flex-1 items-end gap-sm self-stretch px-lg py-sm">
        {nav}
      </div>
    </div>
  );
}

/* Phase en cours dans l'adresse (#decouvrir, #definir…, demande de l'utilisateur) : au rechargement ou au passage
   mobile ↔ desktop, la lecture reprend au début de cette phase. Remplacée sans nouvelle entrée d'historique. */
const phaseId = (title: string) =>
  title.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
const phaseFromUrl = (phases: Phase[]) => {
  const id = decodeURIComponent(window.location.hash.slice(1));
  return id ? phases.findIndex((phase) => phaseId(phase.title) === id) : -1;
};
const phaseToUrl = (phase: Phase) => {
  const hash = `#${phaseId(phase.title)}`;
  if (window.location.hash !== hash) window.history.replaceState(window.history.state, "", hash);
};

/** Desktop : phases à la suite, en un seul défilement (demande de l'utilisateur) ; l'en-tête bloqué montre la phase dont
    le premier bloc a passé le milieu de l'écran. « suivante » / « précédente » sautent au début de la phase voisine,
    sans animation. upcoming : nom de la phase après la dernière (bouton sans action, pas encore intégrée). */
export function Phases({ phases, upcoming }: { phases: Phase[]; upcoming?: string }) {
  const desktop = useMediaQuery(projectQuery);
  return desktop ? <PhasesDesktop phases={phases} upcoming={upcoming} /> : <PhasesMobile phases={phases} />;
}

/** Mobile : phases en accordéon, comme la méthode de l'accueil en mobile (MethodeContainerMobile, demande de
    l'utilisateur) : titre H3 et numéro, description dessous, iconButton tertiary Plus / X (white sur fond noir),
    trait sous chaque ligne. Phase ouverte : ses blocs, sans encart (demande de l'utilisateur).
    Arrivé en bas d'une phase ouverte, la suivante s'ouvre dessous pour continuer le défilement (demande de l'utilisateur) ;
    les phases déjà ouvertes le restent. Toucher une ligne n'ouvre ou ne ferme que sa phase. */
function PhasesMobile({ phases }: { phases: Phase[] }) {
  /* Première phase (Découvrir) ouverte à l'arrivée (demande de l'utilisateur). */
  const [open, setOpen] = useState<number[]>([0]);
  /* Phase de l'adresse : ouverte à l'arrivée, puis la page se place sur sa ligne, sous l'en-tête du site. */
  const restore = useRef<number | null>(null);
  useEffect(() => {
    const index = phaseFromUrl(phases);
    if (index < 0) return;
    restore.current = index;
    const frame = requestAnimationFrame(() => setOpen([index]));
    return () => cancelAnimationFrame(frame);
  }, [phases]);
  useEffect(() => {
    const index = restore.current;
    const mark = index === null ? null : marks.current[index];
    if (!mark) return;
    restore.current = null;
    window.scrollTo({ top: mark.getBoundingClientRect().top + window.scrollY - cssPx("--page-header-height"), behavior: "instant" });
  }, [open]);
  /* Phase refermée, défilement doux et court comme la méthode (quickScrollTo, demandes de l'utilisateur) :
     - toutes les phases fermées : leurs lignes toutes visibles, la dernière (« Livrer ») calée en bas de l'écran
       (sinon on arrive sur le haut de la page) ;
     - une autre phase encore ouverte : retour à la ligne refermée, sous l'en-tête du site.
     Lignes déjà à l'écran : pas de défilement. */
  const closed = useRef<number | null>(null);
  /* Position à l'écran de la ligne refermée, juste avant la fermeture. */
  const closedTop = useRef(0);
  /* Repli en cours : un second clic est ignoré. */
  const closing = useRef(false);
  const toggle = (index: number) => {
    if (!open.includes(index)) {
      setOpen((current) => [...current, index]);
      return;
    }
    if (closing.current) return;
    const row = rows.current[index];
    const content = row?.nextElementSibling;
    const close = () => {
      closing.current = false;
      closed.current = index;
      closedTop.current = row?.getBoundingClientRect().top ?? 0;
      setOpen((current) => current.filter((i) => i !== index));
    };
    if (!row || !(content instanceof HTMLElement)) return close();
    closing.current = true;
    const header = cssPx("--page-header-height");
    collapseContent(content, Math.max(header, row.getBoundingClientRect().bottom), close, (height) => {
      /* Dernière phase refermée : les 4 lignes visibles, « Livrer » calée en bas (même règle qu'après la fermeture). */
      const first = marks.current[0];
      const last = rows.current[phases.length - 1];
      if (open.length > 1 || !first || !last) return null;
      const gap = cssPx("--spacing-lg");
      /* Sous-titre de la ligne bloquée, replié : il se redéplie après la fermeture, la cible en tient compte. */
      const fold = row.querySelector<HTMLElement>("[data-subtitle]");
      const unfold = fold ? (fold.firstElementChild as HTMLElement).scrollHeight - fold.offsetHeight : 0;
      const bottom = last.getBoundingClientRect().bottom - (index < phases.length - 1 ? height : 0) + unfold;
      if (first.getBoundingClientRect().top >= header && bottom + gap <= window.innerHeight) return null;
      return window.scrollY + bottom + gap - window.innerHeight;
    });
  };
  useLayoutEffect(() => {
    const index = closed.current;
    closed.current = null;
    if (index === null) return;
    /* Avant l'affichage : la ligne refermée garde sa place à l'écran (sinon le contenu retiré fait sauter la page,
       qui semble descendre puis remonter) ; le défilement doux part ensuite de là (demande de l'utilisateur). */
    const row = rows.current[index];
    if (row) window.scrollTo({ top: window.scrollY + row.getBoundingClientRect().top - closedTop.current, behavior: "instant" });
    const header =
      parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--page-header-height")) || 0;
    const first = marks.current[0];
    const last = rows.current[phases.length - 1];
    if (open.length === 0 && first && last) {
      const top = first.getBoundingClientRect().top;
      const bottom = last.getBoundingClientRect().bottom;
      /* Marge spacing/lg sous « Livrer » (demande de l'utilisateur). Cible relue à chaque image : la ligne qui était
         bloquée reprend son sous-titre pendant le défilement. */
      const gap = cssPx("--spacing-lg");
      if (top >= header && bottom + gap <= window.innerHeight) return;
      const target = () => last.getBoundingClientRect().bottom + gap + window.scrollY - window.innerHeight;
      let stop = quickScrollTo(target);
      /* Le sous-titre peut finir de se déplier après le défilement : recalage à la fin de sa transition. */
      const section = first.parentElement?.parentElement;
      const settle = (event: TransitionEvent) => {
        if (event.propertyName !== "grid-template-rows") return;
        section?.removeEventListener("transitionend", settle);
        if (Math.abs(target() - window.scrollY) > 1) stop = quickScrollTo(target);
      };
      section?.addEventListener("transitionend", settle);
      return () => {
        stop();
        section?.removeEventListener("transitionend", settle);
      };
    }
    const mark = marks.current[index];
    if (!mark) return;
    const top = mark.getBoundingClientRect().top + window.scrollY - header;
    if (top < window.scrollY) return quickScrollTo(top);
  }, [open, phases.length]);

  /* Repère en bas de chaque phase ouverte : visible à l'écran → la phase suivante s'ouvre, une seule fois par phase
     (une phase refermée à la main ne se rouvre pas d'elle-même). */
  const ends = useRef<(HTMLDivElement | null)[]>([]);
  const triggered = useRef(new Set<number>());
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const index = Number((entry.target as HTMLElement).dataset.phase);
        if (!entry.isIntersecting || triggered.current.has(index)) return;
        triggered.current.add(index);
        const next = index + 1;
        if (next < phases.length) setOpen((current) => (current.includes(next) ? current : [...current, next]));
      });
    });
    ends.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [open, phases.length]);

  /* En-tête de la phase ouverte bloqué sous l'en-tête du site (demande de l'utilisateur). Une fois bloqué, il se réduit :
     le sous-titre s'efface en fondu pendant que sa hauteur se replie, en --motion-duration-base / --motion-ease-out
     (choix de l'utilisateur). Repère juste au-dessus de chaque ligne : passé sous l'en-tête du site → ligne bloquée.
     La hauteur de la ligne bloquée est publiée dans --project-flash-step-height, comme en desktop (StickyStep). */
  const marks = useRef<(HTMLDivElement | null)[]>([]);
  const rows = useRef<(HTMLDivElement | null)[]>([]);
  const [stuck, setStuck] = useState<number | null>(null);
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const header =
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--page-header-height")) || 0;
      const next = open.findLast((i) => {
        const mark = marks.current[i];
        const row = rows.current[i];
        return mark && row && mark.getBoundingClientRect().top < header && row.parentElement!.getBoundingClientRect().bottom > header + row.offsetHeight;
      });
      setStuck(next ?? null);
    };
    const onScroll = () => void (frame ||= requestAnimationFrame(check));
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [open]);
  /* Hauteur publiée : celle d'une ligne bloquée (sous-titre replié), dès qu'une phase est ouverte, qu'une ligne soit
     bloquée ou non. Elle ne dépend plus du blocage : les carrousels à la hauteur visible (--project-flash-visible-height)
     changeaient de taille quand une ligne se bloquait, ce qui la débloquait, et la page bouclait entre deux phases
     (bug signalé par l'utilisateur). */
  /* Adresse : la phase dont la ligne est bloquée (celle qu'on lit). */
  useEffect(() => {
    if (stuck !== null && phases[stuck]) phaseToUrl(phases[stuck]);
  }, [stuck, phases]);
  const firstOpen = open.length ? Math.min(...open) : null;
  useEffect(() => {
    const root = document.documentElement;
    const row = firstOpen === null ? null : rows.current[firstOpen];
    if (!row) {
      root.style.removeProperty("--project-flash-step-height");
      return;
    }
    const fold = row.querySelector<HTMLElement>("[data-subtitle]");
    const publish = () =>
      root.style.setProperty("--project-flash-step-height", `${row.offsetHeight - (fold?.offsetHeight ?? 0)}px`);
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(row);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--project-flash-step-height");
    };
  }, [firstOpen]);

  return (
    /* Mobile : première ligne collée au trait du contexte (demande de l'utilisateur ; desktop : spacing/xxl). */
    <section className="flex w-full flex-col">
      {phases.map((phase, i) => {
        const isOpen = open.includes(i);
        const reduced = stuck === i;
        return (
          <div key={phase.title} className="flex flex-col">
            <div aria-hidden ref={(el) => void (marks.current[i] = el)} />
            <div
              ref={(el) => void (rows.current[i] = el)}
              className={isOpen ? "sticky top-(--page-header-height,0px) z-1 bg-background-neutral-black" : ""}
            >
              <div className="flex cursor-pointer items-center gap-md px-md" onClick={() => toggle(i)}>
                <div className="flex min-w-0 flex-1 flex-col py-sm">
                  <div className="flex items-start">
                    <h2 className="type-h3 whitespace-nowrap">{phase.title}</h2>
                    <p className="type-swiss-small-regular whitespace-nowrap">{phase.number}</p>
                  </div>
                  {/* Écart spacing/xs dans la partie repliée, pour qu'il disparaisse avec le sous-titre. */}
                  <div
                    data-subtitle
                    className={`grid transition-[grid-template-rows,opacity] duration-(--motion-duration-base) ease-(--motion-ease-out) motion-reduce:transition-none ${
                      reduced ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="type-swiss-regular pt-xs">{phase.subtitle}</p>
                    </div>
                  </div>
                </div>
                <IconButton
                  icon="Plus"
                  turned={isOpen}
                  label={`${isOpen ? commun.methode_fermer : commun.methode_ouvrir} ${phase.title}`}
                  cursorLabel={null}
                  variant="tertiary"
                  color="white"
                  aria-expanded={isOpen}
                  onClick={(event) => {
                    event.stopPropagation();
                    toggle(i);
                  }}
                />
              </div>
              <span aria-hidden className="block w-full shrink-0 border-t border-shape-neutral-white" />
            </div>
            {isOpen && (
              <div
                className="flex w-full flex-col"
                style={{ counterSet: `project-block ${phases.slice(0, i).reduce((sum, p) => sum + p.blocks, 0)}` }}
              >
                {phase.content}
                {/* Pas d'encart en mobile (demande de l'utilisateur) : un trait ferme la phase. */}
                <span aria-hidden className="w-full shrink-0 border-t border-shape-neutral-white" />
                <div aria-hidden data-phase={i} ref={(el) => void (ends.current[i] = el)} />
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}

/** Séparation entre deux phases (Figma 6492:12128) : trait, motif du pied de page tout en brand, trait ; 80 px en tout
    (Figma, sans variable : demande de l'utilisateur). Motif fixe, sans survol : image PNG répétée (demande de
    l'utilisateur), tirée des tracés du motif (LogoPattern) à l'échelle Figma 0,17, logo centré au milieu de la bande ;
    une tuile = 8 logos × 2 rangées, soit 522,974 × 109,704 px. */
const SEPARATOR_TILE = { backgroundImage: "url(/projects/commun/motif-phases.png)", backgroundSize: "522.974px 109.704px" };

function PhaseSeparator() {
  return (
    <div aria-hidden className="flex h-(--p-number-80) w-full shrink-0 flex-col">
      <span className="w-full shrink-0 border-t border-shape-neutral-white" />
      <div className="min-h-0 flex-1 bg-center bg-repeat" style={SEPARATOR_TILE} />
      <span className="w-full shrink-0 border-t border-shape-neutral-white" />
    </div>
  );
}

function PhasesDesktop({ phases, upcoming }: { phases: Phase[]; upcoming?: string }) {
  const [index, setIndex] = useState(0);
  /* Repère au début de chaque phase, juste avant son premier bloc. */
  const starts = useRef<(HTMLDivElement | null)[]>([]);
  const phase = phases[index];

  /* Défilement qui place le début de la phase sous l'en-tête du site et l'en-tête de phase bloqués. */
  const topOf = (i: number) => {
    const el = starts.current[i];
    if (!el) return null;
    return el.getBoundingClientRect().top + window.scrollY - cssPx("--page-header-height") - cssPx("--project-flash-step-height");
  };

  /* Phase en cours : la dernière dont le début a passé le milieu de l'écran (la première avant cela). L'adresse suit
     la phase dès que l'en-tête de phase est bloqué. */
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const middle = window.innerHeight / 2;
      let current = 0;
      starts.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= middle) current = i;
      });
      setIndex(current);
      const first = topOf(0);
      if (first !== null && window.scrollY >= first - 1 && phases[current]) phaseToUrl(phases[current]);
    };
    const onScroll = () => void (frame ||= requestAnimationFrame(check));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [phases]);

  const go = (next: number) => {
    const top = topOf(next);
    if (top === null) return;
    setIndex(next);
    window.scrollTo({ top, behavior: "instant" });
  };

  /* Phase de l'adresse : la page se place au début de la phase à l'arrivée. */
  useEffect(() => {
    const next = phaseFromUrl(phases);
    if (next < 0) return;
    const frame = requestAnimationFrame(() => {
      const top = topOf(next);
      if (top === null) return;
      setIndex(next);
      window.scrollTo({ top, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [phases]);

  return (
    <section className="flex w-full flex-col pt-xxl">
      <StickyStep>
        <StepHeader
          phase={phase}
          nav={
            <StepNav
              previous={phases[index - 1]?.title}
              next={phases[index + 1]?.title ?? upcoming}
              onPrevious={index > 0 ? () => go(index - 1) : undefined}
              onNext={index < phases.length - 1 ? () => go(index + 1) : undefined}
            />
          }
        />
      </StickyStep>
      {/* Phases à la suite ; entre deux phases, bande du motif (Figma 6492:12128), trait avant le pied de page. */}
      {phases.map((item, i) => (
        <div key={item.title} className="flex w-full flex-col">
          {i > 0 && <PhaseSeparator />}
          <div aria-hidden ref={(el) => void (starts.current[i] = el)} />
          {item.content}
        </div>
      ))}
      <span aria-hidden className="w-full shrink-0 border-t border-shape-neutral-white" />
    </section>
  );
}

/** Image qui reste en place pendant le défilement de son bloc et s'en rapproche (zoom vers le centre). */
export function ScrollZoom({ children, className = "" }: { children: ReactNode; className?: string }) {
  const column = useRef<HTMLDivElement>(null);
  const sticky = useRef<HTMLDivElement>(null);
  const zoomed = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const col = column.current;
    const box = sticky.current;
    const inner = zoomed.current;
    if (!col || !box || !inner) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia(projectQuery);
    let frame = 0;

    const update = () => {
      frame = 0;
      if (reduce.matches) {
        inner.style.removeProperty("--zoom-progress");
        return;
      }
      // Mobile (demande de l'utilisateur) : le zoom commence dès que l'image entre à l'écran (son haut au bas de
      // l'écran) et atteint son maximum quand son centre arrive au milieu de l'écran.
      if (!wide.matches) {
        const r = box.getBoundingClientRect();
        const vh = window.innerHeight;
        const distance = (vh + r.height) / 2;
        const progress = Math.min(1, Math.max(0, (vh - r.top) / distance));
        inner.style.setProperty("--zoom-progress", String(progress));
        return;
      }
      const style = getComputedStyle(col);
      const rect = col.getBoundingClientRect();
      const top = rect.top + parseFloat(style.paddingTop);
      const travel =
        rect.height -
        parseFloat(style.paddingTop) -
        parseFloat(style.paddingBottom) -
        box.offsetHeight;
      const stickyTop = parseFloat(getComputedStyle(box).top) || 0;
      const progress =
        travel > 0 ? Math.min(1, Math.max(0, (stickyTop - top) / travel)) : 0;
      inner.style.setProperty("--zoom-progress", String(progress));
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    reduce.addEventListener("change", request);
    wide.addEventListener("change", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      reduce.removeEventListener("change", request);
      wide.removeEventListener("change", request);
    };
  }, []);

  return (
    <div
      ref={column}
      className="flex min-w-0 flex-1 flex-col self-stretch py-xl project-desktop:py-xxl"
    >
      <div
        ref={sticky}
        className={`sticky top-(--project-flash-sticky-top) w-full overflow-hidden rounded-xs ${className}`}
      >
        <div
          ref={zoomed}
          className="origin-center scale-[calc(1+(var(--project-flash-zoom-max)-1)*var(--zoom-progress,0))]"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

/** Arborescence en mobile : une ligne par page (pastille de sa couleur, nom en body/accentuation, iconButton tertiary
    white Plus / X comme les phases), la première ouverte au départ, chacune s'ouvre seule ; post-it de la page sur 2 colonnes
    (écart spacing/sm), texte seul (captionText/small/regular), trait sous chaque ligne. */
export function ArborescenceMobile({
  groups,
  className = "",
}: {
  groups: { page: string; nom: string; color: string; items: { key: string; text: ReactNode }[] }[];
  className?: string;
}) {
  // Première page (Flash) ouverte au départ (demande de l'utilisateur).
  const [open, setOpen] = useState<string[]>(groups.slice(0, 1).map((g) => g.page));
  const toggle = (page: string) =>
    setOpen((current) => (current.includes(page) ? current.filter((p) => p !== page) : [...current, page]));
  return (
    <div className={`flex flex-col ${className}`}>
      {groups.map(({ page, nom, color, items }, i) => {
        const isOpen = open.includes(page);
        // Ni marge au-dessus de la première ligne ni sous la dernière : l'écart du bloc suffit (demande de l'utilisateur).
        const last = i === groups.length - 1;
        return (
          <div key={page} className="flex flex-col">
            {/* Pas de trait au-dessus de la première ligne : la barre du titre de bloc en tient lieu (demande de l'utilisateur). */}
            {i > 0 && <span aria-hidden className="w-full shrink-0 border-t border-shape-neutral-white" />}
            <div
              className={`flex cursor-pointer items-center gap-md py-sm ${i === 0 ? "pt-none" : ""} ${last && !isOpen ? "pb-none" : ""}`}
              onClick={() => toggle(page)}
            >
              <div className="flex min-w-0 flex-1 items-center gap-xs">
                <span aria-hidden className={`block h-(--icon-md) w-(--icon-md) shrink-0 rounded-xs ${color}`} />
                <p className="type-body-accentuation">{nom}</p>
              </div>
              <IconButton
                icon="Plus"
                turned={isOpen}
                label={`${isOpen ? commun.methode_fermer : commun.methode_ouvrir} ${nom}`}
                cursorLabel={null}
                variant="tertiary"
                color="white"
                aria-expanded={isOpen}
                onClick={(event) => {
                  event.stopPropagation();
                  toggle(page);
                }}
              />
            </div>
            {isOpen && (
              <div className={`grid grid-cols-2 gap-sm ${last ? "" : "pb-lg"}`}>
                {items.map(({ key, text }) => (
                  <p key={key} className={`type-caption-small-regular rounded-xs p-xs text-pretty ${color}`}>
                    {text}
                  </p>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/** Carrousel des écrans de l'application (audit). */
export function AuditScreens() {
  const screens = t.audit_ecrans.map((file) => ({
    src: `/projects/flashinvaders/${file}`,
    description: t.audit_ecran_description,
    buttonColor: "white" as const,
  }));
  const start = t.audit_ecrans.indexOf(t.audit_ecran_depart);
  if (start === -1)
    throw new Error(
      `content/projects/flashinvaders/page.md : « audit_ecran_depart » (${t.audit_ecran_depart}) n'est pas dans « audit_ecrans ».`,
    );
  return (
    <div className="flex size-full items-center">
      {/* Pas plus haut que la place visible sous les en-têtes bloqués (demande de l'utilisateur), centré dans le bloc. */}
      <div className="h-(--project-flash-visible-height) w-full overflow-clip rounded-xs project-desktop:h-full project-desktop:max-h-(--project-flash-visible-height)">
        <PhotosViewer
          photos={screens}
          start={start}
          fit="contain"
          screenEffect={false}
          adaptiveButtons
          sizes="(width > 1300px) 50vw, 100vw"
          labels={{
            previous: t.audit_ecran_precedent,
            next: t.audit_ecran_suivant,
            cursorPrevious: t.curseur_audit_ecran_precedent,
            cursorNext: t.curseur_audit_ecran_suivant,
          }}
        />
      </div>
    </div>
  );
}

/** Carrousel des images du design system (Développer) : même carrousel que l'audit (PhotosViewer, chevrons
    iconButton tertiary white, image entière), dans un cadre aux proportions de l'image Figma (671,5 × 377,72, 16:9). */
export function DesignSystemScreens() {
  const images = [1, 2, 3].map((i) => ({
    src: `/projects/flashinvaders/design-system-${i}.webp`,
    description: t.design_system_image_description,
    buttonColor: "white" as const,
  }));
  return (
    <div className="aspect-(--project-flash-design-system-ratio) w-full overflow-clip rounded-xs">
      <PhotosViewer
        photos={images}
        fit="contain"
        quality={90}
        screenEffect={false}
        adaptiveButtons
        sizes="(width > 1300px) 50vw, 100vw"
        labels={{
          previous: t.design_system_image_precedente,
          next: t.design_system_image_suivante,
          cursorPrevious: t.curseur_design_system_precedente,
          cursorNext: t.curseur_design_system_suivante,
        }}
      />
    </div>
  );
}

/* Benchmark : image des quatre écrans de Pokémon GO (1920 × 969) ; chaque écran mesure 345 × 738 px, en haut à 188 px,
   à gauche à 96, 557, 1018 et 1476 px (mesures déjà utilisées par la page Flash Invaders). */
const BENCHMARK = {
  width: 1920,
  height: 969,
  screenWidth: 345,
  screenHeight: 738,
  top: 188,
  lefts: [96, 557, 1018, 1476],
};

/** Position et taille d'un écran dans le cadre de l'image (en % du cadre). */
function screenRect(left: number) {
  const b = BENCHMARK;
  return {
    left: `${(left / b.width) * 100}%`,
    top: `${(b.top / b.height) * 100}%`,
    width: `${(b.screenWidth / b.width) * 100}%`,
    height: `${(b.screenHeight / b.height) * 100}%`,
  };
}

/** Écran qui respire : forme exacte de l'écran du téléphone dans l'image (mesurée sur benchmark.webp, en px) :
 *  bord intérieur du cadre gris, 4 px à gauche de lefts, coins arrondis de 28 px. */
const PULSE = { dx: -4, top: 182, width: 353, height: 745, radius: 28 };

function pulseStyle(left: number) {
  const b = BENCHMARK;
  return {
    left: `${((left + PULSE.dx) / b.width) * 100}%`,
    top: `${(PULSE.top / b.height) * 100}%`,
    width: `${(PULSE.width / b.width) * 100}%`,
    height: `${(PULSE.height / b.height) * 100}%`,
    borderRadius: `${(PULSE.radius / PULSE.width) * 100}% / ${(PULSE.radius / PULSE.height) * 100}%`,
  };
}

/** Écran agrandi : toute la hauteur du cadre, centré. */
const centerWidth =
  (BENCHMARK.screenWidth / BENCHMARK.screenHeight) *
  (BENCHMARK.height / BENCHMARK.width) *
  100;
const centerRect = {
  left: `${(100 - centerWidth) / 2}%`,
  top: "0%",
  width: `${centerWidth}%`,
  height: "100%",
};

/** Image des quatre écrans ; au survol d'un écran, l'écran part de sa place et vient au centre, fond flouté (essai). */
export function BenchmarkZoom({ src }: { src: string }) {
  const b = BENCHMARK;
  /** Écran agrandi (null : aucun) ; shown : écran dont l'image est dans le calque, gardé pendant le retour. */
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(0);
  const frame = useRef(0);
  /** Un écran a déjà été survolé ou touché : l'écran qui respire revient moins souvent. */
  const touched = useRef(false);
  const cursor = useCursorLabel(open ? undefined : t.curseur_benchmark_zoom);

  const show = (i: number) => {
    cancelAnimationFrame(frame.current);
    touched.current = true;
    setShown(i);
    // Déjà ouvert : l'écran agrandi change sur place.
    if (open) return;
    // Le calque se place d'abord sur l'écran visé (invisible), puis part vers le centre à l'image suivante.
    frame.current = requestAnimationFrame(() => {
      frame.current = requestAnimationFrame(() => setOpen(true));
    });
  };
  const hide = () => {
    cancelAnimationFrame(frame.current);
    setOpen(false);
  };
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  /* Un écran à la fois respire, à tour de rôle (intervalle allongé une fois qu'un écran a été survolé ou touché). */
  const root = useRef<HTMLDivElement>(null);
  const [pulse, setPulse] = useState({ index: -1, count: 0 });
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const seconds = (name: string) => parseFloat(getComputedStyle(el).getPropertyValue(name)) * 1000;
    let timer = 0;
    const next = () => {
      setPulse((p) => ({ index: (p.index + 1) % b.lefts.length, count: p.count + 1 }));
      timer = window.setTimeout(
        next,
        seconds(touched.current ? "--project-flash-benchmark-pulse-interval-touched" : "--project-flash-benchmark-pulse-interval"),
      );
    };
    timer = window.setTimeout(next, seconds("--project-flash-benchmark-pulse-interval"));
    return () => window.clearTimeout(timer);
  }, [b.lefts.length]);

  const motion =
    "duration-(--motion-duration-base) ease-(--motion-ease-out) motion-reduce:transition-none";
  const rect = open ? centerRect : screenRect(b.lefts[shown]);

  return (
    /* Cadre à la taille de l'image, le plus grand possible dans la place disponible (requêtes de conteneur). */
    <div ref={root} className="@container-[size] flex size-full items-center justify-center">
      <div className="relative aspect-(--project-flash-benchmark-image-ratio) w-[min(100cqw,calc(100cqh*var(--project-flash-benchmark-image-ratio)))] overflow-hidden rounded-xs">
        <Image
          src={src}
          alt=""
          fill
          quality={90}
          sizes="(width > 1300px) 50vw, 100vw"
          className="object-cover"
        />
        {/* Écran qui respire, posé sur sa place dans l'image (relancé à chaque tour par sa clé). */}
        {!open && pulse.index >= 0 && (
          <div
            key={pulse.count}
            aria-hidden
            style={pulseStyle(b.lefts[pulse.index])}
            className="pointer-events-none absolute animate-benchmark-pulse overflow-hidden motion-reduce:hidden"
          >
            <div
              className="absolute"
              style={{
                width: `${(b.width / PULSE.width) * 100}%`,
                height: `${(b.height / PULSE.height) * 100}%`,
                left: `${(-(b.lefts[pulse.index] + PULSE.dx) / PULSE.width) * 100}%`,
                top: `${(-PULSE.top / PULSE.height) * 100}%`,
              }}
            >
              <Image src={src} alt="" fill quality={90} sizes="400vw" className="object-cover" />
            </div>
          </div>
        )}
        {/* Fond flouté pendant le zoom (même flou que l'agrandissement des images, --methode-zoom-blur). */}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-0 rounded-xs backdrop-blur-(--methode-zoom-blur) transition-opacity ${motion} ${open ? "opacity-100" : "opacity-0"}`}
        />
        {/* Zones de survol : un écran chacune. */}
        {/* Le zoom reste ouvert tant que le pointeur est sur l'image ; survoler un autre écran le montre à la place. */}
        <div
          className={`absolute inset-0 ${cursor.className}`}
          {...cursor.handlers}
          onMouseLeave={hide}
        >
          {cursor.node}
          {b.lefts.map((left, i) => (
            <button
              key={left}
              type="button"
              aria-label={`${t.benchmark_zoom} ${i + 1}`}
              onMouseEnter={() => show(i)}
              onFocus={() => show(i)}
              onBlur={hide}
              className="absolute"
              style={screenRect(left)}
            />
          ))}
        </div>
        {/* Écran agrandi : part de sa place dans l'image et glisse au centre ; au retour, revient à sa place puis disparaît. */}
        <div
          aria-hidden
          style={rect}
          className={`pointer-events-none absolute overflow-hidden rounded-xs transition-[left,top,width,height,opacity] ${motion} ${
            open ? "opacity-100" : "opacity-0 delay-(--motion-duration-base)"
          }`}
        >
          <div
            className="absolute"
            style={{
              width: `${(b.width / b.screenWidth) * 100}%`,
              height: `${(b.height / b.screenHeight) * 100}%`,
              left: `${(-b.lefts[shown] / b.screenWidth) * 100}%`,
              top: `${(-b.top / b.screenHeight) * 100}%`,
            }}
          >
            <Image
              src={src}
              alt=""
              fill
              quality={90}
              sizes="(width > 1300px) 140vw, 400vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
