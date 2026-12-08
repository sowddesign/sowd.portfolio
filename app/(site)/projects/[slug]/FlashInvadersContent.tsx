import type { ReactNode } from "react";
import { flashInvaders as t } from "@/content/texts";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { RichLines } from "@/components/ui/RichText";
import { parseLine } from "@/lib/markdown";
import { ArborescenceMobile, AuditScreens, BenchmarkZoom, DesignSystemScreens, Phases, ScrollZoom } from "./FlashInvadersMedia";
import { ProjectVideo } from "./ProjectVideo";
import { Block, BlockTitle, Divider, Field, FixedMedia, Media, PhaseBlocks } from "./ProjectBlocks";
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

/* ---------- Blocs de la phase Découvrir ---------- */

function Entretiens() {
  return (
    <Block
      text={
        <>
          <BlockTitle title={t.entretiens_titre} subtitle={t.entretiens_sous_titre} />
          <Field label={t.entretiens_duree_label}>
            <p className="type-body-regular"><Rich text={t.entretiens_duree} /></p>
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
          {/* Questions, à la verticale sur tous les formats (demande de l'utilisateur) : question entre guillemets
              (à la place du numéro), objectif dessous (écart spacing/xs), trait pleine largeur entre deux questions
              (écart spacing/lg, comme les autres traits de la colonne). */}
          <div className="flex flex-col gap-sm">
            <p className="type-subheading">{t.entretiens_questions_label}</p>
            <ul className="flex flex-col gap-lg">
              {t.entretiens_questions.map(({ question, objectif }, i) => (
                <li key={question} className="flex flex-col gap-lg">
                  {i > 0 && <Divider />}
                  <div className="flex flex-col gap-xs">
                    <p className="type-body-regular text-pretty">«&nbsp;{question}&nbsp;»</p>
                    <p className="type-body-italic text-pretty">
                      <span className="text-text-brand-bright [font-weight:var(--typography-weight-paragraph-accentuation)]">{t.objectif}</span>&nbsp;: <Rich text={objectif} />
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </>
      }
      media={
        // Desktop : l'image tient dans la place visible sous les en-têtes, spacing/lg en haut et en bas (demande de
        // l'utilisateur) : largeur bornée à cette hauteur × proportions du cadre.
        <ScrollZoom className="project-desktop:max-w-[calc(var(--project-flash-visible-height)*var(--project-flash-entretiens-ratio))]">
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
          <div className="aspect-(--project-flash-benchmark-image-ratio) min-h-0 project-desktop:aspect-auto project-desktop:flex-1">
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
            {/* Bonus au style d'« Objectif : » (Entretiens), même écart spacing/xs sous le texte qu'il complète. */}
            <div className="flex flex-col gap-xs">
              <Bullets items={t.observation_deroule} />
              <p className="type-body-italic text-pretty">
                <span className="text-text-brand-bright [font-weight:var(--typography-weight-paragraph-accentuation)]">
                  {t.observation_bonus_label}
                </span>
                &nbsp;: <Rich text={t.observation_bonus} />
              </p>
            </div>
          </Field>
        </>
      }
      mediaFirst
      media={
        <Media>
          {/* Figma : image « Fill » sur toute la hauteur du bloc. */}
          <div className="relative aspect-(--project-flash-observation-ratio) overflow-hidden rounded-xs project-desktop:aspect-auto project-desktop:flex-1">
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
            <Bullets items={t.questionnaire_deroule} />
          </Field>
          <Divider />
          {/* Résultats : grille de 2 colonnes (gouttière spacing/lg, rangées spacing/sm) ; chiffre extra/datavizHugeNumber,
              légende body/regular (demande de l'utilisateur), écart spacing/sm. */}
          <div className="grid grid-cols-2 gap-x-lg gap-y-sm">
            <p className="type-subheading col-span-2">{t.questionnaire_resultats_label}</p>
            {t.questionnaire_resultats.map(({ chiffre, legende }) => (
              <div key={legende} className="flex flex-col gap-sm">
                <p className="type-extra-dataviz">{chiffre}</p>
                <p className="type-body-regular text-pretty">{legende}</p>
              </div>
            ))}
          </div>
        </>
      }
      media={
        <Media>
          {/* Questionnaire intégré (annotation Figma) : à la hauteur du bloc, défilé à l'intérieur ; pas plus haut que la
              place visible sous les en-têtes bloqués, centré dans le bloc (demande de l'utilisateur, comme l'audit).
              Mobile : même hauteur que les embeds Figma, --project-flash-embed-height-mobile (demande de l'utilisateur). */}
          <div className="flex size-full items-center">
            <iframe
              src={t.questionnaire_embed}
              title={t.questionnaire_lien_texte}
              loading="lazy"
              className="h-(--project-flash-embed-height-mobile) w-full rounded-xs border-0 project-desktop:h-full project-desktop:max-h-(--project-flash-visible-height)"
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

/** Arborescence : titre, trait, puis texte (moitié gauche) et tableau de post-it de la page Flash Invaders
    sur toute la largeur (Figma : grille de 2 colonnes, écart spacing/lg). */
function Arborescence() {
  return (
    <div className="flex w-full flex-col gap-lg py-xl project-desktop:py-xxl">
      {/* Titre et sous-titre comme le user journey (demande de l'utilisateur). */}
      <BlockTitle title={t.arborescence_titre} subtitle={t.arborescence_sous_titre} />
      <div className="grid w-full grid-cols-1 gap-lg project-desktop:grid-cols-2">
        {/* Mobile (proposition B choisie par l'utilisateur) : post-it regroupés par page, dans l'ordre du tableau
            (rangée puis colonne), chaque page dans une ligne à ouvrir. */}
        {/* Mobile : note de la légende avant la liste des pages, en body/regular et terminée par « : » (demande de
            l'utilisateur). */}
        <p className="type-body-regular text-pretty project-desktop:hidden">
          {t.arborescence_legende_note.replace(/\s*\.?$/, " :")}
        </p>
        <ArborescenceMobile
          className="project-desktop:hidden"
          groups={t.arborescence_legende.map(({ page, nom }) => ({
            page,
            nom,
            color: colorOf(page),
            items: t.arborescence_postits
              .filter((p) => p.page === page)
              .sort((a, b) => Number(a.ligne) - Number(b.ligne) || Number(a.colonne) - Number(b.colonne))
              .map(({ ligne, colonne, texte }) => ({ key: `${ligne}-${colonne}`, text: <Rich text={texte} /> })),
          }))}
        />
        {/* Tableau de post-it (Figma 6424:7732) : grille de 10 colonnes et 6 rangées égales, écart spacing/sm, hauteur
            fixe --project-flash-board-height ; post-it de la page Flash Invaders décalés d'une colonne (sa grille en a 12,
            la première vide). Légende sur les 2 dernières colonnes des rangées 5 et 6. Desktop et tablette. */}
        <div className="col-span-2 hidden h-(--project-flash-board-height) grid-cols-10 grid-rows-6 gap-sm project-desktop:grid">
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
            <p className="type-body-regular text-pretty">
              <Rich text={t.wireframe_deroule} />
            </p>
          </Field>
          <Divider />
          <Field label={t.wireframe_methode_label}>
            <p className="type-body-regular text-pretty">
              <Rich text={t.wireframe_methode} />
            </p>
          </Field>
        </>
      }
      media={
        /* Marges haut et bas spacing/lg, comme les autres médias (demande de l'utilisateur ; Figma : sans marges).
           Mobile (demande de l'utilisateur) : cadre pleine largeur, 3/5 de la hauteur de l'écran
           (--project-flash-embed-height-mobile). Tablette et desktop (demande de l'utilisateur) : toute la largeur de la
           colonne, à la place visible de l'écran sous l'en-tête du site et l'en-tête de phase, marges spacing/lg
           (--project-flash-visible-height). */
        <FixedMedia>
          <FigmaEmbed
            src={t.wireframe_embed}
            title={t.wireframe_titre}
            ratio="var(--project-flash-wireframe-ratio)"
            className="aspect-auto! h-(--project-flash-embed-height-mobile) project-desktop:h-(--project-flash-visible-height)"
          />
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
            <p className="type-body-regular text-pretty">
              <Rich text={t.design_system_texte} />
            </p>
          </Field>
          <Field label={t.design_system_univers_label}>
            <p className="type-body-regular text-pretty">
              <Rich text={t.design_system_univers} />
            </p>
          </Field>
          <Field label={t.design_system_composants_label}>
            <p className="type-body-regular text-pretty">
              <Rich text={t.design_system_composants} />
            </p>
          </Field>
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
            <p className="type-body-regular text-pretty">
              <Rich text={t.prototype_deroule} />
            </p>
          </Field>
        </>
      }
      media={
        <FixedMedia>
          {/* Figma : vidéo en « Fit » dans un cadre de 671,5 × 537 : le cadre de la vidéo (coins, contrôles) prend la
              taille de la vidéo (496 × 1072, comme la page Flash Invaders), toute la hauteur du cadre, centré. */}
          {/* Mobile (demande de l'utilisateur) : vidéo à la hauteur de la place visible de l'écran
              (--project-flash-visible-height), à ses proportions, centrée. */}
          <div className="flex w-full justify-center project-desktop:aspect-(--project-flash-prototype-ratio)">
            <ProjectVideo
              src={`${IMG}/prototype.mp4`}
              title={t.prototype_titre}
              ratio="496 / 1072"
              className="aspect-(--video-ratio) h-(--project-flash-visible-height) w-auto! project-desktop:h-full"
            />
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
            <p className="type-body-regular text-pretty">
              <Rich text={t.presentation_texte} />
            </p>
          </Field>
        </>
      }
      mediaFirst
      media={
        /* Figma : cadre de 380 avec ses propres marges haut et bas spacing/lg, dans la colonne déjà à spacing/lg
           (mobile : marges de la colonne seules, comme les autres médias ; cadre pleine largeur, 3/5 de la hauteur de
           l'écran, --project-flash-embed-height-mobile, demande de l'utilisateur). */
        <FixedMedia>
          <div className="project-desktop:py-lg">
            <FigmaEmbed src={t.presentation_embed} title={t.presentation_titre} ratio="var(--project-flash-presentation-ratio)"
              className="not-tablet:aspect-auto! not-tablet:h-(--project-flash-embed-height-mobile)"
            />
          </div>
        </FixedMedia>
      }
    />
  );
}

export function FlashInvadersContent() {
  const blocks = [<Entretiens key="e" />, <Audit key="a" />, <Benchmark key="b" />, <Observation key="o" />, <Questionnaire key="q" />];
  return (
    <div className="flex w-full flex-col pt-xxl text-text-neutral-white [counter-reset:project-block]">
      {/* Contexte : titre et rôles sur la première ligne, texte dessous. Desktop : même découpe que les blocs (deux moitiés
          séparées par la place du trait vertical de 1 px et deux écarts spacing/lg), alignée sur le bouton « précédente » et
          le texte de droite des blocs (demande de l'utilisateur). Mobile : rôles tout en haut. */}
      <div className="grid grid-cols-1 gap-lg px-md pb-lg project-desktop:grid-cols-[1fr_1px_1fr] project-desktop:px-lg">
        <h2 className="type-h4 project-desktop:col-start-1">{t.contexte_titre}</h2>
        <ul className="type-swiss-accentuation -order-1 flex flex-wrap items-center gap-lg project-desktop:order-none project-desktop:col-start-3 project-desktop:justify-end">
          {t.roles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
        {/* Comme graine (demande de l'utilisateur) : deux paragraphes body/regular côte à côte, une moitié chacun. */}
        {t.contexte_paragraphes.map((paragraph, i) => (
          <p key={paragraph} className={`type-body-regular text-pretty ${i === 0 ? "project-desktop:col-start-1" : "project-desktop:col-start-3"}`}>
            <Rich text={paragraph} />
          </p>
        ))}
        {/* Note sur les « joueurs », en italique sous « C'est un projet scolaire… » (demande de l'utilisateur). */}
        <p className="type-body-italic text-pretty project-desktop:col-start-3">
          <Rich text={t.contexte_note} />
        </p>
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
            blocks: 5,
            content: (
              <>
                <div className="flex w-full flex-col px-md project-desktop:px-lg">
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
            blocks: 2,
            content: (
              <>
                <div className="flex w-full flex-col px-md project-desktop:px-lg">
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
            blocks: 3,
            content: <PhaseBlocks blocks={[<Arborescence key="a" />, <Wireframe key="w" />, <DesignSystem key="d" />]} />,
          },
          {
            // Livrer (Figma 6448:8270, en-tête recopié de Développer dans la maquette : textes de Livrer) : prototype, présentation.
            title: t.phase_4_titre,
            number: t.phase_4_numero,
            subtitle: t.phase_4_sous_titre,
            methode: "livrer",
            blocks: 2,
            content: <PhaseBlocks blocks={[<Prototype key="p" />, <Presentation key="s" />]} />,
          },
        ]}
      />
    </div>
  );
}
