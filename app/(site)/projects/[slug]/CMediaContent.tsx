import type { CSSProperties, ReactNode } from "react";
import { cMedia as t } from "@/content/texts";
import { ProjectImage, type ImageFraming } from "@/components/ui/ProjectImage";
import { RichLines } from "@/components/ui/RichText";
import { SchemaUXEquipe } from "@/components/ui/SchemaUXEquipe";
import { parseLine } from "@/lib/markdown";
import { Phases } from "./FlashInvadersMedia";
import { Block, BlockTitle, Divider, Field, FixedMedia, Media, PhaseBlocks } from "./ProjectBlocks";

/*
 * Contenu de la page projet C-Média — maquette Figma (fichier content, section 6468:11655), sur le modèle de la page
 * Flash Invaders (demande de l'utilisateur) : contexte, puis trois phases (L'entreprise 6468:9021, Les projets
 * 6468:10032, Apprentissages 6468:10485). Desktop : phases à la suite, en-tête bloqué (sans encart en bas,
 * demande de l'utilisateur). Mobile : phases en accordéon, comme Flash Invaders.
 * Chaque bloc : texte | trait vertical | média (deux moitiés) ; Apprentissages : média à gauche un bloc sur deux.
 * Textes : ceux de content/projects/c-media/page.md, déjà relus (libellés repris de la maquette) ; rôles : ceux de
 * l'introduction au projet de la méthode. Images provisoires (images actuelles de la page) en attendant les bonnes.
 */

const IMG = "/projects/c-media";
const FILE = "content/projects/c-media/page.md";

function fail(message: string): never {
  throw new Error(`${FILE} : ${message}`);
}

/** Texte avec mise en forme (gras, italique, liens) et retours à la ligne « \n ». */
function Rich({ text, size = "body" }: { text: string; size?: "body" | "caption" }) {
  return <RichLines lines={text.split("\n").map((line) => parseLine(line, fail))} size={size} background="dark" />;
}

/** Texte suivi d'un « L'enjeu : » ou « A l'avenir : » dont le libellé est en text/brand/bright (body/italic). */
function Highlight({ label, text }: { label: string; text: ReactNode }) {
  return (
    <p className="type-body-italic text-pretty">
      <span className="text-text-brand-bright">{label}</span> : {text}
    </p>
  );
}

/** Image qui remplit la colonne média (Figma « Fill ») ; mobile : proportions du cadre Figma. */
/* fixed : ratio gardé aussi en desktop, l'image donne la hauteur du bloc si elle dépasse le texte
   (images 1. 2. 3. des projets, 16:9, demande de l'utilisateur). */
function FillImage({ src, ratio, fixed = false }: { src: string; ratio: string; fixed?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${fixed ? "" : "project-desktop:flex-1"}`} style={{ aspectRatio: ratio }}>
      <ProjectImage
        src={`${IMG}/${src}`}
        mobile={{ mode: "fill", ratio }}
        desktop={{ mode: "fill", ratio }}
        sizes="(width > 740px) 50vw, 100vw"
        className="absolute! inset-0 aspect-auto! h-full max-w-full!"
      />
    </div>
  );
}

/* Logos Cegedim et C-Média, blancs (shape/neutral/white, SVG en masque) : C-Média à la hauteur de la rangée (130),
   Cegedim à 61,157 (Figma). */
function Logo({ file, ratio, label, className = "" }: { file: string; ratio: string; label: string; className?: string }) {
  const style = { "--logo-url": `url(${IMG}/${file})`, aspectRatio: ratio } as CSSProperties;
  return (
    <span
      role="img"
      aria-label={label}
      style={style}
      className={`block max-w-full bg-shape-neutral-white [mask:var(--logo-url)_center/contain_no-repeat] ${className}`}
    />
  );
}

/* ---------- Phase 1 : L'entreprise (Figma 6468:9021) ---------- */

function Entreprise() {
  return (
    <Block
      textSpacing="xxl"
      text={
        <>
          <BlockTitle title={t.entreprise_groupe_titre} />
          <div className="type-body-regular flex flex-col gap-sm text-pretty">
            <p>{t.entreprise_groupe_texte}</p>
            <p>{t.entreprise_filiale_texte}</p>
            <p>{t.entreprise_solutions_texte}</p>
          </div>
        </>
      }
      media={
        <FixedMedia spacing="xxl">
          {/* Logos séparés par un trait vertical, trait, puis image et canaux (écart spacing/lg ; Figma : 10 entre
              l'image et les canaux, sans variable → spacing/sm). */}
          <div className="flex flex-col gap-lg">
            <div className="flex h-(--project-cmedia-logos-height) items-center gap-lg">
              <div className="flex min-w-0 flex-1 justify-center">
                <Logo file="logo-cegedim.svg" ratio="448 / 97.8519" label={t.entreprise_logo_groupe} className="h-(--project-cmedia-logo-groupe-height)" />
              </div>
              <Divider vertical />
              <div className="flex min-w-0 flex-1 justify-center">
                <Logo file="logo-cmedia.svg" ratio="347.26 / 170.369" label={t.entreprise_logo_filiale} className="h-(--project-cmedia-logos-height)" />
              </div>
            </div>
            <Divider />
            <div className="flex items-start gap-sm">
              <div className="relative h-(--project-cmedia-entreprise-image-height) min-w-0 flex-1 overflow-hidden">
                <ProjectImage
                  src={`${IMG}/entreprise.webp`}
                  mobile={{ mode: "fill", ratio: "auto" }}
                  desktop={{ mode: "fill", ratio: "auto" }}
                  sizes="(width > 740px) 40vw, 70vw"
                  className="absolute! inset-0 aspect-auto! h-full max-w-full!"
                />
              </div>
              <ul className="type-swiss-accentuation flex flex-col gap-lg">
                {t.entreprise_canaux.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </FixedMedia>
      }
    />
  );
}

function Equipe() {
  return (
    <Block
      textSpacing="xxl"
      mediaFirst
      text={
        <>
          <BlockTitle title={t.equipe_titre} />
          <Field label={t.equipe_label}>
            <div className="type-body-regular flex flex-col gap-sm text-pretty">
              <p>{t.equipe_texte_1}</p>
              <p>{t.equipe_texte_2}</p>
              <p>{t.equipe_texte_3}</p>
              <p>{t.equipe_texte_4}</p>
            </div>
          </Field>
        </>
      }
      media={
        <FixedMedia spacing="xxl">
          <SchemaUXEquipe
            className="h-full"
            avatars={{
              leadUX: `${IMG}/equipe-avatar-lead.webp`,
              po: `${IMG}/equipe-avatar-po.webp`,
              moi: `${IMG}/equipe-avatar-moi.webp`,
              devs: `${IMG}/equipe-avatar-devs.webp`,
            }}
            texts={{
              lead: t.schema_lead,
              leadLabel: t.schema_lead_label,
              leadShort: t.schema_lead_court,
              po: t.schema_po,
              poLabel: t.schema_po_label,
              moi: t.schema_moi,
              moiLabel: t.schema_moi_label,
              moiShort: t.schema_moi_court,
              devs: t.schema_devs,
              devsLabel: t.schema_devs_label,
              devsShort: t.schema_devs_court,
              validation: t.schema_validation,
              cadrage: t.schema_cadrage,
              specificationsDesktop: t.schema_specifications_desktop,
              specificationsMobile: t.schema_specifications_mobile,
              retours: t.schema_retours,
              apprentissages: t.schema_apprentissages,
            }}
          />
        </FixedMedia>
      }
    />
  );
}

/* ---------- Phase 2 : Les projets (Figma 6468:10032) ---------- */

type Action = { title: string; text: string; note?: string; image: ReactNode };

/** Image d'une action de « Mon intervention » : en desktop, même hauteur pour toutes (344) et largeur de la colonne,
    image en « Fill » ; la hauteur fixée prime sur le ratio du cadre. */
function ActionImg({ src, mobile }: { src: string; mobile: ImageFraming }) {
  return (
    <ProjectImage
      src={`${IMG}/${src}`}
      mobile={mobile}
      desktop={{ mode: "fill", ratio: "auto" }}
      breakpoint="project"
      className="max-w-full! project-desktop:h-(--project-intervention-image-height)"
    />
  );
}

/* Colonne de chaque action en desktop (classes écrites en entier pour Tailwind). */
const actionColumns = ["project-desktop:col-start-1", "project-desktop:col-start-2", "project-desktop:col-start-3"];

/** Projet : texte (titre numéroté, texte, enjeu) | image, trait, puis « Mon intervention : » sur 3 colonnes
    (textes captionText, puis images). Mobile : chaque action, son texte puis son image. */
function Projet({
  number,
  title,
  text,
  enjeu,
  image,
  actions,
}: {
  number: number;
  title: string;
  text: string;
  enjeu: string;
  image: { src: string; ratio: string };
  actions: [Action, Action, Action];
}) {
  const colon = enjeu.indexOf(":");
  return (
    <div className="flex w-full flex-col">
      <Block
        textSpacing="xxl"
        text={
          <>
            <BlockTitle title={`${number}. ${title}`} />
            <div className="flex flex-col gap-sm">
              <p className="type-body-regular text-pretty">{text}</p>
              <Highlight label={enjeu.slice(0, colon).trim()} text={enjeu.slice(colon + 1).trim()} />
            </div>
          </>
        }
        media={
          <FixedMedia spacing="xxl">
            <FillImage src={image.src} ratio={image.ratio} fixed />
          </FixedMedia>
        }
      />
      <Divider />
      <div className="grid grid-cols-1 gap-lg py-lg project-desktop:grid-cols-3">
        <p className="type-body-accentuation project-desktop:col-span-3">{t.projets_intervention}</p>
        {actions.map((action, i) => (
          <div key={action.title} className="flex flex-col gap-xs project-desktop:contents">
            <div className={`flex flex-col gap-sm project-desktop:row-start-2 ${actionColumns[i]}`}>
              <p className="type-caption-accentuation">{action.title}</p>
              <p className="type-caption-regular text-pretty">
                <Rich text={action.text} size="caption" />
              </p>
              {action.note && (
                <p className="type-caption-italic text-pretty">
                  <Rich text={action.note} size="caption" />
                </p>
              )}
            </div>
            <div className={`project-desktop:row-start-3 ${actionColumns[i]}`}>{action.image}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const projets = (
  <div className="flex w-full flex-col px-md project-desktop:px-lg">
    <Projet
      number={1}
      title={t.projet_1_titre}
      text={t.projet_1_texte}
      enjeu={t.projet_1_enjeu}
      image={{ src: "app-mobile-couverture.webp", ratio: "16 / 9" }}
      actions={[
        {
          title: t.projet_1_action_1_titre,
          text: t.projet_1_action_1_texte,
          image: <ActionImg src="app-mobile-1.webp" mobile={{ mode: "crop", ratio: "354 / 272", crop: [1, 1.001, 0, 0] }} />,
        },
        {
          title: t.projet_1_action_2_titre,
          text: t.projet_1_action_2_texte,
          image: <ActionImg src="app-mobile-2.webp" mobile={{ mode: "crop", ratio: "354 / 348", crop: [0.666, 1, 0, 0] }} />,
        },
        {
          title: t.projet_1_action_3_titre,
          text: t.projet_1_action_3_texte,
          image: <ActionImg src="app-mobile-3.webp" mobile={{ mode: "fit", ratio: "354 / 275" }} />,
        },
      ]}
    />
    <Divider />
    <Projet
      number={2}
      title={t.projet_2_titre}
      text={t.projet_2_texte}
      enjeu={t.projet_2_enjeu}
      image={{ src: "progiciel-couverture.webp", ratio: "16 / 9" }}
      actions={[
        {
          title: t.projet_2_action_1_titre,
          text: t.projet_2_action_1_texte,
          image: <ActionImg src="progiciel-1.webp" mobile={{ mode: "fill", ratio: "370 / 348" }} />,
        },
        {
          title: t.projet_2_action_2_titre,
          text: t.projet_2_action_2_texte,
          note: t.projet_2_action_2_note,
          image: <ActionImg src="progiciel-2.webp" mobile={{ mode: "crop", ratio: "354 / 276", crop: [1, 1, 0, 0] }} />,
        },
        {
          title: t.projet_2_action_3_titre,
          text: t.projet_2_action_3_texte,
          image: <ActionImg src="progiciel-3.webp" mobile={{ mode: "crop", ratio: "370 / 254", crop: [0.999, 0.919, 0.001, 0.078] }} />,
        },
      ]}
    />
    <Divider />
    <Projet
      number={3}
      title={t.projet_3_titre}
      text={t.projet_3_texte}
      enjeu={t.projet_3_enjeu}
      image={{ src: "interface-couverture.webp", ratio: "16 / 9" }}
      actions={[
        {
          title: t.projet_3_action_1_titre,
          text: t.projet_3_action_1_texte,
          image: <ActionImg src="interface-1.webp" mobile={{ mode: "fill", ratio: "370 / 252" }} />,
        },
        {
          title: t.projet_3_action_2_titre,
          text: t.projet_3_action_2_texte,
          image: <ActionImg src="interface-2.webp" mobile={{ mode: "crop", ratio: "370 / 252", crop: [1, 0.913, 0, 0.088] }} />,
        },
        {
          title: t.projet_3_action_3_titre,
          text: t.projet_3_action_3_texte,
          image: <ActionImg src="interface-3.webp" mobile={{ mode: "crop", ratio: "370 / 339", crop: [0.79, 0.91, 0.105, 0.091] }} />,
        },
      ]}
    />
  </div>
);

/* ---------- Phase 3 : Apprentissages (Figma 6468:10485) ---------- */

/** Apprentissage : titre, texte, puis « A l'avenir : » et la suite ; image à côté (provisoire), à gauche un bloc sur deux. */
function Learning({ title, text, next, image, mediaFirst }: { title: string; text: string; next: string; image: { src: string; ratio: string }; mediaFirst: boolean }) {
  return (
    <Block
      textSpacing="xxl"
      mediaFirst={mediaFirst}
      text={
        <>
          <BlockTitle title={title} />
          <div className="flex flex-col gap-sm">
            <p className="type-body-regular text-pretty">
              <Rich text={text} />
            </p>
            <Highlight label={t.appris_suite_label} text={<Rich text={next} />} />
          </div>
        </>
      }
      media={
        <Media spacing="xxl">
          <FillImage src={image.src} ratio={image.ratio} />
        </Media>
      }
    />
  );
}

export function CMediaContent() {
  return (
    <div className="flex w-full flex-col pt-xxl text-text-neutral-white">
      {/* Contexte : grille de 4 colonnes (gouttière spacing/lg) ; titre et rôles sur la première ligne, texte dessous.
          Mobile (comme Flash Invaders) : rôles tout en haut, puis titre et texte sur toute la largeur. */}
      <div className="grid grid-cols-4 gap-lg px-md pb-lg project-desktop:px-lg">
        <h2 className="type-h4 col-span-4 project-desktop:col-span-2">{t.contexte_titre}</h2>
        <ul className="type-swiss-accentuation -order-1 col-span-4 flex flex-wrap items-center gap-lg project-desktop:order-none project-desktop:col-span-2 project-desktop:justify-end">
          {t.roles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
        <div className="type-caption-regular col-span-4 flex flex-col gap-xs text-pretty project-desktop:col-span-2">
          <p>{t.contexte_texte}</p>
          <p>{t.contexte_intro}</p>
          <ul className="list-inside list-disc">
            {t.contexte_liste.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <Divider />
      <Phases
        phases={[
          {
            title: t.entreprise_titre,
            number: t.phase_1_numero,
            subtitle: t.phase_1_sous_titre,
            methode: t.phase_1_methode,
            content: <PhaseBlocks blocks={[<Entreprise key="e" />, <Equipe key="q" />]} />,
          },
          {
            title: t.projets_titre,
            number: t.phase_2_numero,
            subtitle: t.phase_2_sous_titre,
            methode: t.phase_2_methode,
            content: projets,
          },
          {
            title: t.apprentissages_titre,
            number: t.phase_3_numero,
            subtitle: t.phase_3_sous_titre,
            methode: t.phase_3_methode,
            content: (
              <PhaseBlocks
                blocks={[
                  <Learning key="1" title={t.appris_1_titre} text={t.appris_1_texte} next={t.appris_1_suite} image={{ src: "interface-2.webp", ratio: "671.5 / 372" }} mediaFirst={false} />,
                  <Learning key="2" title={t.appris_2_titre} text={t.appris_2_texte} next={t.appris_2_suite} image={{ src: "progiciel-2.webp", ratio: "671.5 / 340" }} mediaFirst />,
                  <Learning key="3" title={t.appris_3_titre} text={t.appris_3_texte} next={t.appris_3_suite} image={{ src: "interface-3.webp", ratio: "671.5 / 372" }} mediaFirst={false} />,
                  <Learning key="4" title={t.appris_4_titre} text={t.appris_4_texte} next={t.appris_4_suite} image={{ src: "progiciel-3.webp", ratio: "671.5 / 404" }} mediaFirst />,
                ]}
              />
            ),
          },
        ]}
      />
    </div>
  );
}
