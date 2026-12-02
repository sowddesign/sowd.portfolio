"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useCursorLabel } from "@/components/ui/CursorLabel";
import { TextualButton } from "@/components/ui/TextualButton";
import { methodeHref } from "@/components/ui/Methode/methode-href";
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

/** methode : nom de l'introduction de l'étape dans la méthode (content/methode/intros/<methode>.md) ;
    outro : texte de l'encart du bas. */
export type Phase = {
  title: string;
  number: string;
  subtitle: string;
  methode: string;
  outro: string;
  content: ReactNode;
};

/** Encart du bas de phase (Figma 6448:8711) : texte (captionText/italic) à gauche, trait vertical, puis deux boutons
    à droite (grille de 2 colonnes, écart spacing/lg). « Voir la méthode » ouvre l'introduction de l'étape dans la
    méthode de l'accueil (l'onglet de l'accueil déjà ouvert est réutilisé ; flèche droite : lien dans le site) ; « Voir l'étape suivante » passe à la phase
    suivante ; sur la dernière phase, « Retourner au début » ramène à la première (demande de l'utilisateur). */
function PhaseOutro({ phase, next }: { phase: Phase; next: { label: string; onClick: () => void } }) {
  return (
    <>
      {/* Trait plein au-dessus (demande de l'utilisateur) ; marges verticales spacing/lg. */}
      <span
        aria-hidden
        className="w-full shrink-0 border-t border-shape-neutral-white"
      />
      <div className="flex w-full gap-lg px-lg">
        <div className="flex min-w-0 flex-1 flex-col py-lg">
          <p className="type-caption-italic text-pretty text-text-neutral-white">
            {phase.outro}
          </p>
        </div>
        <span
          aria-hidden
          className="w-0 shrink-0 self-stretch border-l border-shape-neutral-white"
        />
        <div className="flex min-w-0 flex-1 py-lg">
          <div className="grid flex-1 grid-cols-2 gap-x-lg">
            <TextualButton
              variant="secondary"
              color="white"
              icon="ArrowRight"
              iconPosition="right"
              href={methodeHref(phase.methode)}
              newTab
            >
              {t.encart_methode}
            </TextualButton>
            <TextualButton
              variant="primary"
              color="white"
              icon="ArrowRight"
              iconPosition="right"
              onClick={next.onClick}
            >
              {next.label}
            </TextualButton>
          </div>
        </div>
      </div>
      {/* Trait pleine largeur entre l'encart et le pied de page (demande de l'utilisateur). */}
      <span
        aria-hidden
        className="w-full shrink-0 border-t border-shape-neutral-white"
      />
    </>
  );
}

/** En-tête de phase (Figma « Desktop Step Header ») : même construction que l'en-tête de la méthode (MethodeContainer),
    description, titre et numéro à gauche ; boutons à droite. */
function StepHeader({ phase, nav }: { phase: Phase; nav: ReactNode }) {
  return (
    <div className="flex w-full items-end">
      <div className="flex min-w-0 flex-1 items-center justify-between self-stretch px-lg py-sm">
        <div className="flex flex-col justify-end self-stretch py-sm">
          <p className="type-swiss-regular whitespace-nowrap">
            {phase.subtitle}
          </p>
        </div>
        <div className="flex items-start">
          <h2 className="type-h3 whitespace-nowrap">{phase.title}</h2>
          <p className="type-swiss-small-regular whitespace-nowrap">
            {phase.number}
          </p>
        </div>
      </div>
      <div className="flex min-w-0 flex-1 items-end gap-sm self-stretch px-lg py-sm">
        {nav}
      </div>
    </div>
  );
}

/** Une phase à la fois (demande de l'utilisateur) : « suivante » / « précédente » de l'en-tête affichent la phase voisine,
    à la place de la phase en cours ; la page revient au début de la phase si l'en-tête était bloqué en haut.
    upcoming : nom de la phase après la dernière (bouton sans action, pas encore intégrée). */
export function Phases({
  phases,
  upcoming,
}: {
  phases: Phase[];
  upcoming?: string;
}) {
  const [index, setIndex] = useState(0);
  const section = useRef<HTMLElement>(null);
  const phase = phases[index];

  const go = (next: number) => {
    setIndex(next);
    const el = section.current;
    if (!el) return;
    const style = getComputedStyle(el);
    const headerTop =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--page-header-height",
        ),
      ) || 0;
    const target =
      el.getBoundingClientRect().top +
      window.scrollY +
      parseFloat(style.paddingTop) -
      headerTop;
    if (window.scrollY > target)
      window.scrollTo({ top: target, behavior: "instant" });
  };

  return (
    <section ref={section} className="flex w-full flex-col pt-xxl">
      <StickyStep>
        <StepHeader
          phase={phase}
          nav={
            <StepNav
              previous={phases[index - 1]?.title}
              next={phases[index + 1]?.title ?? upcoming}
              onPrevious={index > 0 ? () => go(index - 1) : undefined}
              onNext={
                index < phases.length - 1 ? () => go(index + 1) : undefined
              }
            />
          }
        />
      </StickyStep>
      <div key={index} className="flex w-full flex-col">
        {phase.content}
        <PhaseOutro
          phase={phase}
          next={
            index < phases.length - 1
              ? { label: t.encart_suite, onClick: () => go(index + 1) }
              : { label: t.encart_debut, onClick: () => go(0) }
          }
        />
      </div>
    </section>
  );
}

/** Image qui reste en place pendant le défilement de son bloc et s'en rapproche (zoom vers le centre). */
export function ScrollZoom({ children }: { children: ReactNode }) {
  const column = useRef<HTMLDivElement>(null);
  const sticky = useRef<HTMLDivElement>(null);
  const zoomed = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const col = column.current;
    const box = sticky.current;
    const inner = zoomed.current;
    if (!col || !box || !inner) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (reduce.matches) {
        inner.style.removeProperty("--zoom-progress");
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
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      reduce.removeEventListener("change", request);
    };
  }, []);

  return (
    <div
      ref={column}
      className="flex min-w-0 flex-1 flex-col self-stretch py-lg"
    >
      <div
        ref={sticky}
        className="sticky top-(--project-flash-sticky-top) w-full overflow-hidden rounded-xs"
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
      <div className="h-full max-h-(--project-flash-visible-height) w-full overflow-clip rounded-xs">
        <PhotosViewer
          photos={screens}
          start={start}
          fit="contain"
          screenEffect={false}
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
  const cursor = useCursorLabel(open ? undefined : t.curseur_benchmark_zoom);

  const show = (i: number) => {
    cancelAnimationFrame(frame.current);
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

  const motion =
    "duration-(--motion-duration-base) ease-(--motion-ease-out) motion-reduce:transition-none";
  const rect = open ? centerRect : screenRect(b.lefts[shown]);

  return (
    /* Cadre à la taille de l'image, le plus grand possible dans la place disponible (requêtes de conteneur). */
    <div className="@container-[size] flex size-full items-center justify-center">
      <div className="relative aspect-(--project-flash-benchmark-image-ratio) w-[min(100cqw,calc(100cqh*var(--project-flash-benchmark-image-ratio)))] overflow-hidden rounded-xs">
        <Image
          src={src}
          alt=""
          fill
          quality={90}
          sizes="(width > 1300px) 50vw, 100vw"
          className="object-cover"
        />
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
