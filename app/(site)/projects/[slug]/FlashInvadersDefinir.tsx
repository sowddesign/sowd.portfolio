"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { TextualButton } from "@/components/ui/TextualButton";
import { flashInvaders as t } from "@/content/texts";

/*
 * Phase « Définir » de la page d'essai FlashinvadersBis (Figma « body/projetDescription », fichier content, node 6422:4883),
 * desktop seulement pour l'instant.
 *   - Persona (composant Figma « persona », variantes principal / secondaire) : boutons textualButton secondary,
 *     « Principal » montre Élodie, « Secondaire » Romain (demande de l'utilisateur) ; le bouton choisi est color=active,
 *     l'autre color=white (Figma).
 *   - User journey (Figma 6424:5697) : grille de 20 colonnes (deux par étape). Le bloc se bloque sous les en-têtes et le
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

/** Libellé (body/accentuation) puis son contenu, écart spacing/sm. */
function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-sm">
      <p className="type-body-accentuation">{label}</p>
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

export function Persona() {
  const [cible, setCible] = useState<Cible>("principal");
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

  return (
    <div className="flex w-full flex-col gap-lg py-lg">
      {/* Titre (headings/H4) à gauche, boutons à droite (moitié chacun, écart spacing/xs). */}
      <div className="flex w-full items-end gap-xs">
        <h3 className="type-h4 min-w-0 flex-1">{t.persona_titre}</h3>
        <div className="flex min-w-0 flex-1 items-end gap-sm px-lg">
          {(["principal", "secondaire"] as const).map((c) => (
            <div key={c} className="w-(--project-flash-persona-button-width)">
              <TextualButton variant="secondary" color={c === cible ? "active" : "white"} aria-pressed={c === cible} onClick={() => setCible(c)}>
                {c === "principal" ? t.persona_principal : t.persona_secondaire}
              </TextualButton>
            </div>
          ))}
        </div>
      </div>
      <Divider />
      <div className="flex w-full items-start gap-lg">
        {/* Colonne gauche : identité, traits, citation, puis biographie. */}
        <div className="flex min-w-0 flex-1 flex-col gap-lg">
          <div className="flex flex-col gap-sm">
            <div className="flex flex-col gap-lg">
              <div className="flex flex-col gap-sm">
                <p className="type-body-accentuation">{fiche.nom}</p>
                <div className="flex w-full items-center gap-lg">
                  {/* Photo carrée à la hauteur des informations (Figma) : 5 lignes body et 4 écarts. */}
                  <div className="relative aspect-square h-[calc(5*var(--typography-line-height-body)+4*var(--project-flash-persona-info-gap))] shrink-0 overflow-hidden rounded-xs">
                    <Image src={`${IMG}/${fiche.photo}`} alt={fiche.nom} fill quality={95} sizes="15vw" className="object-cover" />
                  </div>
                  <dl className="flex min-w-0 flex-1 flex-col gap-(--project-flash-persona-info-gap)">
                    {infos.map(([label, valeur]) => (
                      <div key={label} className="flex items-center">
                        <dt className="type-body-italic w-(--project-flash-persona-label-width) shrink-0">{label}</dt>
                        <dd className="type-body-regular">{valeur}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
              <ul className="flex flex-wrap items-end gap-xs">
                {liste("traits").map((trait) => (
                  <li key={trait} className="type-caption-regular rounded-xs bg-shape-brand-bright p-xs text-text-neutral-black">
                    {trait}
                  </li>
                ))}
              </ul>
            </div>
            {/* Citation : icône Quotes (text/brand/bright) devant la première ligne, écart spacing/xs. */}
            <p className="type-body-regular text-pretty">
              <span aria-hidden className="me-xs inline-flex h-(--typography-line-height-body) items-center align-top">
                <Icon name="Quotes" size="var(--icon-md)" className="text-text-brand-bright" />
              </span>
              {fiche.citation}
            </p>
          </div>
          <Divider />
          <p className="type-body-regular text-pretty">{fiche.biographie}</p>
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

type Etape = (typeof t.user_journey_etapes)[number];

/** Rangées de cases sous le titre d'étape : deux colonnes par étape ; couleur et catégorie par colonne (Figma). */
const ROWS: { row: number; cells: [CellKind, keyof Etape][] }[] = [
  { row: 2, cells: [["contexte", "contexte_1"], ["contexte", "contexte_2"]] },
  { row: 3, cells: [["pensees", "pensees_1"], ["pensees", "pensees_2"]] },
  { row: 5, cells: [["insight", "insight"], ["painpoint", "painpoint"]] },
  { row: 6, cells: [["opportunite", "opportunite_1"], ["opportunite", "opportunite_2"]] },
];

type CellKind = "contexte" | "pensees" | "insight" | "painpoint" | "opportunite";

const CELL: Record<CellKind | "etape", { tone: string; label: string; order: number }> = {
  etape: { tone: "bg-shape-brand-whitish text-text-neutral-black", label: t.user_journey_etape_label, order: 0 },
  contexte: { tone: "bg-shape-brand-bright text-text-neutral-black", label: t.user_journey_contexte_label, order: 1 },
  pensees: { tone: "bg-shape-neutral-white text-text-neutral-black", label: t.user_journey_pensees_label, order: 2 },
  insight: { tone: "bg-shape-brand-brand text-text-neutral-black", label: t.user_journey_insight_label, order: 4 },
  painpoint: { tone: "bg-shape-brand-darkest text-text-neutral-black", label: t.user_journey_painpoint_label, order: 4 },
  opportunite: { tone: "bg-shape-brand-somber text-text-neutral-white", label: t.user_journey_opportunite_label, order: 5 },
};
/** Rang de l'émotion dans la cascade d'une étape (après les pensées). */
const EMOTION_ORDER = 3;

/** Fondu et remontée à l'apparition ; delay : rang dans la cascade de l'étape. */
function revealClass(shown: boolean) {
  return [
    "transition-[opacity,translate] duration-(--project-flash-journey-reveal-duration) ease-(--motion-ease-out)",
    "delay-[calc(var(--order)*var(--project-flash-journey-reveal-stagger))] motion-reduce:transition-none",
    shown ? "translate-y-0 opacity-100" : "translate-y-(--project-flash-journey-reveal-offset) opacity-0",
  ].join(" ");
}

function Cell({
  kind,
  text,
  shown,
  style,
  titleStyle = false,
}: {
  kind: CellKind | "etape";
  text: string;
  shown: boolean;
  style: CSSProperties;
  titleStyle?: boolean;
}) {
  const { tone, label, order } = CELL[kind];
  return (
    <div
      style={{ ...style, "--order": order } as CSSProperties}
      className={`flex flex-col overflow-clip rounded-xs px-xs pt-xs ${tone} ${revealClass(shown)}`}
    >
      {/* Textes : captionText/small/regular, titres d'étape captionText/regular (demande de l'utilisateur) ; catégorie en
          captionText/small/italic. */}
      <p className={`flex-1 text-pretty ${titleStyle ? "type-caption-regular" : "type-caption-small-regular"}`}>{text}</p>
      <p className="type-caption-small-italic">{label}</p>
    </div>
  );
}

export function UserJourney() {
  const etapes = t.user_journey_etapes;
  const track = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const emotions = useRef<HTMLDivElement>(null);
  const pauseRef = useRef<HTMLDivElement>(null);
  /** Nombre d'étapes apparues ; la première est affichée d'emblée (demande de l'utilisateur) ; ne diminue jamais. */
  const [revealed, setRevealed] = useState(1);
  /** Distance du défilement horizontal (largeur de la grille moins la place visible). */
  const [distance, setDistance] = useState(0);
  /** Centres des émotions (px, dans la rangée des émotions). */
  const [points, setPoints] = useState<{ x: number; y: number }[]>([]);

  // Mesures : distance horizontale et position des émotions (centre de chaque étape, hauteur donnée par le contenu).
  useLayoutEffect(() => {
    const f = frame.current;
    const g = grid.current;
    const e = emotions.current;
    if (!f || !g || !e) return;
    const measure = () => {
      setDistance(Math.max(0, g.scrollWidth - f.clientWidth));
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
  }, [etapes]);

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
      // Pause (--project-flash-journey-pause) : le bloc reste immobile avant de glisser.
      const pause = (pauseRef.current?.offsetHeight ?? 0);
      const progress = distance > 0 ? Math.min(1, Math.max(0, (top - rect.top - pause) / distance)) : 0;
      g.style.translate = `${-progress * distance}px 0`;
      if (reduce.matches) {
        setRevealed(etapes.length);
        return;
      }
      // Rien n'apparaît avant que le bloc arrive sous les en-têtes.
      if (rect.top > top) return;
      // Repère qui traverse la place visible de gauche à droite : une étape apparaît quand il atteint son bord gauche.
      const cursor = progress * g.scrollWidth;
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
  }, [distance, etapes]);

  const lastShown = points[revealed - 1];
  const path = points.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" ");

  return (
    <div className="flex w-full flex-col">
      {/* Le bloc (titre compris, demande de l'utilisateur) reste fixé sous les en-têtes (la page ne monte plus) le temps de
          parcourir la distance horizontale : parcours vertical = hauteur du bloc + pause + distance (1 px de défilement =
          1 px d'avance après la pause), réservé par des espaces sous le bloc. Marges et écart spacing/lg (Figma). */}
      <div ref={track} className="relative">
        <div
          ref={frame}
          className="sticky top-(--project-flash-journey-top) flex h-(--project-flash-journey-height) flex-col gap-lg overflow-hidden py-lg"
        >
          <div className="flex flex-col gap-xs">
            <h3 className="type-subheading">{t.user_journey_titre}</h3>
            <p className="type-caption-small-italic">{t.user_journey_sous_titre}</p>
          </div>
          <div
            ref={grid}
            className="grid min-h-0 w-max flex-1 grid-cols-[repeat(20,var(--project-flash-journey-column))] grid-rows-[auto_auto_auto_minmax(0,var(--project-flash-journey-emotion-height))_auto_auto] content-start gap-sm will-change-transform"
          >
            {etapes.map((etape, i) => {
              const shown = i < revealed;
              const col = i * 2 + 1;
              return [
                <div key={`t${i}`} data-step-title style={{ gridColumn: `${col} / span 2`, gridRow: 1 }} className="flex">
                  <Cell kind="etape" text={etape.titre} shown={shown} style={{ flex: 1 }} titleStyle />
                </div>,
                ...ROWS.flatMap(({ row, cells }) =>
                  cells.map(([kind, field], j) => (
                    <Cell
                      key={`${row}-${i}-${j}`}
                      kind={kind}
                      text={etape[field] as string}
                      shown={shown}
                      style={{ gridColumn: col + j, gridRow: row }}
                    />
                  )),
                ),
              ];
            })}
            {/* Émotions : courbe (shape/brand/bright) entre les centres des étapes, icône (shape/brand/brand) sur chaque point. */}
            <div ref={emotions} style={{ gridColumn: "1 / -1", gridRow: 4 }} className="relative">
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
                    style={{ "--order": EMOTION_ORDER } as CSSProperties}
                    className={`flex rounded-full bg-background-neutral-black ${revealClass(i < revealed)}`}
                  >
                    <Icon name={etapes[i].emotion} size="var(--icon-lg)" className="text-shape-brand-brand" />
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
        <div aria-hidden ref={pauseRef} className="h-(--project-flash-journey-pause)" />
        <div aria-hidden style={{ height: distance }} />
        {/* Même pause à la fin, avant que la page reprenne (choix de l'utilisateur). */}
        <div aria-hidden className="h-(--project-flash-journey-pause)" />
      </div>
    </div>
  );
}
