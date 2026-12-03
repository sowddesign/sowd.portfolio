import fs from "node:fs";
import path from "node:path";
import { Fragment, type ReactNode } from "react";
import sharp from "sharp";
import { graine as t } from "@/content/texts";
import { HyperLink } from "@/components/ui/HyperLink";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { TextualButton } from "@/components/ui/TextualButton";
import { RichLines } from "@/components/ui/RichText";
import { parseLine } from "@/lib/markdown";
import { Phases } from "./FlashInvadersMedia";
import { GraineBenchmark, GraineJeux, GraineWireframes } from "./GraineBenchmark";
import { GrainePersona, GraineUserJourney } from "./GraineDefinir";
import { ArborescenceSchema, ImagesCarousel } from "./GraineDevelopper";
import { Block, BlockTitle, Divider, Field, FixedMedia, Media, PhaseBlocks } from "./ProjectBlocks";

/*
 * Page projet graine — maquette Figma « body/projetDescription » (fichier content, node 6474:45846), construite sur le
 * modèle de Flash Invaders (demande de l'utilisateur) : contexte en 4 colonnes, phases une à la fois avec en-tête bloqué,
 * blocs texte | média séparés par un trait, encart en bas de phase.
 * Phases Découvrir, Définir, Développer et Livrer (vide pour l'instant, demande de l'utilisateur) ; l'encart de Livrer
 * ramène au début, comme Flash Invaders.
 * Textes : content/projects/graine/page.md.
 */

const IMG = "/projects/graine";
const FILE = "content/projects/graine/page.md";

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

/** Image d'idée (Figma « Fit » sur fond blanc, coins corner/xs) : remplit sa part de la hauteur du bloc en desktop. */
function IdeaImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-(--project-graine-idees-ratio) overflow-hidden rounded-xs bg-background-neutral-white project-desktop:aspect-auto project-desktop:min-h-0 project-desktop:flex-1">
      <ProjectImage
        src={src}
        alt={alt}
        mobile={{ mode: "fit", ratio: "671.5 / 328" }}
        desktop={{ mode: "fit", ratio: "671.5 / 328" }}
        sizes="(width > 1300px) 50vw, 100vw"
        className="absolute! inset-0 aspect-auto! h-full max-w-full!"
      />
    </div>
  );
}

/** Fichiers d'une liste séparée par des virgules, présents dans public/projects/graine/ (un visuel pas encore fourni
    n'est pas affiché). */
function existing(list: string) {
  return list
    .split(",")
    .map((file) => file.trim())
    .filter(Boolean)
    .filter((file) => fs.existsSync(path.join(process.cwd(), "public", IMG, file)));
}

/** Proportions (largeur / hauteur) de l'image la plus haute d'une liste : en mobile, le cadre prend la hauteur de son
    contenu, sans bandes vides (demande de l'utilisateur). */
async function tallestRatio(files: string[]) {
  const sizes = await Promise.all(files.map((file) => sharp(path.join(process.cwd(), "public", IMG, file)).metadata()));
  const [first, ...rest] = sizes.map(({ width = 1, height = 1 }) => ({ width, height }));
  const tallest = rest.reduce((a, b) => (b.width / b.height < a.width / a.height ? b : a), first);
  return `${tallest.width} / ${tallest.height}`;
}

/** Liste numérotée comme celles de la méthode (numéro body/accentuation, écart spacing/sm). */
function Numbered({ items }: { items: string[] }) {
  return (
    <ol className="flex flex-col gap-sm">
      {items.map((item, i) => (
        <li key={item} className="flex items-start gap-sm">
          <span className="type-body-accentuation w-(--p-number-20) shrink-0">{i + 1}.</span>
          <p className="type-body-regular min-w-0 flex-1 text-pretty">
            <Rich text={item} />
          </p>
        </li>
      ))}
    </ol>
  );
}

/* ---------- Blocs de la phase Découvrir ---------- */

/** Mindmapping et brainstorming : texte à gauche, deux images à droite (une par méthode), séparées par un trait. */
function Idees() {
  return (
    <Block
      text={
        <>
          <BlockTitle title={t.idees_titre} />
          <Field label={t.mindmapping_label}>
            <p className="type-body-regular text-pretty">{t.mindmapping_texte}</p>
          </Field>
          <Divider />
          <Field label={t.brainstorming_label}>
            <p className="type-body-regular text-pretty">{t.brainstorming_texte}</p>
            {/* Annotation Figma : numéros comme les listes numérotées de la méthode (body/accentuation), en blanc. */}
            <Numbered items={t.brainstorming_idees} />
            <p className="type-body-italic text-pretty">
              <Rich text={t.brainstorming_finale} />
            </p>
          </Field>
        </>
      }
      media={
        <Media>
          <div className="flex flex-col gap-lg project-desktop:h-full">
            <IdeaImage src={`${IMG}/mindmap.webp`} alt={t.mindmapping_image_description} />
            <Divider />
            <IdeaImage src={`${IMG}/brainstorm.webp`} alt={t.brainstorming_image_description} />
          </div>
        </Media>
      }
    />
  );
}

/** Recherche documentaire : image à gauche (Figma « Fit », cadre 671,5 × 439), chiffres clés à droite. */
function Recherche() {
  return (
    <Block
      mediaFirst
      text={
        <>
          <BlockTitle title={t.recherche_titre} />
          {/* Grille de 2 colonnes (écarts spacing/lg) : chiffre headings/H4, légende captionText/regular, source en lien
              captionText/small (demande de l'utilisateur), écarts spacing/sm. Mobile : une colonne (choix validé par l'utilisateur). */}
          <div className="grid grid-cols-1 gap-lg project-desktop:grid-cols-2">
            <p className="type-body-accentuation project-desktop:col-span-2">{t.chiffres_label}</p>
            {t.chiffres.map(({ chiffre, legende, source, lien }) => (
              <div key={chiffre} className="flex flex-col gap-sm">
                <p className="type-h4 whitespace-nowrap">{chiffre}</p>
                <p className="type-caption-regular text-pretty">{legende}</p>
                <p className="text-pretty">
                  <HyperLink href={lien} size="small" background="dark">
                    {source}
                  </HyperLink>
                </p>
              </div>
            ))}
            <p className="type-body-italic text-pretty project-desktop:col-span-2">
              <Rich text={t.freins} />
            </p>
          </div>
        </>
      }
      media={
        <FixedMedia>
          <ProjectImage
            src={`${IMG}/recherche.webp`}
            alt={t.recherche_image_description}
            mobile={{ mode: "fit", ratio: "var(--project-graine-recherche-ratio)" }}
            desktop={{ mode: "fit", ratio: "var(--project-graine-recherche-ratio)" }}
            sizes="(width > 1300px) 50vw, 100vw"
            className="max-w-full!"
          />
        </FixedMedia>
      }
    />
  );
}

/** Questionnaire : déroulé et résultats à gauche, questionnaire intégré à droite (comme Flash Invaders). */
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
          {/* Questionnaire intégré (annotation Figma) : à la hauteur du bloc, défilé à l'intérieur, pas plus haut que la
              place visible sous les en-têtes bloqués, centré (comme Flash Invaders). */}
          <div className="flex size-full items-center">
            <iframe
              src={t.questionnaire_embed}
              title={t.questionnaire_titre}
              loading="lazy"
              className="h-(--project-flash-embed-height-mobile) w-full rounded-xs border-0 project-desktop:h-full project-desktop:max-h-(--project-flash-visible-height)"
            />
          </div>
        </Media>
      }
    />
  );
}

/* ---------- Bloc de la phase Définir ---------- */

/** Problématique (texte provisoire, demande de l'utilisateur) : texte à gauche, image à droite (cadre 671,5 × 377,72). */
async function Problematique() {
  const text = (
    <>
      <BlockTitle title={t.problematique_titre} />
      <Field label={t.problematique_label}>
        <p className="type-body-regular text-pretty">
          <Rich text={t.problematique_texte} />
        </p>
      </Field>
    </>
  );
  const [image] = existing(t.problematique_image);
  if (!image) return <div className="flex flex-col gap-lg py-lg">{text}</div>;
  return (
    <Block
      text={text}
      media={
        <FixedMedia>
          {/* Mobile : cadre aux proportions de l'image (pas de bandes vides) ; tablette et desktop : hauteur Figma. */}
          <div className="relative overflow-hidden rounded-xs project-desktop:h-(--project-graine-media-height)">
            <ProjectImage
              src={`${IMG}/${image}`}
              alt={t.problematique_image_description}
              mobile={{ mode: "fit", ratio: await tallestRatio([image]) }}
              desktop={{ mode: "fit", ratio: "671.5 / 377.72" }}
              sizes="(width > 1300px) 50vw, 100vw"
              className="max-w-full! project-desktop:absolute! project-desktop:inset-0 project-desktop:aspect-auto! project-desktop:h-full"
            />
          </div>
        </FixedMedia>
      }
    />
  );
}

/* ---------- Blocs de la phase Développer ---------- */

/** Atelier d'idéation : carrousel des écrans dessinés à gauche (défilement automatique, en boucle), texte à droite. */
function Atelier() {
  return (
    <Block
      mediaFirst
      text={
        <>
          <BlockTitle title={t.atelier_titre} />
          <Field label={t.atelier_organisation_label}>
            <p className="type-body-regular text-pretty">{t.atelier_organisation}</p>
          </Field>
          <Field label={t.atelier_deroule_label}>
            <Numbered items={t.atelier_deroule} />
          </Field>
        </>
      }
      media={
        <FixedMedia>
          {/* Toute la largeur de la colonne, marges spacing/lg en haut et en bas (demande de l'utilisateur). */}
          <ImagesCarousel
            files={existing(t.atelier_ecrans)}
            description={t.atelier_image_description}
            labels={{ previous: t.atelier_precedente, next: t.atelier_suivante }}
            autoplay
            fullWidth
          />
        </FixedMedia>
      }
    />
  );
}

/** Arborescence : méthode à gauche, schéma interactif à droite. */
function Arborescence() {
  return (
    <Block
      text={
        <>
          <BlockTitle title={t.arborescence_titre} />
          <Field label={t.arborescence_methode_label}>
            <div className="flex flex-col">
              {t.arborescence_methode.map((line) => (
                <p key={line} className="type-body-regular text-pretty">
                  {line}
                </p>
              ))}
            </div>
            <Bullets items={t.arborescence_groupes} />
          </Field>
        </>
      }
      media={
        <FixedMedia>
          <ArborescenceSchema />
        </FixedMedia>
      }
    />
  );
}

/** Étapes du scénario : une ligne qui commence par « - » s'ajoute en sous-liste à l'étape d'avant. */
function scenarioSteps() {
  const steps: { text: string; sub: string[] }[] = [];
  for (const line of t.scenario_etapes) {
    if (line.startsWith("- ")) {
      const last = steps.at(-1);
      if (!last) fail("« scenario_etapes » commence par une sous-liste (« - »).");
      last.sub.push(line.slice(2));
    } else steps.push({ text: line, sub: [] });
  }
  return steps;
}

/** Scénario d'usage : visuel à gauche (pleine largeur, sans carrousel), qui reste sous les en-têtes et descendent le long du bloc (comme la photo des
    entretiens de Flash Invaders, sans zoom, demande de l'utilisateur), texte à droite. */
async function Scenario() {
  const visuels = existing(t.scenario_visuels);
  const text = (
    <>
      <BlockTitle title={t.scenario_titre} subtitle={t.scenario_sous_titre} />
      <Field label={t.scenario_mission}>
        <ul className="type-body-regular list-disc ps-lg text-pretty">
          {scenarioSteps().map(({ text, sub }) => (
            <li key={text}>
              {text}
              {sub.length > 0 && (
                <ul className="list-[circle] ps-lg">
                  {sub.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </Field>
    </>
  );
  if (visuels.length === 0) return <div className="flex flex-col gap-lg py-lg">{text}</div>;
  return (
    <Block
      mediaFirst
      text={text}
      media={
        <div className="flex min-w-0 flex-1 flex-col self-stretch py-lg">
          {/* Image seule, toute la largeur de la colonne, aux proportions de l'image (demande de l'utilisateur). */}
          <div className="sticky top-(--project-flash-sticky-top) w-full overflow-hidden rounded-xs">
            <ProjectImage
              src={`${IMG}/${visuels[0]}`}
              alt={t.scenario_visuel_description}
              mobile={{ mode: "fit", ratio: await tallestRatio([visuels[0]]) }}
              desktop={{ mode: "fit", ratio: await tallestRatio([visuels[0]]) }}
              sizes="(width > 1300px) 50vw, 100vw"
              className="max-w-full!"
            />
          </div>
        </div>
      }
    />
  );
}

/** Concept art : visuels à gauche, texte à droite (lien vers l'artiste). */
async function ConceptArt() {
  const visuels = existing(t.concept_visuels);
  const text = (
    <>
      <BlockTitle title={t.concept_titre} subtitle={t.concept_sous_titre} />
      <p className="type-body-regular text-pretty">
        <Rich text={t.concept_texte} />
      </p>
      <Field label={t.concept_apport_label}>
        <p className="type-body-regular text-pretty">{t.concept_apport}</p>
      </Field>
    </>
  );
  if (visuels.length === 0) return <div className="flex flex-col gap-lg py-lg">{text}</div>;
  return (
    <Block
      mediaFirst
      text={text}
      media={
        <FixedMedia>
          <div className="flex h-full items-center">
            <ImagesCarousel
              files={visuels}
              description={t.concept_visuel_description}
              ratio={await tallestRatio(visuels)}
              labels={{ previous: t.concept_precedent, next: t.concept_suivant }}
              ratioEverywhere
            />
          </div>
        </FixedMedia>
      }
    />
  );
}

/* ---------- Blocs de la phase Livrer ---------- */

/** Image d'une colonne média de Livrer : toute la largeur de la colonne, aux proportions de l'image (Figma : cadres à la
    taille de l'image), coins corner/xs. ratio : cadre Figma plus large que l'image (logo en sticker, Figma « Fit »). */
async function LivrerImage({ file, alt, ratio }: { file: string; alt: string; ratio?: string }) {
  const frame = ratio ?? (await tallestRatio([file]));
  return (
    <ProjectImage
      src={`${IMG}/${file}`}
      alt={alt}
      mobile={{ mode: "fit", ratio: frame }}
      desktop={{ mode: "fit", ratio: frame }}
      sizes="(width > 1300px) 50vw, 100vw"
      className="max-w-full!"
    />
  );
}

/** Colonne média de Livrer : groupes d'images séparés par un trait (écarts spacing/lg) ; images d'un même groupe,
    écart spacing/sm. */
function LivrerMedia({ groups }: { groups: ReactNode[][] }) {
  return (
    <FixedMedia>
      <div className="flex flex-col gap-lg">
        {groups.map((group, i) => (
          <Fragment key={i}>
            {i > 0 && <Divider />}
            <div className="flex flex-col gap-sm">{group}</div>
          </Fragment>
        ))}
      </div>
    </FixedMedia>
  );
}

/** Direction artistique : texte à gauche, stickers, palette, couleurs de signaux et typographies à droite. */
function DirectionArtistique() {
  return (
    <Block
      text={
        <>
          <BlockTitle title={t.da_titre} subtitle={t.da_sous_titre} />
          <Field label={t.da_ton_label}>
            <p className="type-body-regular text-pretty">{t.da_ton}</p>
          </Field>
          <Field label={t.da_stickers_label}>
            <div className="flex flex-col">
              <p className="type-body-regular text-pretty">{t.da_stickers}</p>
              <Bullets items={t.da_stickers_liste} />
            </div>
          </Field>
          <Divider />
          <Field label={t.da_couleurs_label}>
            <p className="type-body-regular text-pretty">{t.da_couleurs}</p>
            <p className="type-caption-italic text-pretty">{t.da_couleurs_note}</p>
          </Field>
          <Field label={t.da_signaux_label}>
            <p className="type-body-regular text-pretty">{t.da_signaux}</p>
            <div className="flex flex-col">
              <p className="type-body-regular text-pretty">{t.da_signaux_iteration}</p>
              <Bullets items={t.da_signaux_liste} />
            </div>
            <p className="type-caption-italic text-pretty">{t.da_signaux_note}</p>
          </Field>
          <Divider />
          <Field label={t.da_typographies_label}>
            <p className="type-body-regular text-pretty">{t.da_typographies}</p>
          </Field>
        </>
      }
      media={
        <LivrerMedia
          groups={[
            [<LivrerImage key="s" file="da-stickers.webp" alt={t.da_stickers_image_description} />],
            [
              <LivrerImage key="p" file="da-palette.webp" alt={t.da_palette_image_description} />,
              <LivrerImage key="c" file="da-coolors.webp" alt={t.da_coolors_image_description} />,
            ],
            [<LivrerImage key="g" file="da-signaux.webp" alt={t.da_signaux_image_description} />],
            [<LivrerImage key="t" file="da-typographies.webp" alt={t.da_typographies_image_description} />],
          ]}
        />
      }
    />
  );
}

/** Logo : essais du logotype et logo en sticker à gauche, texte à droite. */
function Logo() {
  return (
    <Block
      mediaFirst
      text={
        <>
          <BlockTitle title={t.logo_titre} />
          <Field label={t.logo_nom_label}>
            <p className="type-body-regular text-pretty">{t.logo_nom}</p>
          </Field>
          <Field label={t.logo_logotype_label}>
            <p className="type-body-regular text-pretty">{t.logo_logotype}</p>
          </Field>
          <Divider />
          <Field label={t.logo_adaptation_label}>
            <p className="type-body-regular text-pretty">{t.logo_adaptation}</p>
          </Field>
        </>
      }
      media={
        <LivrerMedia
          groups={[
            [<LivrerImage key="n" file="logo-noms.webp" alt={t.logo_noms_image_description} />],
            [
              <LivrerImage
                key="s"
                file="logo-sticker.webp"
                alt={t.logo_sticker_image_description}
                ratio="var(--project-graine-logo-ratio)"
              />,
            ],
          ]}
        />
      }
    />
  );
}

/** Design system et UI kit : texte à gauche, base du bouton et ses variantes à droite. */
function DesignSystem() {
  return (
    <Block
      text={
        <>
          <BlockTitle title={t.ds_titre} />
          <Field label={t.ds_variables_label}>
            <p className="type-body-regular text-pretty">{t.ds_variables}</p>
          </Field>
          <Field label={t.ds_composants_label}>
            <p className="type-body-regular text-pretty">{t.ds_composants}</p>
          </Field>
        </>
      }
      media={
        <LivrerMedia
          groups={[
            [<LivrerImage key="c" file="ds-composants.webp" alt={t.ds_composants_image_description} />],
            [<LivrerImage key="b" file="ds-boutons.webp" alt={t.ds_boutons_image_description} />],
          ]}
        />
      }
    />
  );
}

/** Documentation design : livre Heyzine à gauche (le même que dans la synthèse des recherches de la méthode : bordure
    border/neutral/black, coins corner/xs, 16:9, 4:5 en mobile), texte et lien vers le livre à droite. */
function Documentation() {
  return (
    <Block
      mediaFirst
      text={
        <>
          <BlockTitle title={t.documentation_titre} />
          <Field label={t.documentation_label}>
            <p className="type-body-regular text-pretty">{t.documentation_texte}</p>
            {/* Figma : textualButton secondaire blanc, icône à droite ; sortie du site : ArrowUpRight, nouvel onglet. */}
            <div>
              <TextualButton variant="secondary" color="white" icon="ArrowUpRight" iconPosition="right" href={t.documentation_lien} newTab>
                {t.documentation_bouton}
              </TextualButton>
            </div>
          </Field>
        </>
      }
      media={
        <FixedMedia>
          <iframe
            src={t.documentation_lien}
            title={t.documentation_embed_description}
            allow="autoplay; fullscreen; clipboard-write"
            allowFullScreen
            loading="lazy"
            className="block aspect-4/5 w-full rounded-xs border border-border-neutral-black project-desktop:aspect-video"
          />
        </FixedMedia>
      }
    />
  );
}

export function GraineContent() {
  return (
    <div className="flex w-full flex-col pt-xxl text-text-neutral-white">
      {/* Contexte : grille de 4 colonnes (gouttière spacing/lg) ; titre et rôles sur la première ligne, texte dessous
          (comme Flash Invaders ; mobile : rôles tout en haut). */}
      <div className="grid grid-cols-4 gap-lg px-md pb-lg project-desktop:px-lg">
        <h2 className="type-h4 col-span-4 project-desktop:col-span-2">{t.contexte_titre}</h2>
        <ul className="type-swiss-accentuation -order-1 col-span-4 flex flex-wrap items-center gap-lg project-desktop:order-none project-desktop:col-span-2 project-desktop:justify-end">
          {t.roles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
        {/* Figma : deux paragraphes body/regular côte à côte, deux colonnes chacun. */}
        {t.contexte_paragraphes.map((paragraph) => (
          <p key={paragraph} className="type-body-regular col-span-4 text-pretty project-desktop:col-span-2">
            <Rich text={paragraph} />
          </p>
        ))}
      </div>
      <Divider />
      <Phases
        labels={{ methode: t.encart_methode, suite: t.encart_suite, debut: t.encart_debut }}
        phases={[
          {
            title: t.phase_1_titre,
            number: t.phase_1_numero,
            subtitle: t.phase_1_sous_titre,
            methode: "decouvrir",
            outro: t.phase_1_encart,
            content: (
              <PhaseBlocks blocks={[<Idees key="i" />, <Recherche key="r" />, <Questionnaire key="q" />, <GraineBenchmark key="b" />]} />
            ),
          },
          {
            // Définir (Figma 6474:44084) : persona, user journey, problématique, séparés par un trait.
            title: t.phase_2_titre,
            number: t.phase_2_numero,
            subtitle: t.phase_2_sous_titre,
            methode: "definir",
            outro: t.phase_2_encart,
            content: (
              <PhaseBlocks blocks={[<GrainePersona key="p" />, <GraineUserJourney key="u" />, <Problematique key="q" />]} />
            ),
          },
          {
            // Développer (Figma 6474:44450) : benchmark des jeux, atelier, arborescence, scénario, wireframes, concept art.
            title: t.phase_3_titre,
            number: t.phase_3_numero,
            subtitle: t.phase_3_sous_titre,
            methode: "developper",
            outro: t.phase_3_encart,
            content: (
              <PhaseBlocks
                blocks={[
                  <GraineJeux key="j" />,
                  <Atelier key="a" />,
                  <Arborescence key="r" />,
                  <Scenario key="s" />,
                  <GraineWireframes key="w" />,
                  <ConceptArt key="c" />,
                ]}
              />
            ),
          },
          {
            // Livrer (Figma 6474:44670) : direction artistique, logo, design system, documentation.
            title: t.phase_4_titre,
            number: t.phase_4_numero,
            subtitle: t.phase_4_sous_titre,
            methode: "livrer",
            outro: t.phase_4_encart,
            content: (
              <PhaseBlocks
                blocks={[<DirectionArtistique key="d" />, <Logo key="l" />, <DesignSystem key="s" />, <Documentation key="o" />]}
              />
            ),
          },
        ]}
      />
    </div>
  );
}
