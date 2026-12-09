"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { RichLines } from "@/components/ui/RichText";
import { TextualButton } from "@/components/ui/TextualButton";
import { projectQuery, useMediaQuery } from "@/components/ui/use-media-query";
import { graine as t } from "@/content/texts";
import { parseLine } from "@/lib/markdown";
import { PersonaRow, UserJourney, type JourneyData } from "./FlashInvadersDefinir";
import { BlockNumber, Divider, Field } from "./ProjectBlocks";

/*
 * Phase « Définir » de la page graine (Figma 6474:44084), sur le modèle de Flash Invaders (demande de l'utilisateur) :
 *   - Persona (composant Figma « persona », project=graine, who=principal / secondaire) : mêmes boutons et même
 *     disposition que Flash Invaders ; libellé « Plantes » ; citation suivie de son auteur ; colonne droite : attentes,
 *     frustrations, motivations (deux listes séparées par un trait), appareils | applications.
 *   - User journey : celui de Flash Invaders, contenu tiré de la présentation graine (fichier ceOqgHxct5V3qRcAwW4rF7,
 *     diapositives 23 et 24).
 * Textes : content/projects/graine/page.md.
 */

const IMG = "/projects/graine";

type Cible = "principal" | "secondaire";

function fail(message: string): never {
  throw new Error(`content/projects/graine/page.md : ${message}`);
}

/** Texte avec mise en forme (mots mis en avant en couleur, liens…). */
function Rich({ text }: { text: string }) {
  return <RichLines lines={text.split("\n").map((line) => parseLine(line, fail))} size="body" background="dark" />;
}

function Bullets({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`type-body-regular list-disc ps-lg text-pretty ${className}`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** Appareils ou applications : grille (2 ou 3 colonnes, écart spacing/sm), icône 32 et légende centrée. */
function Outils({ cible, groupe }: { cible: Cible; groupe: "appareils" | "applications" }) {
  return (
    <div className={`grid gap-sm ${groupe === "appareils" ? "grid-cols-2" : "grid-cols-3"}`}>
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

export function GrainePersona() {
  const desktop = useMediaQuery(projectQuery);
  const [cible, setCible] = useState<Cible>("principal");
  /* Mobile : lignes refermées, toutes ouvertes au départ (demande de l'utilisateur). */
  const [closedRows, setClosedRows] = useState<number[]>([]);
  const toggleRow = (i: number) =>
    setClosedRows((current) => (current.includes(i) ? current.filter((r) => r !== i) : [...current, i]));
  const fiche = t.persona_fiches.find((f) => f.cible === cible);
  if (!fiche) throw new Error(`content/projects/graine/page.md : pas de fiche « ${cible} » dans « persona_fiches ».`);
  const liste = (nom: string) => t.persona_listes.filter((l) => l.cible === cible && l.liste === nom).map((l) => l.texte);
  const infos = [
    [t.persona_age_label, fiche.age],
    [t.persona_metier_label, fiche.metier],
    [t.persona_habite_label, fiche.habite],
    [t.persona_statut_label, fiche.statut],
    [t.persona_plantes_label, fiche.plantes],
  ];

  const buttons = (["principal", "secondaire"] as const).map((c) => (
    <div key={c} className={desktop ? "w-(--project-flash-persona-button-width)" : "min-w-0 flex-1"}>
      <TextualButton variant="secondary" color={c === cible ? "active" : "white"} aria-pressed={c === cible} onClick={() => setCible(c)}>
        {c === "principal" ? t.persona_principal : t.persona_secondaire}
      </TextualButton>
    </div>
  ));

  const infosList = (
    // Libellés sur une ligne : la colonne prend la largeur du plus long, puis l'écart avant la valeur (comme Flash
    // Invaders) ; mobile : écart spacing/md (demande de l'utilisateur).
    <dl
      className={`grid min-w-0 flex-1 grid-cols-[auto_1fr] content-start items-center gap-y-(--project-flash-persona-info-gap) ${desktop ? "gap-x-(--project-flash-persona-label-gap)" : "gap-x-md"}`}
    >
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
  /* Citation : icône Quotes (text/brand/bright) devant la première ligne, écart spacing/xs ; une seule phrase
     (demande de l'utilisateur) ; auteur dessous en captionText/regular. */
  const citation = (
    <div className="flex flex-col">
      <p className="type-body-regular text-pretty">
        <span aria-hidden className="me-xs inline-flex h-(--typography-line-height-body) items-center align-top">
          <Icon name="Quotes" size="var(--icon-md)" className="text-text-brand-bright" />
        </span>
        {fiche.citation}
      </p>
      <p className="type-caption-regular text-pretty">{fiche.auteur}</p>
    </div>
  );

  /* Identité, traits, citation et auteur (colonne gauche du desktop, visibles d'emblée en mobile). */
  const identite = desktop ? (
    <div className="flex flex-col gap-sm">
      <div className="flex flex-col gap-lg">
        <div className="flex flex-col gap-sm">
          <p className="type-body-accentuation">{fiche.nom}</p>
          <div className="flex w-full items-center gap-lg">
            {/* Photo carrée à la hauteur des informations (Figma) : 5 lignes body et 4 écarts (comme Flash Invaders). */}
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
    /* Mobile : photo pleine largeur, puis nom, informations, traits et citation. Tablette (741–1080 px, choix de
       l'utilisateur) : grille de 2 colonnes, écarts spacing/lg ; photo et présentation côte à côte, puis traits à gauche
       et citation à droite (comme Flash Invaders). */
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

  /* Motivations : deux listes côte à côte séparées par un trait vertical (Figma : écart de 10 sans variable, laissé en
     dur à la demande de l'utilisateur). */
  const motivations = (
    <div className="flex w-full items-stretch gap-(--project-graine-gap)">
      <Bullets items={liste("motivations_1")} className="min-w-0 flex-1" />
      <Divider vertical />
      <Bullets items={liste("motivations_2")} className="min-w-0 flex-1" />
    </div>
  );

  if (!desktop) {
    /* Mobile : comme Flash Invaders (titre, boutons, identité, puis lignes à ouvrir). */
    const rows: [string, ReactNode][] = [
      [t.persona_biographie_label, <p key="b" className="type-body-regular text-pretty"><Rich text={fiche.biographie} /></p>],
      [t.persona_attentes_label, <Bullets key="a" items={liste("attentes")} />],
      [t.persona_frustrations_label, <Bullets key="f" items={liste("frustrations")} />],
      [t.persona_motivations_label, <Bullets key="m" items={[...liste("motivations_1"), ...liste("motivations_2")]} />],
      [
        t.persona_outils_label,
        <div key="o" className="flex flex-col gap-lg">
          <Field label={t.persona_appareils_label}>
            <Outils cible={cible} groupe="appareils" />
          </Field>
          <Divider />
          <Field label={t.persona_applications_label}>
            <Outils cible={cible} groupe="applications" />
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
      {/* Boutons alignés sur « précédente » de l'en-tête de phase, comme Flash Invaders (demande de l'utilisateur). */}
      <div className="grid w-full grid-cols-2 items-end">
        <div className="flex min-w-0 flex-1 items-center gap-sm">
          <BlockNumber />
          <h3 className="type-h4 min-w-0 flex-1">{t.persona_titre}</h3>
        </div>
        <div className="flex min-w-0 items-end gap-sm px-lg">{buttons}</div>
      </div>
      <Divider />
      <div className="flex w-full items-start gap-lg">
        <div className="flex min-w-0 flex-1 flex-col gap-lg">
          {identite}
          <Divider />
          <p className="type-body-regular text-pretty"><Rich text={fiche.biographie} /></p>
        </div>
        <Divider vertical />
        <div className="flex min-w-0 flex-1 flex-col gap-lg">
          <Field label={t.persona_attentes_label}>
            <Bullets items={liste("attentes")} />
          </Field>
          <Divider />
          <Field label={t.persona_frustrations_label}>
            <Bullets items={liste("frustrations")} />
          </Field>
          <Divider />
          <Field label={t.persona_motivations_label}>{motivations}</Field>
          <Divider />
          <div className="flex w-full items-start gap-lg">
            <div className="flex min-w-0 flex-1 flex-col">
              <Field label={t.persona_appareils_label}>
                <Outils cible={cible} groupe="appareils" />
              </Field>
            </div>
            <Divider vertical />
            <div className="flex min-w-0 flex-1 flex-col">
              <Field label={t.persona_applications_label}>
                <Outils cible={cible} groupe="applications" />
              </Field>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * User journey de graine : celui de Flash Invaders (deux colonnes par étape). Rangées tirées de la présentation :
 * contexte (sur les deux colonnes), motivations | pensées, émotions, insight | painpoint. Couleurs des catégories reprises
 * de Flash Invaders ; motivations : color/brand/700, comme Flash Invaders (choix de l'utilisateur).
 */
const graineJourney: JourneyData = {
  titre: t.user_journey_titre,
  sousTitre: t.user_journey_sous_titre,
  voirEtape: t.user_journey_voir_etape,
  precedente: t.user_journey_precedente,
  suivante: t.user_journey_suivante,
  vues: [t.user_journey_vue_normale, t.user_journey_vue_3, t.user_journey_vue_2],
  etapes: t.user_journey_etapes,
  etape: { tone: "bg-shape-brand-whitish text-text-neutral-black", label: t.user_journey_etape_label, order: 0 },
  rows: [
    { row: 2, cells: [{ kind: "contexte", field: "contexte", span: 2 }] },
    { row: 3, cells: [{ kind: "motivations", field: "motivations" }, { kind: "pensees", field: "pensees" }] },
    { row: 5, cells: [{ kind: "insight", field: "insight" }, { kind: "painpoint", field: "painpoint" }] },
  ],
  cells: {
    contexte: { tone: "bg-shape-brand-bright text-text-neutral-black", label: t.user_journey_contexte_label, order: 1 },
    motivations: { tone: "bg-brand-700 text-text-neutral-white", label: t.user_journey_motivations_label, order: 2 },
    pensees: { tone: "bg-shape-neutral-white text-text-neutral-black", label: t.user_journey_pensees_label, order: 2 },
    insight: { tone: "bg-shape-brand-brand text-text-neutral-black", label: t.user_journey_insight_label, order: 4 },
    painpoint: { tone: "bg-shape-brand-darkest text-text-neutral-black", label: t.user_journey_painpoint_label, order: 4 },
  },
  emotionRow: 4,
  emotionOrder: 3,
};

export function GraineUserJourney() {
  return <UserJourney data={graineJourney} />;
}
