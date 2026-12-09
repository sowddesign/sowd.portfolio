"use client";

import { useCallback, useMemo, useState, type ReactNode } from "react";
import { CursorLabel } from "@/components/ui/CursorLabel";
import { Icon } from "@/components/ui/Icon";
import { PhotosViewer } from "@/components/ui/PhotosViewer";
import { RichLines } from "@/components/ui/RichText";
import { TextualButton } from "@/components/ui/TextualButton";
import { commun, graine as t } from "@/content/texts";
import { parseLine } from "@/lib/markdown";
import { Block, BlockTitle, Media } from "./ProjectBlocks";

/*
 * Blocs à onglets de la page graine : carrousel d'écrans à gauche, texte à droite (benchmark concurrentiel Figma
 * 6474:46895, benchmark des jeux et wireframes de Développer 6478:8260 / 6478:10291).
 * Comportements (annotations Figma et demandes de l'utilisateur) :
 *   - boutons au-dessus du carrousel (textualButton secondary, 120 de large ; actif : couleur active) : au clic, le
 *     carrousel montre les écrans de l'onglet choisi ;
 *   - carrousel comme l'audit de Flash Invaders (PhotosViewer, image entière, chevrons tertiary white, textes du curseur
 *     des photos de l'À propos), en boucle sur les écrans de tous les onglets à la suite : après le dernier écran d'un
 *     onglet vient le suivant, et le bouton actif change ; passage automatique à l'écran suivant après
 *     --project-graine-benchmark-interval (valeur d'essai) ;
 *   - dans le texte, le nom de chaque onglet est un petit titre cliquable (headings/subheading, blanc) qui fait la même
 *     chose que son bouton ; l'onglet actif a une flèche ArrowRight avant son nom, qui se décale, en desktop seulement (en mobile,
 *     le texte n'est pas à côté du carrousel, demande de l'utilisateur).
 */

const IMG = "/projects/graine";
const FILE = "content/projects/graine/page.md";

function fail(message: string): never {
  throw new Error(`${FILE} : ${message}`);
}

function Rich({ text }: { text: string }) {
  return <RichLines lines={text.split("\n").map((line) => parseLine(line, fail))} size="body" background="dark" />;
}

/** Fichiers d'une liste séparée par des virgules (vides retirés). */
function fileList(list: string) {
  return list
    .split(",")
    .map((file) => file.trim())
    .filter(Boolean);
}

/** Onglet : nom (bouton et titre dans le texte), légende facultative sous le nom, contenu, écrans du carrousel. */
type Tab = { nom: string; legende?: string; ecrans: string; body: ReactNode };

function TabbedScreens({
  title,
  subtitle,
  intro,
  tabs,
  description,
  labels,
  mediaFirst = false,
}: {
  /** Carrousel à gauche (benchmark de Découvrir) ; sinon à droite. */
  mediaFirst?: boolean;
  title: string;
  subtitle?: string;
  intro?: string;
  tabs: Tab[];
  description: string;
  labels: { previous: string; next: string };
}) {
  /** Tous les écrans à la suite, avec l'onglet de chacun. */
  const screens = useMemo(
    () =>
      tabs.flatMap((tab, tabIndex) => {
        const files = fileList(tab.ecrans);
        if (files.length === 0) fail(`« ecrans » est vide pour ${tab.nom}.`);
        return files.map((file) => ({
          tabIndex,
          src: `${IMG}/${file}`,
          description: `${description} ${tab.nom}`,
          buttonColor: "white" as const,
        }));
      }),
    [tabs, description],
  );
  /** Index du premier écran de chaque onglet. */
  const firstScreens = tabs.map((_, i) => screens.findIndex((screen) => screen.tabIndex === i));

  /** Onglet actif (suit le carrousel). */
  const [active, setActive] = useState(0);
  /** Écran de départ du carrousel : changé au clic sur un onglet (le carrousel repart de là). */
  const [start, setStart] = useState({ index: 0, key: 0 });

  const onChange = useCallback((index: number) => setActive(screens[index].tabIndex), [screens]);
  const select = (tabIndex: number) => {
    setActive(tabIndex);
    setStart((current) => ({
      index: firstScreens[tabIndex],
      key: current.key + 1,
    }));
  };

  return (
    <Block
      mediaFirst={mediaFirst}
      text={
        <>
          <BlockTitle title={title} subtitle={subtitle} />
          {intro && (
            <p className="type-body-regular text-pretty">
              <Rich text={intro} />
            </p>
          )}
          {tabs.map((tab, i) => (
            <div key={tab.nom} className="flex flex-col gap-sm">
              <div className="flex flex-col gap-xxs text-pretty">
                {/* Petit titre cliquable (headings/subheading, blanc) : montre ses écrans dans le carrousel. Onglet actif, en
                    desktop (en mobile le carrousel n'est pas à côté) : flèche ArrowRight (--icon-md) avant le titre, qui se
                    décale d'autant (écart spacing/sm), en --motion-duration-fast / --motion-ease-out (demandes de l'utilisateur). */}
                {/* Texte au curseur « Afficher » (demande de l'utilisateur). */}
                <CursorLabel label={commun.curseur_carrousel_afficher}>
                  <button
                    type="button"
                    aria-pressed={active === i}
                    onClick={() => select(i)}
                    className="type-subheading flex w-full cursor-pointer items-center text-start text-text-neutral-white"
                  >
                    <span
                      aria-hidden
                      className={`hidden shrink-0 overflow-hidden transition-[width,margin] duration-(--motion-duration-fast) ease-(--motion-ease-out) motion-reduce:transition-none project-desktop:block ${
                        active === i ? "w-(--icon-md) me-sm" : "w-0 me-0"
                      }`}
                    >
                      <Icon name="ArrowRight" size="var(--icon-md)" className="block" />
                    </span>
                    <span className="min-w-0">{tab.nom}</span>
                  </button>
                </CursorLabel>
                {tab.legende && <p className="type-caption-italic">{tab.legende}</p>}
              </div>
              {tab.body}
            </div>
          ))}
        </>
      }
      media={
        <Media>
          {/* Figma : boutons (écart spacing/sm) puis carrousel, écart spacing/lg (24, demande de l'utilisateur) ; sans marges
              sur les côtés (demande de l'utilisateur). Mobile (choix validé par l'utilisateur) : les boutons se partagent la largeur. */}
          <div className="flex size-full flex-col gap-lg">
            <div className="flex items-end gap-sm">
              {tabs.map((tab, i) => (
                <div key={tab.nom} className="min-w-0 flex-1 project-desktop:w-(--p-number-120) project-desktop:flex-none project-desktop:shrink-0">
                  <TextualButton
                    variant="secondary"
                    color={active === i ? "active" : "white"}
                    aria-pressed={active === i}
                    onClick={() => select(i)}
                  >
                    {tab.nom}
                  </TextualButton>
                </div>
              ))}
            </div>
            {/* Comme l'audit de Flash Invaders : pas plus haut que la place visible sous les en-têtes bloqués. */}
            <div className="flex min-h-0 flex-1 items-center">
              <div className="h-(--project-flash-visible-height) w-full overflow-clip rounded-xs project-desktop:h-full project-desktop:max-h-(--project-flash-visible-height)">
                <PhotosViewer
                  key={start.key}
                  photos={screens}
                  start={start.index}
                  onChange={onChange}
                  autoplay="--project-graine-benchmark-interval"
                  adaptiveButtons
                  fit="contain"
                  screenEffect={false}
                  sizes="(width > 1300px) 50vw, 100vw"
                  labels={{
                    previous: labels.previous,
                    next: labels.next,
                    cursorPrevious: commun.curseur_photos_precedente,
                    cursorNext: commun.curseur_photos_suivante,
                  }}
                />
              </div>
            </div>
          </div>
        </Media>
      }
    />
  );
}

/** Benchmark concurrentiel (Découvrir) : description de l'application, puis à retenir / à éviter. */
const benchmarkTabs: Tab[] = t.benchmark_applications.map((app) => ({
  nom: app.nom,
  ecrans: app.ecrans,
  legende: app.description,
  body: (
    <ul className="type-body-regular list-disc ps-lg text-pretty">
      <li>
        <Rich text={app.retenir} />
      </li>
      <li>
        <Rich text={app.eviter} />
      </li>
    </ul>
  ),
}));

export function GraineBenchmark() {
  return (
    <TabbedScreens
      mediaFirst
      title={t.benchmark_titre}
      intro={t.benchmark_intro}
      description={t.benchmark_ecran_description}
      labels={{
        previous: t.benchmark_ecran_precedent,
        next: t.benchmark_ecran_suivant,
      }}
      tabs={benchmarkTabs}
    />
  );
}

/** Benchmark des jeux et applications gamifiées (Développer, Figma 6478:8260). */
const jeuxTabs: Tab[] = t.jeux_applications.map((app) => ({
  nom: app.nom,
  ecrans: app.ecrans,
  body: (
    <p className="type-body-regular text-pretty">
      <Rich text={app.texte} />
    </p>
  ),
}));

export function GraineJeux() {
  return (
    <TabbedScreens
      title={t.jeux_titre}
      subtitle={t.jeux_sous_titre}
      intro={t.jeux_texte}
      description={t.benchmark_ecran_description}
      labels={{
        previous: t.benchmark_ecran_precedent,
        next: t.benchmark_ecran_suivant,
      }}
      tabs={jeuxTabs}
    />
  );
}

/** Wireframes : papier, manifeste, moyenne et haute fidélité (Développer, Figma 6478:10291). */
const wireframesTabs: Tab[] = t.wireframes_niveaux.map((niveau) => ({
  nom: niveau.nom,
  ecrans: niveau.ecrans,
  body: (
    <p className="type-body-regular text-pretty">
      <Rich text={niveau.texte} />
    </p>
  ),
}));

export function GraineWireframes() {
  return (
    <TabbedScreens
      title={t.wireframes_titre}
      intro={t.wireframes_texte}
      description={t.wireframes_ecran_description}
      labels={{
        previous: t.wireframes_ecran_precedent,
        next: t.wireframes_ecran_suivant,
      }}
      tabs={wireframesTabs}
    />
  );
}
