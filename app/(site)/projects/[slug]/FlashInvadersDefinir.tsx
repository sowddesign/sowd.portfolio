"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { IconButton } from "@/components/ui/IconButton";
import { StepIndicator } from "@/components/ui/StepIndicator";
import { TextualButton } from "@/components/ui/TextualButton";
import { useArrowKeys } from "@/components/ui/use-arrow-keys";
import { projectQuery, useMediaQuery } from "@/components/ui/use-media-query";
import type { IconName } from "@/components/ui/Icon";
import { RichLines } from "@/components/ui/RichText";
import { commun, flashInvaders as t } from "@/content/texts";
import { parseLine } from "@/lib/markdown";
import { BlockNumber, BlockTitle } from "./ProjectBlocks";

function fail(message: string): never {
  throw new Error(`content/projects/flashinvaders/page.md : ${message}`);
}

/* Texte avec mise en forme ([mot]{bright}…), comme dans FlashInvadersContent. */
function Rich({ text }: { text: string }) {
  return <RichLines lines={text.split("\n").map((line) => parseLine(line, fail))} size="body" background="dark" />;
}

/*
 * Phase « Définir » de la page d'essai FlashinvadersBis (Figma « body/projetDescription », fichier content, node 6422:4883),
 * desktop seulement pour l'instant.
 *   - Persona (composant Figma « persona », variantes principal / secondaire) : boutons textualButton secondary,
 *     « Principal » montre Élodie, « Secondaire » Romain (demande de l'utilisateur) ; le bouton choisi est color=active,
 *     l'autre color=white (Figma).
 *   - User journey (Figma 6424:5697) : grille de deux colonnes par étape, écart plus grand entre deux étapes. Le bloc se bloque sous les en-têtes et le
 *     défilement vertical fait avancer la grille horizontalement, selon la largeur de l'écran (demande de l'utilisateur).
 *     Les étapes apparaissent l'une après l'autre au fil du défilement, cases en cascade (étape, contexte, pensées,
 *     émotion, insight / painpoint, opportunité) ; la courbe des émotions se trace jusqu'à l'étape montrée. Au défilement
 *     arrière, ce qui est apparu reste affiché (demande de l'utilisateur). Mouvement réduit : tout est affiché.
 *     Rangées à la hauteur de leur texte (demande de l'utilisateur) ; cases vides : catégorie seule.
 */

const IMG = "/projects/flashinvaders";

function Divider({ vertical = false }: { vertical?: boolean }) {
  return vertical ? (
    <span aria-hidden className="w-0 shrink-0 self-stretch border-l border-shape-neutral-white" />
  ) : (
    <span aria-hidden className="w-full shrink-0 border-t border-shape-neutral-white" />
  );
}

/* ---------- Persona ---------- */

type Cible = "principal" | "secondaire";

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="type-body-regular list-disc ps-lg text-pretty">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** Petit titre (headings/subheading, comme C-Média) puis son contenu, écart spacing/sm. */
function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-sm">
      <p className="type-subheading">{label}</p>
      {children}
    </div>
  );
}

/** Moyens de déplacement ou GPS : grille de 2 colonnes (écart spacing/sm), icône 32 et légende centrée. */
function Outils({ cible, groupe }: { cible: Cible; groupe: "deplacement" | "gps" }) {
  return (
    <div className="grid grid-cols-2 gap-sm">
      {t.persona_outils
        .filter((o) => o.cible === cible && o.groupe === groupe)
        .map(({ icone, texte }) => (
          <div key={texte} className="flex flex-col items-center gap-xs">
            <Icon name={icone} size="var(--icon-lg)" className="text-shape-neutral-white" />
            <p className="type-caption-italic text-center text-pretty">{texte}</p>
          </div>
        ))}
    </div>
  );
}

/** Mobile : ligne à ouvrir (libellé body/accentuation, iconButton tertiary white Plus / X comme les phases), contenu
    dessous, trait sous chaque ligne. */
export function PersonaRow({
  label,
  open,
  onToggle,
  children,
}: {
  label: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col">
      <Divider />
      <div className="flex cursor-pointer items-center gap-md py-sm" onClick={onToggle}>
        {/* span et non p : la limite de longueur des lignes des pages projet (p, li) ne s'applique pas, la ligne prend
            toute la largeur et le bouton va à droite (demande de l'utilisateur). */}
        <span className="type-body-accentuation min-w-0 flex-1 text-pretty">{label}</span>
        <IconButton
          icon="Plus"
          turned={open}
          label={`${open ? commun.methode_fermer : commun.methode_ouvrir} ${label}`}
          cursorLabel={null}
          variant="tertiary"
          color="white"
          aria-expanded={open}
          onClick={(event) => {
            event.stopPropagation();
            onToggle();
          }}
        />
      </div>
      {open && <div className="pb-lg">{children}</div>}
    </div>
  );
}

export function Persona() {
  const desktop = useMediaQuery(projectQuery);
  const [cible, setCible] = useState<Cible>("principal");
  /* Mobile : lignes refermées (chacune s'ouvre et se ferme seule), toutes ouvertes au départ (demande de l'utilisateur). */
  const [closedRows, setClosedRows] = useState<number[]>([]);
  const toggleRow = (i: number) =>
    setClosedRows((current) => (current.includes(i) ? current.filter((r) => r !== i) : [...current, i]));
  const fiche = t.persona_fiches.find((f) => f.cible === cible);
  if (!fiche) throw new Error(`content/projects/flashinvaders/page.md : pas de fiche « ${cible} » dans « persona_fiches ».`);
  const liste = (nom: string) => t.persona_listes.filter((l) => l.cible === cible && l.liste === nom).map((l) => l.texte);
  const infos = [
    [t.persona_age_label, fiche.age],
    [t.persona_etudes_label, fiche.etudes],
    [t.persona_metier_label, fiche.metier],
    [t.persona_habite_label, fiche.habite],
    [t.persona_statut_label, fiche.statut],
  ];

  /* Mobile : boutons à parts égales sur toute la largeur ; desktop : largeur fixe (Figma). */
  const buttons = (["principal", "secondaire"] as const).map((c) => (
    <div key={c} className={desktop ? "w-(--project-flash-persona-button-width)" : "min-w-0 flex-1"}>
      <TextualButton variant="secondary" color={c === cible ? "active" : "white"} aria-pressed={c === cible} onClick={() => setCible(c)}>
        {c === "principal" ? t.persona_principal : t.persona_secondaire}
      </TextualButton>
    </div>
  ));

  const infosList = (
    <dl className="grid min-w-0 flex-1 grid-cols-[auto_1fr] content-start items-center gap-x-(--project-flash-persona-label-gap) gap-y-(--project-flash-persona-info-gap)">
      {infos.map(([label, valeur]) => (
        <div key={label} className="contents">
          <dt className="type-body-italic whitespace-nowrap">{label}</dt>
          <dd className="type-body-regular">{valeur}</dd>
        </div>
      ))}
    </dl>
  );
  const traits = (
    <ul className="flex flex-wrap items-end gap-xs">
      {liste("traits").map((trait) => (
        <li key={trait} className="type-caption-regular rounded-xs bg-shape-brand-bright p-xs text-text-neutral-black">
          {trait}
        </li>
      ))}
    </ul>
  );
  /* Citation : icône Quotes (text/brand/bright) devant la première ligne, écart spacing/xs. */
  const citation = (
    <p className="type-body-regular text-pretty">
      <span aria-hidden className="me-xs inline-flex h-(--typography-line-height-body) items-center align-top">
        <Icon name="Quotes" size="var(--icon-md)" className="text-text-brand-bright" />
      </span>
      {fiche.citation}
    </p>
  );

  /* Identité, traits et citation (colonne gauche du desktop, visibles d'emblée en mobile). */
  const identite = desktop ? (
    <div className="flex flex-col gap-sm">
      <div className="flex flex-col gap-lg">
        <div className="flex flex-col gap-sm">
          <p className="type-body-accentuation">{fiche.nom}</p>
          <div className="flex w-full items-center gap-lg">
            {/* Photo carrée à la hauteur des informations (Figma) : 5 lignes body et 4 écarts. */}
            <div className="relative aspect-square h-[calc(5*var(--typography-line-height-body)+4*var(--project-flash-persona-info-gap))] shrink-0 overflow-hidden rounded-xs">
              <Image src={`${IMG}/${fiche.photo}`} alt={fiche.nom} fill quality={95} sizes="15vw" className="object-cover" />
            </div>
            {infosList}
          </div>
        </div>
        {traits}
      </div>
      {citation}
    </div>
  ) : (
    /* Mobile (choix de l'utilisateur) : photo pleine largeur (--project-flash-persona-photo-ratio-mobile), puis nom,
       informations, traits et citation. Tablette (741–1080 px, choix de l'utilisateur) : grille de 2 colonnes, écarts
       spacing/lg ; photo et présentation (nom, informations) côte à côte, puis traits à gauche et citation à droite. */
    <div className="flex flex-col gap-sm tablet:grid tablet:grid-cols-2 tablet:gap-lg">
      <div className="relative aspect-(--project-flash-persona-photo-ratio-mobile) w-full overflow-hidden rounded-xs">
        <Image src={`${IMG}/${fiche.photo}`} alt={fiche.nom} fill quality={95} sizes="(width > 740px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="flex min-w-0 flex-col gap-sm">
        <p className="type-body-accentuation">{fiche.nom}</p>
        {infosList}
      </div>
      {/* Mobile : spacing/lg au-dessus des traits (spacing/sm de la colonne + spacing/sm). */}
      <div className="mt-sm tablet:mt-none">{traits}</div>
      {citation}
    </div>
  );

  if (!desktop) {
    /* Mobile (proposition B choisie par l'utilisateur) : titre, boutons dessous (moitié chacun), identité, traits et
       citation, puis lignes à ouvrir (Plus / X comme les phases) : biographie, attentes, frustrations, déplacement et GPS
       (l'un sous l'autre, demande de l'utilisateur). */
    const rows: [string, ReactNode][] = [
      [t.persona_biographie_label, <p key="b" className="type-body-regular text-pretty"><Rich text={fiche.biographie} /></p>],
      [t.persona_attentes_label, <Bullets key="a" items={liste("attentes")} />],
      [t.persona_frustrations_label, <Bullets key="f" items={liste("frustrations")} />],
      [
        t.persona_outils_label,
        <div key="o" className="flex flex-col gap-lg">
          <Field label={t.persona_deplacement_label}>
            <Outils cible={cible} groupe="deplacement" />
          </Field>
          <Divider />
          <Field label={t.persona_gps_label}>
            <Outils cible={cible} groupe="gps" />
          </Field>
        </div>,
      ],
    ];
    return (
      <div className="flex w-full flex-col gap-lg pt-lg">
        <div className="flex flex-col gap-sm">
          <div className="flex items-center gap-sm">
            <BlockNumber />
            <h3 className="type-h4 min-w-0 flex-1">{t.persona_titre}</h3>
          </div>
          <div className="flex w-full gap-sm">{buttons}</div>
        </div>
        <Divider />
        {identite}
        <div className="flex flex-col">
          {rows.map(([label, content], i) => (
            <PersonaRow key={label} label={label} open={!closedRows.includes(i)} onToggle={() => toggleRow(i)}>
              {content}
            </PersonaRow>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-lg py-xl project-desktop:py-xxl">
      {/* Titre (headings/H4) à gauche, boutons à droite : deux moitiés exactes, boutons alignés sur « précédente » de
          l'en-tête de phase (moitié de l'écran + spacing/lg, demande de l'utilisateur). */}
      <div className="grid w-full grid-cols-2 items-end">
        <div className="flex min-w-0 flex-1 items-center gap-sm">
          <BlockNumber />
          <h3 className="type-h4 min-w-0 flex-1">{t.persona_titre}</h3>
        </div>
        <div className="flex min-w-0 items-end gap-sm px-lg">{buttons}</div>
      </div>
      <Divider />
      <div className="flex w-full items-start gap-lg">
        {/* Colonne gauche : identité, traits, citation, puis biographie. */}
        <div className="flex min-w-0 flex-1 flex-col gap-lg">
          {identite}
          <Divider />
          <p className="type-body-regular text-pretty"><Rich text={fiche.biographie} /></p>
        </div>
        <Divider vertical />
        {/* Colonne droite : attentes, frustrations, déplacement et GPS. */}
        <div className="flex min-w-0 flex-1 flex-col gap-lg">
          <Field label={t.persona_attentes_label}>
            <Bullets items={liste("attentes")} />
          </Field>
          <Divider />
          <Field label={t.persona_frustrations_label}>
            <Bullets items={liste("frustrations")} />
          </Field>
          <Divider />
          <div className="flex w-full items-start gap-lg">
            <Field label={t.persona_deplacement_label}>
              <Outils cible={cible} groupe="deplacement" />
            </Field>
            <Divider vertical />
            <Field label={t.persona_gps_label}>
              <Outils cible={cible} groupe="gps" />
            </Field>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- User journey ---------- */

/** Étape d'un user journey : titre, émotion (icône et hauteur sur la rangée Figma de 160) et textes des cases. */
type JourneyStep = Record<string, string> & { titre: string; emotion: IconName; emotion_hauteur: string };

/** Case : catégorie (couleur, libellé, rang dans la cascade d'apparition). */
type JourneyCell = { tone: string; label: string; order: number };

/**
 * User journey d'un projet : deux colonnes par étape. rows : rangées de cases sous le titre d'étape (champ de l'étape,
 * catégorie, span : nombre de colonnes occupées) ; emotionRow : rangée de la courbe des émotions.
 */
export type JourneyData = {
  titre: string;
  sousTitre: string;
  voirEtape: string;
  precedente: string;
  suivante: string;
  /** Boutons d'affichage (desktop) : normal, 3 tuiles, 2 tuiles. */
  vues: [string, string, string];
  etapes: JourneyStep[];
  etape: JourneyCell;
  rows: { row: number; cells: { kind: string; field: string; span?: number }[] }[];
  cells: Record<string, JourneyCell>;
  emotionRow: number;
  emotionOrder: number;
};

/** User journey de Flash Invaders (Figma 6424:5697). */
const flashJourney: JourneyData = {
  titre: t.user_journey_titre,
  sousTitre: t.user_journey_sous_titre,
  voirEtape: t.user_journey_voir_etape,
  precedente: t.user_journey_precedente,
  suivante: t.user_journey_suivante,
  vues: [t.user_journey_vue_normale, t.user_journey_vue_3, t.user_journey_vue_2],
  etapes: t.user_journey_etapes,
  etape: { tone: "bg-shape-brand-whitish text-text-neutral-black", label: t.user_journey_etape_label, order: 0 },
  rows: [
    { row: 2, cells: [{ kind: "contexte", field: "contexte_1" }, { kind: "contexte", field: "contexte_2" }] },
    // Rangée 3 : motivations | pensées (motivations toujours à gauche, demande de l'utilisateur).
    { row: 3, cells: [{ kind: "motivations", field: "motivations" }, { kind: "pensees", field: "pensees" }] },
    { row: 5, cells: [{ kind: "insight", field: "insight" }, { kind: "painpoint", field: "painpoint" }] },
    { row: 6, cells: [{ kind: "opportunite", field: "opportunite_1" }, { kind: "opportunite", field: "opportunite_2" }] },
  ],
  cells: {
    contexte: { tone: "bg-shape-brand-bright text-text-neutral-black", label: t.user_journey_contexte_label, order: 1 },
    pensees: { tone: "bg-shape-neutral-white text-text-neutral-black", label: t.user_journey_pensees_label, order: 2 },
    // Motivations : color/brand/700, teinte de la marque absente des autres catégories (choix de l'utilisateur).
    motivations: { tone: "bg-brand-700 text-text-neutral-white", label: t.user_journey_motivations_label, order: 2 },
    insight: { tone: "bg-shape-brand-brand text-text-neutral-black", label: t.user_journey_insight_label, order: 4 },
    painpoint: { tone: "bg-shape-brand-darkest text-text-neutral-black", label: t.user_journey_painpoint_label, order: 4 },
    opportunite: { tone: "bg-shape-brand-somber text-text-neutral-white", label: t.user_journey_opportunite_label, order: 5 },
  },
  emotionRow: 4,
  // Rang de l'émotion dans la cascade d'une étape (après les pensées).
  emotionOrder: 3,
};

type JourneyRowCells = JourneyData["rows"][number]["cells"];

/** Cases d'une rangée dans l'ordre d'affichage : les motivations toujours à gauche, dans tous les user journeys
    (demande de l'utilisateur). */
function ordered(cells: JourneyRowCells) {
  return [...cells].sort((a, b) => Number(b.kind === "motivations") - Number(a.kind === "motivations"));
}

/** Rangées de la grille : à la hauteur de leur texte, sauf celle des émotions. */
function gridRows(data: JourneyData) {
  const count = Math.max(data.emotionRow, ...data.rows.map((r) => r.row));
  return Array.from({ length: count }, (_, i) =>
    i + 1 === data.emotionRow ? "minmax(0,var(--project-flash-journey-emotion-height))" : "auto",
  ).join(" ");
}

/** Fondu et remontée à l'apparition ; delay : rang dans la cascade de l'étape. */
function revealClass(shown: boolean) {
  return [
    "transition-[opacity,translate] duration-(--project-flash-journey-reveal-duration) ease-(--motion-ease-out)",
    "delay-[calc(var(--order)*var(--project-flash-journey-reveal-stagger))] motion-reduce:transition-none",
    shown ? "translate-y-0 opacity-100" : "translate-y-(--project-flash-journey-reveal-offset) opacity-0",
  ].join(" ");
}

/*
 * Affichages du user journey (desktop, demande de l'utilisateur) : normal (colonnes de 180, Figma), 3 ou 2 tuiles
 * (étapes) sur la largeur. Typos un cran au-dessus à chaque affichage ; titre d'étape en body au plus, libellés toujours en
 * captionText/small/italic (demandes de l'utilisateur).
 */
const journeyVues = ["normale", "3", "2"] as const;
type JourneyVue = (typeof journeyVues)[number];
/* Écran assez haut (grille data-large) : typos un cran au-dessus, comme l'affichage suivant ; 2 tuiles reste en body
   (choix de l'utilisateur). */
const journeyTypes: Record<JourneyVue, { text: string; title: string; label: string }> = {
  normale: {
    text: "type-caption-small-regular group-data-large/journey:type-caption-regular",
    title: "type-caption-regular group-data-large/journey:type-body-regular",
    label: "type-caption-small-italic",
  },
  "3": {
    text: "type-caption-regular group-data-large/journey:type-body-regular",
    title: "type-body-regular",
    label: "type-caption-small-italic",
  },
  "2": { text: "type-body-regular", title: "type-body-regular", label: "type-caption-small-italic" },
};

function Cell({
  cell,
  text,
  shown,
  style,
  titleStyle = false,
  vue = "normale",
}: {
  cell: JourneyCell;
  text: string;
  shown: boolean;
  style: CSSProperties;
  titleStyle?: boolean;
  vue?: JourneyVue;
}) {
  const type = journeyTypes[vue];
  const { tone, label, order } = cell;
  return (
    <div
      style={{ ...style, "--order": order } as CSSProperties}
      className={`flex flex-col overflow-clip rounded-xs px-xs pt-xs ${tone} ${revealClass(shown)}`}
    >
      {/* Textes : captionText/small/regular, titres d'étape captionText/regular (demande de l'utilisateur) ; catégorie en
          captionText/small/italic. */}
      <p className={`flex-1 whitespace-pre-line text-pretty ${titleStyle ? type.title : type.text}`}>{text}</p>
      <p className={type.label}>{label}</p>
    </div>
  );
}

export function UserJourney({ data = flashJourney }: { data?: JourneyData }) {
  const desktop = useMediaQuery(projectQuery);
  return desktop ? <UserJourneyDesktop data={data} /> : <UserJourneyMobile data={data} />;
}

/**
 * Mobile (proposition B choisie par l'utilisateur) : carrousel au doigt, une étape par écran (ses deux colonnes),
 * accroché à chaque étape (scroll-snap). Courbe des émotions au-dessus : un point par étape, l'étape montrée affiche son
 * icône d'émotion (demande de l'utilisateur) ; toucher un point montre son étape. Dessous : indicateur d'étapes (StepIndicator)
 * (iconButton tertiary white, sans texte au curseur : tactile).
 */
function UserJourneyMobile({ data }: { data: JourneyData }) {
  const etapes = data.etapes;
  const slider = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  /* Pas d'une étape à la suivante : largeur d'une étape et écart entre deux. */
  const step = (el: HTMLDivElement) => {
    const first = el.firstElementChild as HTMLElement | null;
    return first ? first.offsetWidth + parseFloat(getComputedStyle(el).columnGap) : el.clientWidth;
  };
  const go = (index: number) => {
    const el = slider.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: index * step(el), behavior: reduce ? "instant" : "smooth" });
  };
  const onScroll = () => {
    const el = slider.current;
    if (el && el.clientWidth) setCurrent(Math.round(el.scrollLeft / step(el)));
  };
  // Flèches ← → du clavier (tablette, demande de l'utilisateur) : étape voisine, sans boucle, si ce user journey est le
  // carrousel le plus visible à l'écran.
  useArrowKeys(slider, (direction) => go(Math.min(etapes.length - 1, Math.max(0, current + direction))));

  // Points de la courbe : centre de chaque part égale de la largeur ; hauteur Figma (rangée de 160) en pourcentage.
  const x = (i: number) => ((i + 0.5) / etapes.length) * 100;
  const y = (i: number) => (Number(etapes[i].emotion_hauteur) / 160) * 100;
  const number = (i: number) => String(i + 1).padStart(2, "0");

  return (
    <div className="flex w-full flex-col gap-lg py-xl project-desktop:py-xxl">
      {/* Titre de bloc numéroté, comme les autres blocs (le user journey est un bloc, demande de l'utilisateur). */}
      <BlockTitle title={data.titre} subtitle={data.sousTitre} />
      <div className="relative h-(--project-flash-journey-curve-height-mobile)">
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
          <polyline
            points={etapes.map((_, i) => `${x(i)},${y(i)}`).join(" ")}
            fill="none"
            vectorEffect="non-scaling-stroke"
            className="stroke-shape-brand-bright [stroke-width:var(--project-flash-journey-curve-width)]"
          />
        </svg>
        {etapes.map((etape, i) => (
          <button
            key={etape.titre}
            type="button"
            aria-label={`${data.voirEtape} ${number(i)}`}
            aria-current={i === current}
            onClick={() => go(i)}
            style={{ left: `${x(i)}%`, top: `${y(i)}%` }}
            className="absolute flex size-(--icon-lg) -translate-1/2 items-center justify-center"
          >
            {i === current ? (
              <span className="flex rounded-full bg-background-neutral-black">
                <Icon name={etape.emotion} size="var(--icon-lg)" className="text-shape-brand-brand" />
              </span>
            ) : (
              <span className="size-(--project-flash-journey-dot-mobile) rounded-full bg-shape-brand-brand" />
            )}
          </button>
        ))}
      </div>
      {/* Les étapes glissent jusqu'au bord de l'écran (hors des marges spacing/md de la page), écart spacing/md entre
          deux étapes (demande de l'utilisateur) ; au repos, l'étape montrée reste dans les marges. */}
      <div
        ref={slider}
        onScroll={onScroll}
        className="-mx-md flex snap-x snap-mandatory scroll-px-md gap-md overflow-x-auto overscroll-x-contain px-md [scrollbar-width:none]"
      >
        {etapes.map((etape) => (
          <div key={etape.titre} className="grid w-full shrink-0 snap-start grid-cols-2 content-start gap-sm">
            <div className="col-span-2 flex">
              <Cell cell={data.etape} text={etape.titre} shown style={{ flex: 1 }} titleStyle />
            </div>
            {data.rows.flatMap(({ row, cells }) =>
              ordered(cells).map(({ kind, field, span }, j) => (
                <Cell
                  key={`${row}-${j}`}
                  cell={data.cells[kind]}
                  text={etape[field]}
                  shown
                  style={span ? { gridColumn: `span ${span}` } : {}}
                />
              )),
            )}
          </div>
        ))}
      </div>
      {/* Indicateur d'étapes du schéma Double Diamant (demande de l'utilisateur) : une pastille par étape ; pas de boucle,
          boutons désactivés aux extrémités. */}
      <StepIndicator
        groups={[etapes.map((_, i) => ({ key: String(i), label: `${data.voirEtape} ${number(i)}` }))]}
        current={String(current)}
        onSelect={(key) => go(Number(key))}
        previousLabel={data.precedente}
        nextLabel={data.suivante}
        onPrevious={() => go(current - 1)}
        onNext={() => go(current + 1)}
        previousDisabled={current === 0}
        nextDisabled={current === etapes.length - 1}
      />
    </div>
  );
}

function UserJourneyDesktop({ data }: { data: JourneyData }) {
  const etapes = data.etapes;
  const track = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const emotions = useRef<HTMLDivElement>(null);
  const pauseRef = useRef<HTMLDivElement>(null);
  /** Nombre d'étapes apparues ; la première est affichée d'emblée (demande de l'utilisateur) ; ne diminue jamais. */
  const [revealed, setRevealed] = useState(1);
  /** Distance du défilement horizontal (largeur de la grille moins la place visible). */
  const [distance, setDistance] = useState(0);
  /** Largeur de la place visible. */
  const [width, setWidth] = useState(0);
  /** Écran trop bas : le bloc bloqué remonte de cette hauteur (px), titre, son écart et la marge cachés en entier, pour
   *  que la grille prenne toute la hauteur (demande de l'utilisateur). */
  const [shift, setShift] = useState(0);
  const shiftRef = useRef(0);
  /** Affichage choisi (normal, 3 ou 2 tuiles) ; en changeant, l'étape la plus à gauche reste à gauche. */
  const [vue, setVue] = useState<JourneyVue>("normale");
  /** Avance horizontale courante (px) et étape à garder à gauche au prochain changement d'affichage. */
  const slideRef = useRef(0);
  const anchorRef = useRef<{ step: number; slide: number } | null>(null);
  /** Boutons d'affichage sortis de l'écran (titre caché) alors que le bloc est à l'écran : bouton flottant affiché. */
  const [floating, setFloating] = useState(false);
  /** Centres des émotions (px, dans la rangée des émotions). */
  const [points, setPoints] = useState<{ x: number; y: number }[]>([]);

  // Mesures : distance horizontale et position des émotions (centre de chaque étape, hauteur donnée par le contenu).
  useLayoutEffect(() => {
    const f = frame.current;
    const g = grid.current;
    const e = emotions.current;
    if (!f || !g || !e) return;
    const measure = () => {
      // Rendu de base d'abord (typos et colonnes Figma, rangées à la hauteur de leur texte) ; grille gérée ici et non
      // par React : data-large, facteur des colonnes et rangées.
      delete g.dataset.large;
      g.style.setProperty("--project-flash-journey-scale", "1");
      g.style.gridTemplateRows = gridRows(data);
      // Hauteur voulue : rangées à la hauteur de leur texte, émotions à --project-flash-journey-emotion-height.
      const fs = getComputedStyle(f);
      const gs = getComputedStyle(g);
      const rowGap = parseFloat(gs.rowGap);
      const emotionMax = parseFloat(fs.getPropertyValue("--project-flash-journey-emotion-height")) *
        parseFloat(getComputedStyle(document.documentElement).fontSize);
      const readRows = () => {
        const rows = getComputedStyle(g).gridTemplateRows.split(" ").map(parseFloat);
        rows[data.emotionRow - 1] = emotionMax;
        return rows;
      };
      const total = (rows: number[]) => rows.reduce((a, b) => a + b, 0) + rowGap * (rows.length - 1);
      let rows = readRows();
      const gridFull = total(rows);
      // Haut de la grille dans le bloc : marge du haut, titre et écart (tout ce qui peut sortir par le haut).
      const head = g.offsetTop;
      const needed = head + gridFull + parseFloat(fs.paddingBottom);
      // Place sous les en-têtes (top du bloc sans le décalage déjà appliqué).
      const oldShift = shiftRef.current;
      const available = window.innerHeight - (parseFloat(fs.top) + oldShift);
      // Grille qui ne tient pas avec le titre : le titre sort en entier et la grille prend toute la hauteur, le bouton
      // flottant remplaçant les boutons d'affichage (demande de l'utilisateur).
      shiftRef.current = needed > available ? head : 0;
      setShift(shiftRef.current);
      // Place libre sous la grille (hauteur de la grille avec le nouveau décalage).
      const space = g.clientHeight + shiftRef.current - oldShift;
      let free = space - gridFull;
      if (free >= 1) {
        // Écran assez haut : typos un cran au-dessus et colonnes de l'affichage normal agrandies au prorata de la
        // hauteur ; gardé seulement si la grille tient encore.
        g.dataset.large = "";
        g.style.setProperty("--project-flash-journey-scale", String(space / gridFull));
        const larger = readRows();
        if (space - total(larger) >= 0) {
          rows = larger;
          free = space - total(larger);
        } else {
          delete g.dataset.large;
          g.style.setProperty("--project-flash-journey-scale", "1");
        }
        // Place libre partagée à parts égales entre les rangées de cases ; la rangée des émotions garde sa hauteur
        // (demande de l'utilisateur).
        const share = free / (rows.length - 1);
        g.style.gridTemplateRows = rows.map((h, i) => `${i + 1 === data.emotionRow ? h : h + share}px`).join(" ");
      }
      // Largeur de la grille (offsetWidth et non scrollWidth : les émotions, placées en absolu, débordent encore à
      // leurs anciennes positions juste après un changement d'affichage et fausseraient la distance).
      setDistance(Math.max(0, g.offsetWidth - f.clientWidth));
      setWidth(f.clientWidth);
      const titles = g.querySelectorAll<HTMLElement>("[data-step-title]");
      setPoints(
        etapes.map((etape, i) => {
          const el = titles[i];
          return {
            x: el.offsetLeft + el.offsetWidth / 2,
            // emotion_hauteur : position sur la rangée Figma de 160 px, rapportée à la hauteur réelle de la rangée.
            y: (Number(etape.emotion_hauteur) / 160) * e.offsetHeight,
          };
        }),
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(f);
    observer.observe(g);
    return () => observer.disconnect();
  }, [etapes, data]);

  // Défilement : avance horizontale et apparition des étapes.
  useEffect(() => {
    const tr = track.current;
    const f = frame.current;
    const g = grid.current;
    if (!tr || !f || !g) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const update = () => {
      raf = 0;
      const top = parseFloat(getComputedStyle(f).top) || 0;
      const rect = tr.getBoundingClientRect();
      // Bas des en-têtes (haut du bloc sans son décalage) : les boutons du titre passés dessous ne se voient plus.
      const headersBottom = top + shiftRef.current;
      const buttons = f.querySelector("[data-vue-button]")?.getBoundingClientRect();
      const frameBox = f.getBoundingClientRect();
      const blockShown = frameBox.bottom > headersBottom && frameBox.top < window.innerHeight;
      setFloating(blockShown && !!buttons && (buttons.bottom <= headersBottom || buttons.top >= window.innerHeight));
      // Pause (--project-flash-journey-pause-start) : le bloc reste immobile avant de glisser.
      const pause = (pauseRef.current?.offsetHeight ?? 0);
      const scrolled = Math.max(0, top - rect.top - pause);
      // La grille glisse dès la fin de la pause, dans tous les affichages (sans traversée préalable de la moitié gauche,
      // demande de l'utilisateur). Le repère va du milieu au bord droit : la dernière étape apparaît quand la grille
      // s'arrête, puis la pause et la page reprend.
      const slide = Math.min(distance, scrolled);
      g.style.translate = `${-slide}px 0`;
      slideRef.current = slide;
      const cursor = width / 2 + (distance > 0 ? (slide / distance) * (g.offsetWidth - width / 2) : g.offsetWidth);
      if (reduce.matches) {
        setRevealed(etapes.length);
        return;
      }
      // Rien n'apparaît avant que le bloc arrive sous les en-têtes.
      if (rect.top > top) return;
      // Une étape apparaît quand le repère atteint son bord gauche.
      const titles = g.querySelectorAll<HTMLElement>("[data-step-title]");
      let count = 0;
      titles.forEach((el) => {
        if (el.offsetLeft <= cursor) count += 1;
      });
      setRevealed((r) => Math.max(r, count));
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    reduce.addEventListener("change", request);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      reduce.removeEventListener("change", request);
    };
  }, [distance, width, etapes]);

  // Changement d'affichage : une fois la nouvelle largeur mesurée, la page défile de l'écart pour que l'étape qui était
  // à gauche y reste (instantané, choix de l'utilisateur).
  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    const f = frame.current;
    const g = grid.current;
    if (!anchor || !f || !g || distance !== Math.max(0, g.offsetWidth - f.clientWidth)) return;
    anchorRef.current = null;
    const title = g.querySelectorAll<HTMLElement>("[data-step-title]")[anchor.step];
    const target = Math.min(distance, title?.offsetLeft ?? 0);
    if (anchor.slide > 0) window.scrollBy({ top: target - anchor.slide, behavior: "instant" });
  }, [vue, distance]);

  // Flèches ← → du clavier (demande de l'utilisateur) : la page défile jusqu'à ce que l'étape voisine arrive au bord
  // gauche (ou jusqu'au bout de la grille), si ce user journey est le carrousel le plus visible à l'écran.
  useArrowKeys(frame, (direction) => {
    const tr = track.current;
    const f = frame.current;
    const titles = [...(grid.current?.querySelectorAll<HTMLElement>("[data-step-title]") ?? [])];
    if (!tr || !f || !titles.length) return;
    // Avance = top - haut du parcours - pause (voir le défilement plus haut), lue sur la position de la page.
    const top = parseFloat(getComputedStyle(f).top) || 0;
    const pause = pauseRef.current?.offsetHeight ?? 0;
    const trTop = tr.getBoundingClientRect().top;
    // Avant le début du glissement, la première étape compte comme suivante : le premier appui cale le bloc.
    const slide = Math.min(distance, top - trTop - pause);
    const lefts = titles.map((el) => el.offsetLeft);
    const target = direction > 0 ? lefts.find((x) => x > slide + 1) : lefts.findLast((x) => x < slide - 1);
    if (target === undefined) return;
    const delta = trTop - (top - pause - Math.min(distance, target));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollBy({ top: delta, behavior: reduce ? "instant" : "smooth" });
  });

  const changeVue = (next: JourneyVue) => {
    if (next === vue) return;
    const titles = grid.current?.querySelectorAll<HTMLElement>("[data-step-title]") ?? [];
    let step = 0;
    titles.forEach((el, i) => {
      if (el.offsetLeft <= slideRef.current + 1) step = i;
    });
    anchorRef.current = { step, slide: slideRef.current };
    setVue(next);
  };
  // Largeur des colonnes : Figma en normal ; sinon n étapes (2n colonnes) sur la largeur, écarts compris (spacing/sm
  // dans une étape, --project-flash-journey-step-gap entre deux).
  const tiles = vue === "normale" ? 0 : Number(vue);
  const column = tiles
    ? `calc((${width}px - ${tiles} * var(--spacing-sm) - ${tiles - 1} * var(--project-flash-journey-step-gap)) / ${2 * tiles})`
    : "calc(var(--project-flash-journey-column) * var(--project-flash-journey-scale))";
  const vueButtons = journeyVues.map((v, i) => (
    // Libellé sur une ligne (demande de l'utilisateur) : la largeur Figma devient un minimum.
    <div key={v} data-vue-button className="min-w-(--project-flash-journey-button-width) whitespace-nowrap">
      <TextualButton variant="secondary" color={v === vue ? "active" : "white"} aria-pressed={v === vue} onClick={() => changeVue(v)}>
        {data.vues[i]}
      </TextualButton>
    </div>
  ));

  // Bouton flottant : passe à l'affichage suivant (Normal → 3 tuiles → 2 tuiles → Normal) ; texte du curseur et nom :
  // l'affichage suivant (demandes de l'utilisateur).
  const nextIndex = (journeyVues.indexOf(vue) + 1) % journeyVues.length;

  const lastShown = points[revealed - 1];
  const path = points.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" ");

  return (
    <div className="flex w-full flex-col">
      {/* Le bloc (titre compris, demande de l'utilisateur) reste fixé sous les en-têtes (la page ne monte plus) le temps de
          parcourir la grille : parcours vertical = hauteur du bloc + pauses + distance,
          réservé par des espaces sous le bloc. Marges et écart spacing/lg (Figma). */}
      <div ref={track} className="relative">
        <div
          ref={frame}
          style={{ "--project-flash-journey-shift": `${shift}px` } as CSSProperties}
          className={[
            "sticky flex flex-col gap-lg overflow-hidden py-lg",
            "top-[calc(var(--project-flash-journey-top)-var(--project-flash-journey-shift))]",
            "h-[calc(var(--project-flash-journey-height)+var(--project-flash-journey-shift))]",
          ].join(" ")}
        >
          <BlockTitle title={data.titre} subtitle={data.sousTitre} actions={vueButtons} />
          <div
            ref={grid}
            style={{
              // Deux colonnes par étape, puis une piste d'écart entre deux étapes : avec les écarts spacing/sm de part
              // et d'autre, l'espace entre deux étapes fait --project-flash-journey-step-gap (demande de l'utilisateur).
              gridTemplateColumns: etapes
                .map(() => `${column} ${column}`)
                .join(" calc(var(--project-flash-journey-step-gap) - 2 * var(--spacing-sm)) "),
            }}
            className="group/journey grid min-h-0 w-max flex-1 content-start gap-sm will-change-transform"
          >
            {etapes.map((etape, i) => {
              const shown = i < revealed;
              const col = i * 3 + 1;
              return [
                <div key={`t${i}`} data-step-title style={{ gridColumn: `${col} / span 2`, gridRow: 1 }} className="flex">
                  <Cell cell={data.etape} text={etape.titre} shown={shown} style={{ flex: 1 }} titleStyle vue={vue} />
                </div>,
                ...data.rows.flatMap(({ row, cells }) => {
                  let start = col;
                  return ordered(cells).map(({ kind, field, span = 1 }, j) => {
                    const cell = (
                      <Cell
                        key={`${row}-${i}-${j}`}
                        cell={data.cells[kind]}
                        text={etape[field]}
                        shown={shown}
                        style={{ gridColumn: `${start} / span ${span}`, gridRow: row }}
                        vue={vue}
                      />
                    );
                    start += span;
                    return cell;
                  });
                }),
              ];
            })}
            {/* Émotions : courbe (shape/brand/bright) entre les centres des étapes, icône (shape/brand/brand) sur chaque point. */}
            <div ref={emotions} style={{ gridColumn: "1 / -1", gridRow: data.emotionRow }} className="relative">
              <svg
                aria-hidden
                style={{ clipPath: `inset(0 calc(100% - ${lastShown ? lastShown.x : 0}px) 0 0)` }}
                className="absolute inset-0 size-full transition-[clip-path] duration-(--project-flash-journey-reveal-duration) ease-(--motion-ease-out) motion-reduce:transition-none"
              >
                <path d={path} fill="none" className="stroke-shape-brand-bright [stroke-width:var(--project-flash-journey-curve-width)]" />
              </svg>
              {points.map((p, i) => (
                <span key={i} style={{ left: p.x, top: p.y }} className="absolute flex -translate-1/2">
                  {/* Fond noir rond sous l'icône : la courbe ne se voit pas à travers les yeux et la bouche (demande de l'utilisateur). */}
                  <span
                    style={{ "--order": data.emotionOrder } as CSSProperties}
                    className={`flex rounded-full bg-background-neutral-black ${revealClass(i < revealed)}`}
                  >
                    <Icon name={etapes[i].emotion} size="var(--icon-lg)" className="text-shape-brand-brand" />
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
        {/* Bouton flottant d'affichage, au-dessus de « Remonter » (écart spacing/sm), seulement quand les boutons du titre
            sont sortis de l'écran ; iconButton primary white, toujours opaque ; fondu comme « Remonter »
            (demandes de l'utilisateur). */}
        <div
          className={[
            "fixed right-md bottom-(--project-flash-journey-float-bottom) z-10",
            "project-desktop:right-lg project-desktop:bottom-(--project-flash-journey-float-bottom-desktop)",
            "transition-opacity duration-(--motion-duration-base) ease-(--motion-ease-out) motion-reduce:transition-none",
            floating ? "opacity-100" : "pointer-events-none opacity-0",
          ].join(" ")}
          inert={!floating}
        >
          <IconButton
            icon={journeyVues[nextIndex] === "normale" ? "MagnifyingGlassMinus" : "MagnifyingGlassPlus"}
            variant="primary"
            color="white"
            label={data.vues[nextIndex]}
            cursorLabel={data.vues[nextIndex]}
            onClick={() => changeVue(journeyVues[nextIndex])}
          />
        </div>
        <div aria-hidden ref={pauseRef} className="h-(--project-flash-journey-pause-start)" />
        <div aria-hidden style={{ height: distance }} />
        {/* Même pause à la fin, avant que la page reprenne (choix de l'utilisateur). */}
        <div aria-hidden className="h-(--project-flash-journey-pause)" />
      </div>
    </div>
  );
}
