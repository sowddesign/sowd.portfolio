import type { ReactNode } from "react";
import { flashInvaders as t } from "@/content/texts";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { RichLines } from "@/components/ui/RichText";
import { parseLine } from "@/lib/markdown";
import { AuditScreens, BenchmarkZoom, DesignSystemScreens, Phases, ScrollZoom } from "./FlashInvadersMedia";
import { ProjectVideo } from "./ProjectVideo";
import { Persona, UserJourney } from "./FlashInvadersDefinir";

/*
 * Page d'essai FlashinvadersBis — maquette Figma « body/projetDescription » (fichier content, node 6412:6049), desktop
 * seulement pour l'instant (demande de l'utilisateur ; mobile plus tard).
 * Contexte (grille de 4 colonnes), en-tête de phase « Découvrir (01) » avec boutons précédente / suivante (sans action
 * pour l'instant), puis un bloc par méthode : texte à gauche, trait vertical, média à droite (deux moitiés, gouttière
 * spacing/lg), blocs séparés par un trait ; média à gauche pour l'audit et l'observation (Figma).
 * Hauteur des blocs collée au texte (demande de l'utilisateur) : le média remplit la hauteur de la colonne de texte
 * (sauf l'image des entretiens, qui garde ses proportions et reste en place pendant le défilement).
 * Textes : ceux de la page Flash Invaders (content/projects/flashinvaders/page.md), déjà relus, et non ceux de la maquette.
 * Conventions du code gardées : listes à puces des pages projet (retrait spacing/lg), boutons color="white" sur fond noir.
 */

const IMG = "/projects/flashinvaders";
const FILE = "content/projects/flashinvaders/page.md";

function fail(message: string): never {
  throw new Error(`${FILE} : ${message}`);
}

function Rich({ text }: { text: string }) {
  return <RichLines lines={text.split("\n").map((line) => parseLine(line, fail))} size="body" background="dark" />;
}

function Divider({ vertical = false }: { vertical?: boolean }) {
  return vertical ? (
    <span aria-hidden className="w-0 shrink-0 self-stretch border-l border-shape-neutral-white" />
  ) : (
    <span aria-hidden className="w-full shrink-0 border-t border-shape-neutral-white" />
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="type-body-regular list-disc ps-lg text-pretty">
      {items.map((item) => (
        <li key={item}>
          <Rich text={item} />
        </li>
      ))}
    </ul>
  );
}

/** Titre de bloc (headings/H4) et sous-titre facultatif (captionText/small/italic), écart spacing/xs. */
function BlockTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="flex flex-col gap-xs">
      <h3 className="type-h4">{title}</h3>
      {subtitle && <p className="type-caption-small-italic">{subtitle}</p>}
    </div>
  );
}

/** Libellé (body/accentuation) puis son contenu, écart spacing/sm. */
function Field({ label, labelClassName = "", children }: { label: string; labelClassName?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-sm">
      <p className={`type-body-accentuation ${labelClassName}`}>{label}</p>
      {children}
    </div>
  );
}

/** Bloc : texte (écarts spacing/lg, marges haut et bas spacing/lg), trait vertical, média ; mediaFirst : média à gauche. */
function Block({ text, media, mediaFirst = false }: { text: ReactNode; media: ReactNode; mediaFirst?: boolean }) {
  return (
    <div className={`flex w-full gap-lg ${mediaFirst ? "flex-row-reverse" : ""}`}>
      <div className="flex min-w-0 flex-1 flex-col gap-lg py-lg">{text}</div>
      <Divider vertical />
      {media}
    </div>
  );
}

/** Colonne média : remplit la hauteur du bloc, donnée par le texte (marges haut et bas spacing/lg). */
function Media({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-w-0 flex-1 self-stretch">
      <div className="absolute inset-x-none inset-y-lg flex flex-col">{children}</div>
    </div>
  );
}

/* ---------- Blocs de la phase Découvrir ---------- */

function Entretiens() {
  return (
    <Block
      text={
        <>
          <BlockTitle title={t.entretiens_titre} subtitle={t.entretiens_sous_titre} />
          <Field label={t.entretiens_duree_label}>
            <p className="type-body-regular">{t.entretiens_duree}</p>
          </Field>
          <Field label={t.objectif}>
            <p className="type-body-regular text-pretty">
              <Rich text={t.entretiens_objectif} />
            </p>
          </Field>
          <Field label={t.entretiens_criteres_label}>
            <Bullets items={t.entretiens_criteres} />
          </Field>
          <Divider />
          {/* Questions : une rangée par question (question | objectif, moitié chacun, écart spacing/sm). */}
          <div className="flex flex-col gap-sm">
            <p className="type-body-accentuation">{t.entretiens_questions_label}</p>
            {t.entretiens_questions.map(({ question, objectif }, i) => (
              <div key={question} className="flex w-full gap-sm">
                <ol start={i + 1} className="type-body-regular min-w-0 flex-1 list-decimal ps-lg text-pretty">
                  <li>{question}</li>
                </ol>
                <p className="type-body-italic min-w-0 flex-1 text-pretty">
                  <span className="text-text-brand-bright">{t.objectif}</span> <Rich text={objectif} />
                </p>
              </div>
            ))}
          </div>
        </>
      }
      media={
        <ScrollZoom>
          {/* Figma : image « Crop » dans un cadre 671,5 × 563. */}
          <ProjectImage
            src={`${IMG}/entretiens.webp`}
            mobile={{ mode: "crop", ratio: "671.5 / 563", crop: [0.68947, 0.44158, 0.15527, 0.12885] }}
            desktop={{ mode: "crop", ratio: "671.5 / 563", crop: [0.68947, 0.44158, 0.15527, 0.12885] }}
            sizes="(width > 1300px) 75vw, 150vw"
            className="max-w-full!"
          />
        </ScrollZoom>
      }
    />
  );
}

function Audit() {
  return (
    <Block
      text={
        <>
          <BlockTitle title={t.audit_titre} subtitle={t.audit_sous_titre} />
          <Field label={t.audit_positifs_label}>
            <Bullets items={t.audit_positifs} />
          </Field>
          <Divider />
          <Field label={t.audit_negatifs_label}>
            <Bullets items={t.audit_negatifs} />
          </Field>
          <Divider />
          <Field label={t.audit_axes_label}>
            <Bullets items={t.audit_axes} />
          </Field>
        </>
      }
      mediaFirst
      media={
        <Media>
          <AuditScreens />
        </Media>
      }
    />
  );
}

function Benchmark() {
  return (
    <Block
      text={
        <>
          <BlockTitle title={t.benchmark_titre} subtitle={t.benchmark_sous_titre} />
          <Field label={t.benchmark_retenir_label}>
            <Bullets items={t.benchmark_retenir} />
          </Field>
          <Divider />
          <Field label={t.benchmark_eviter_label}>
            <Bullets items={t.benchmark_eviter} />
          </Field>
        </>
      }
      media={
        <Media>
          {/* Image entière, à spacing/lg du trait, du bord de page et des bords haut et bas du bloc (demande de l'utilisateur). */}
          <div className="min-h-0 flex-1">
            <BenchmarkZoom src={`${IMG}/benchmark.webp`} />
          </div>
        </Media>
      }
    />
  );
}

function Observation() {
  return (
    <Block
      text={
        <>
          <BlockTitle title={t.observation_titre} />
          <Field label={t.observation_deroule_label}>
            <Bullets items={t.observation_deroule} />
          </Field>
          <Divider />
          <Field label={t.observation_bonus_label} labelClassName="text-text-brand-bright">
            <p className="type-body-italic text-pretty">{t.observation_bonus}</p>
          </Field>
        </>
      }
      mediaFirst
      media={
        <Media>
          {/* Figma : image « Fill » sur toute la hauteur du bloc. */}
          <div className="relative flex-1 overflow-hidden rounded-xs">
            <ProjectImage
              src={`${IMG}/observation.webp`}
              mobile={{ mode: "fill", ratio: "671.5 / 593" }}
              desktop={{ mode: "fill", ratio: "671.5 / 593" }}
              sizes="(width > 1300px) 50vw, 100vw"
              className="absolute! inset-0 aspect-auto! h-full max-w-full!"
            />
          </div>
        </Media>
      }
    />
  );
}

function Questionnaire() {
  return (
    <Block
      text={
        <>
          <BlockTitle title={t.questionnaire_titre} />
          <Field label={t.questionnaire_deroule_label}>
            <p className="type-body-regular text-pretty">{t.questionnaire_deroule}</p>
          </Field>
          <Divider />
          {/* Résultats : grille de 2 colonnes (gouttière spacing/lg, rangées spacing/sm) ; chiffre extra/datavizHugeNumber,
              légende captionText/regular, écart spacing/sm. */}
          <div className="grid grid-cols-2 gap-x-lg gap-y-sm">
            <p className="type-body-accentuation col-span-2">{t.questionnaire_resultats_label}</p>
            {t.questionnaire_resultats.map(({ chiffre, legende }) => (
              <div key={legende} className="flex flex-col gap-sm">
                <p className="type-extra-dataviz">{chiffre}</p>
                <p className="type-caption-regular text-pretty">{legende}</p>
              </div>
            ))}
          </div>
        </>
      }
      media={
        <Media>
          {/* Questionnaire intégré (annotation Figma) : à la hauteur du bloc, défilé à l'intérieur ; pas plus haut que la
              place visible sous les en-têtes bloqués, centré dans le bloc (demande de l'utilisateur, comme l'audit). */}
          <div className="flex size-full items-center">
            <iframe
              src={t.questionnaire_embed}
              title={t.questionnaire_lien_texte}
              loading="lazy"
              className="h-full max-h-(--project-flash-visible-height) w-full rounded-xs border-0"
            />
          </div>
        </Media>
      }
    />
  );
}

/** Cadre d'un élément intégré (Figma, vidéo) : coins corner/xs, proportions du cadre Figma. */
function EmbedFrame({ ratio, children, className = "" }: { ratio: string; children: ReactNode; className?: string }) {
  return (
    <div className={`relative w-full max-w-(--project-media-max-width) overflow-hidden rounded-xs bg-background-neutral-black desktop:max-w-full ${className}`} style={{ aspectRatio: ratio }}>
      {children}
    </div>
  );
}

function FigmaEmbed({ src, title, ratio, className }: { src: string; title: string; ratio: string; className?: string }) {
  return (
    <EmbedFrame ratio={ratio} className={className}>
      <iframe src={src} title={title} allowFullScreen loading="lazy" className="absolute inset-0 size-full border-0" />
    </EmbedFrame>
  );
}

/** Couleur de chaque page de l'application dans l'arborescence (Figma : variables shape/*). */
const pageColors: Record<string, string> = {
  flash: "bg-shape-brand-whitish text-text-neutral-black",
  carte: "bg-shape-brand-bright text-text-neutral-black",
  collection: "bg-shape-neutral-white text-text-neutral-black",
  communaute: "bg-shape-brand-brand text-text-neutral-black",
  compte: "bg-shape-brand-somber text-text-neutral-white",
};

/** Classes de couleur d'une page. */
function colorOf(page: string) {
  return pageColors[page] ?? fail(`la page « ${page} » n'a pas de couleur (flash, carte, collection, communaute, compte).`);
}

/* ---------- Blocs des phases Développer et Livrer (Figma 6458:8809) ---------- */

/** Colonne média à sa propre hauteur (proportions du cadre Figma), marges haut et bas spacing/lg. */
function FixedMedia({ children }: { children: ReactNode }) {
  return <div className="min-w-0 flex-1 py-lg">{children}</div>;
}

/** Arborescence : titre, trait, puis texte (moitié gauche) et tableau de post-it de la page Flash Invaders
    sur toute la largeur (Figma : grille de 2 colonnes, écart spacing/lg). */
function Arborescence() {
  return (
    <div className="flex w-full flex-col gap-lg py-lg">
      <BlockTitle title={t.arborescence_titre} />
      <Divider />
      <div className="grid w-full grid-cols-2 gap-lg">
        <Field label={t.arborescence_audit_label}>
          <p className="type-body-regular text-pretty">{t.arborescence_audit}</p>
        </Field>
        {/* Tableau de post-it (Figma 6424:7732) : grille de 10 colonnes et 6 rangées égales, écart spacing/sm, hauteur
            fixe --project-flash-board-height ; post-it de la page Flash Invaders décalés d'une colonne (sa grille en a 12,
            la première vide). Légende sur les 2 dernières colonnes des rangées 5 et 6. */}
        <div className="col-span-2 grid h-(--project-flash-board-height) grid-cols-10 grid-rows-6 gap-sm">
          {t.arborescence_postits.map(({ ligne, colonne, page, texte, etiquette }) => (
            <div
              key={`${ligne}-${colonne}`}
              style={{ gridRow: ligne, gridColumn: Number(colonne) - 1 }}
              className={`flex flex-col justify-between gap-xxs overflow-hidden rounded-xs px-xs pt-xs ${colorOf(page)}`}
            >
              <p className="type-caption-small-regular text-pretty">
                <Rich text={texte} />
              </p>
              <p className="type-caption-small-italic text-right">{etiquette}</p>
            </div>
          ))}
          <div className="col-span-2 col-start-9 row-span-2 row-start-5 flex flex-col gap-sm">
            {t.arborescence_legende.map(({ page, nom }) => (
              <div key={page} className="flex flex-1 items-center gap-xs">
                <span aria-hidden className={`h-full w-(--project-flash-legend-swatch) shrink-0 rounded-xs ${colorOf(page)}`} />
                <span className="type-caption-regular">{nom}</span>
              </div>
            ))}
            <p className="type-caption-small-italic">{t.arborescence_legende_note}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Wireframe() {
  return (
    <Block
      text={
        <>
          <BlockTitle title={t.wireframe_titre} subtitle={t.wireframe_sous_titre} />
          <Field label={t.wireframe_deroule_label}>
            <p className="type-body-regular text-pretty">{t.wireframe_deroule}</p>
          </Field>
          <Divider />
        </>
      }
      media={
        /* Marges haut et bas spacing/lg, comme les autres médias (demande de l'utilisateur ; Figma : sans marges). */
        <FixedMedia>
          <FigmaEmbed src={t.wireframe_embed} title={t.wireframe_titre} ratio="var(--project-flash-wireframe-ratio)" />
        </FixedMedia>
      }
    />
  );
}

function DesignSystem() {
  return (
    <Block
      text={
        <>
          <BlockTitle title={t.design_system_titre} subtitle={t.design_system_sous_titre} />
          <Field label={t.design_system_label}>
            <p className="type-body-regular text-pretty">{t.design_system_texte}</p>
          </Field>
          <Divider />
        </>
      }
      mediaFirst
      media={
        <FixedMedia>
          <DesignSystemScreens />
        </FixedMedia>
      }
    />
  );
}

function Prototype() {
  return (
    <Block
      text={
        <>
          <BlockTitle title={t.prototype_titre} subtitle={t.prototype_sous_titre} />
          <Field label={t.prototype_deroule_label}>
            <p className="type-body-regular text-pretty">{t.prototype_deroule}</p>
          </Field>
          <Divider />
        </>
      }
      media={
        <FixedMedia>
          {/* Figma : vidéo en « Fit » dans un cadre de 671,5 × 537 : le cadre de la vidéo (coins, contrôles) prend la
              taille de la vidéo (496 × 1072, comme la page Flash Invaders), toute la hauteur du cadre, centré. */}
          <div className="flex aspect-(--project-flash-prototype-ratio) w-full justify-center">
            <ProjectVideo src={`${IMG}/prototype.mp4`} title={t.prototype_titre} ratio="496 / 1072" className="h-full w-auto! aspect-(--video-ratio)" />
          </div>
        </FixedMedia>
      }
    />
  );
}

function Presentation() {
  return (
    <Block
      text={
        <>
          <BlockTitle title={t.presentation_titre} />
          <Field label={t.presentation_label}>
            <p className="type-body-regular text-pretty">{t.presentation_texte}</p>
          </Field>
          <Divider />
        </>
      }
      mediaFirst
      media={
        /* Figma : cadre de 380 avec ses propres marges haut et bas spacing/lg, dans la colonne déjà à spacing/lg. */
        <FixedMedia>
          <div className="py-lg">
            <FigmaEmbed src={t.presentation_embed} title={t.presentation_titre} ratio="var(--project-flash-presentation-ratio)" />
          </div>
        </FixedMedia>
      }
    />
  );
}

/** Blocs d'une phase séparés par un trait (le trait avant l'encart du bas est dans PhaseOutro). */
function PhaseBlocks({ blocks }: { blocks: ReactNode[] }) {
  return (
    <div className="flex w-full flex-col px-lg">
      {blocks.map((block, i) => (
        <div key={i} className="flex w-full flex-col">
          {i > 0 && <Divider />}
          {block}
        </div>
      ))}
    </div>
  );
}

export function FlashInvadersContent() {
  const blocks = [<Entretiens key="e" />, <Audit key="a" />, <Benchmark key="b" />, <Observation key="o" />, <Questionnaire key="q" />];
  return (
    <div className="flex w-full flex-col pt-xxl text-text-neutral-white">
      {/* Contexte : grille de 4 colonnes (gouttière spacing/lg) ; titre et rôles sur la première ligne, texte dessous. */}
      <div className="grid grid-cols-4 gap-lg px-lg pb-lg">
        <h2 className="type-h4 col-span-2">{t.contexte_titre}</h2>
        <ul className="type-swiss-accentuation col-span-2 flex items-center justify-end gap-lg">
          {t.roles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
        <div className="type-caption-regular col-span-2 flex flex-col text-pretty">
          {t.contexte_paragraphes.map((paragraph) => (
            <p key={paragraph}>
              <Rich text={paragraph} />
            </p>
          ))}
        </div>
      </div>
      <Divider />
      {/* Figma : spacing/xxl avant l'en-tête de phase, bloqué en haut de l'écran avec son trait (demande de l'utilisateur) ;
          une phase à la fois, « suivante » / « précédente » de l'en-tête passent de l'une à l'autre (demande de l'utilisateur). */}
      <Phases
        phases={[
          {
            title: t.phase_1_titre,
            number: t.phase_1_numero,
            subtitle: t.phase_1_sous_titre,
            methode: "decouvrir",
            outro: t.phase_1_encart,
            content: (
              <>
                <div className="flex w-full flex-col px-lg">
                  {blocks.map((block, i) => (
                    <div key={i} className="flex w-full flex-col">
                      {i > 0 && <Divider />}
                      {block}
                    </div>
                  ))}
                </div>
              </>
            ),
          },
          {
            // Définir (Figma 6422:4900) : persona puis user journey, séparés par un trait.
            title: t.phase_2_titre,
            number: t.phase_2_numero,
            subtitle: t.phase_2_sous_titre,
            methode: "definir",
            outro: t.phase_2_encart,
            content: (
              <>
                <div className="flex w-full flex-col px-lg">
                  <Persona />
                  <Divider />
                  <UserJourney />
                </div>
              </>
            ),
          },
          {
            // Développer (Figma 6424:6934) : arborescence, wireframe, design system (carrousel comme l'audit).
            title: t.phase_3_titre,
            number: t.phase_3_numero,
            subtitle: t.phase_3_sous_titre,
            methode: "developper",
            outro: t.phase_3_encart,
            content: <PhaseBlocks blocks={[<Arborescence key="a" />, <Wireframe key="w" />, <DesignSystem key="d" />]} />,
          },
          {
            // Livrer (Figma 6448:8270, en-tête recopié de Développer dans la maquette : textes de Livrer) : prototype, présentation.
            title: t.phase_4_titre,
            number: t.phase_4_numero,
            subtitle: t.phase_4_sous_titre,
            methode: "livrer",
            outro: t.phase_4_encart,
            content: <PhaseBlocks blocks={[<Prototype key="p" />, <Presentation key="s" />]} />,
          },
        ]}
      />
    </div>
  );
}
