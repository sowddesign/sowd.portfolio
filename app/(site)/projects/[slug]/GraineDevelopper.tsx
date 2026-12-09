"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { IconButton } from "@/components/ui/IconButton";
import { PhotosViewer } from "@/components/ui/PhotosViewer";
import { TextualButton } from "@/components/ui/TextualButton";
import { projectQuery, useMediaQuery } from "@/components/ui/use-media-query";
import { commun, graine as t } from "@/content/texts";

/*
 * Médias interactifs de la phase « Développer » de la page graine (Figma 6474:44421).
 *   - Carrousel d'images (atelier, scénario, concept art) : comme l'audit de Flash Invaders (PhotosViewer, image entière,
 *     chevrons, textes du curseur des photos de l'À propos), en boucle ; défilement automatique facultatif (atelier,
 *     demande de l'utilisateur).
 *   - Schéma de l'arborescence (composant Figma « arborescence », 6478:9011) : deux groupes de boutons (en-tête, barre de
 *     navigation) ; au clic sur un bouton, la tuile de la page s'affiche à la place du schéma ; au clic sur la croix,
 *     retour au schéma (annotation Figma et demande de l'utilisateur).
 */

const IMG = "/projects/graine";

/* ---------- Carrousel ---------- */

export function ImagesCarousel({
  files,
  description,
  labels,
  autoplay = false,
  fullWidth = false,
  ratio,
  ratioEverywhere = false,
  mentions = {},
}: {
  files: string[];
  /** Mention par fichier (ex. IA), avec le ratio de l'image (largeur / hauteur). */
  mentions?: Record<string, { text: string; ratio: number; light?: boolean }>;
  description: string;
  labels: { previous: string; next: string };
  autoplay?: boolean;
  /** Toute la largeur de la colonne, hauteur selon les proportions des images (atelier, demande de l'utilisateur) ;
      sinon hauteur Figma de 377,72. */
  fullWidth?: boolean;
  /** Proportions de l'image la plus haute (« largeur / hauteur ») : en mobile, le cadre prend la hauteur des images,
      sans bandes vides (demande de l'utilisateur). */
  ratio?: string;
  /** Avec ratio : le cadre garde les proportions des images à toutes les tailles d'écran, toute la largeur de la colonne
      (concept art, demande de l'utilisateur). */
  ratioEverywhere?: boolean;
}) {
  const size = fullWidth
    ? "aspect-(--project-graine-atelier-ratio)"
    : ratio
      ? ratioEverywhere
        ? "aspect-(--carousel-ratio)"
        : "aspect-(--carousel-ratio) project-desktop:aspect-auto project-desktop:h-(--project-graine-media-height)"
      : "h-(--project-graine-media-height)";
  return (
    <div style={ratio ? ({ "--carousel-ratio": ratio } as CSSProperties) : undefined} className={`w-full overflow-clip rounded-xs ${size}`}>
      <PhotosViewer
        photos={files.map((file) => ({ src: `${IMG}/${file}`, description, buttonColor: "white" as const, mention: mentions[file] }))}
        autoplay={autoplay ? "--project-graine-benchmark-interval" : undefined}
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
  );
}

/* ---------- Arborescence ---------- */

type Page = (typeof t.arborescence_pages)[number];
type Groupe = "entete" | "navigation";

/** Couleurs par groupe : en-tête sur shape/brand/whitish (essai demandé par l'utilisateur, à la place de
    shape/brand/bright ; textes et traits noirs), barre de navigation sur shape/brand/somber (Figma ; textes et traits blancs). */
const GROUPE: Record<Groupe, { box: string; line: string; button: "black" | "white" }> = {
  entete: { box: "bg-shape-brand-whitish text-text-neutral-black", line: "border-shape-neutral-black", button: "black" },
  navigation: { box: "bg-shape-brand-somber text-text-neutral-white", line: "border-shape-neutral-white", button: "white" },
};

const split = (list: string) =>
  list
    .split("|")
    .map((item) => item.trim())
    .filter(Boolean);

function Line({ className, vertical = false }: { className: string; vertical?: boolean }) {
  return vertical ? (
    <span aria-hidden className={`w-0 shrink-0 self-stretch border-l ${className}`} />
  ) : (
    <span aria-hidden className={`w-full shrink-0 border-t ${className}`} />
  );
}

/** Groupe de boutons du schéma : titre (body/accentuation), trait, boutons (textualButton secondary, ArrowRight à droite),
    écart spacing/sm, fond coloré, marges spacing/sm, coins corner/xs. */
function Group({
  groupe,
  label,
  pages,
  onOpen,
}: {
  groupe: Groupe;
  label: string;
  pages: Page[];
  onOpen: (page: Page) => void;
}) {
  const { box, line, button } = GROUPE[groupe];
  return (
    // Les deux groupes calés en haut (demande de l'utilisateur, à la place de la barre de navigation centrée de Figma).
    <div className={`flex min-w-0 flex-1 flex-col gap-sm rounded-xs p-sm ${box}`}>
      <p className="type-body-accentuation">{label}</p>
      <Line className={line} />
      <div className="flex flex-col gap-sm">
        {pages.map((page) => (
          <div key={page.nom} data-page={page.nom}>
            <TextualButton variant="secondary" color={button} icon="ArrowRight" iconPosition="right" onClick={() => onOpen(page)}>
              {page.nom}
            </TextualButton>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Tuile d'une page : titre, trait, fonctionnalités | liens (captionText), croix en haut à droite. */
function Tile({ page, active, onClose }: { page: Page; active: boolean; onClose: () => void }) {
  const groupe = page.groupe as Groupe;
  const { box, line, button } = GROUPE[groupe];
  const close = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (active) close.current?.querySelector("button")?.focus({ preventScroll: true });
  }, [active]);
  return (
    // Mobile : textes calés en haut ; tablette et desktop : centrés (Figma).
    <div className={`relative flex w-full flex-col gap-sm rounded-xs p-sm project-desktop:justify-center ${box}`}>
      <p className="type-body-accentuation pe-(--button-size-sm)">{page.titre}</p>
      <Line className={line} />
      <div className="flex min-h-0 flex-col gap-sm project-desktop:flex-1 project-desktop:flex-row">
        <div className="flex min-w-0 flex-1 flex-col gap-sm">
          <p className="type-caption-accentuation">{t.arborescence_fonctionnalites_label}</p>
          <ul className="type-caption-regular flex list-disc flex-col gap-xs ps-lg text-pretty">
            {split(page.fonctionnalites).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        {/* Mobile : trait horizontal entre les deux parties, mêmes écarts que sous le titre (spacing/sm) ; sinon vertical. */}
        <span aria-hidden className={`w-full shrink-0 border-t project-desktop:w-0 project-desktop:self-stretch project-desktop:border-t-0 project-desktop:border-l ${line}`} />
        <div className="flex min-w-0 flex-1 flex-col gap-sm">
          <p className="type-caption-accentuation">{t.arborescence_liens_label}</p>
          <ul className="type-caption-regular flex flex-col gap-xs text-pretty">
            {split(page.liens).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <div ref={close} className="absolute top-none right-none">
        <IconButton
          icon="X"
          label={t.arborescence_fermer}
          cursorLabel={commun.curseur_photos_fermer}
          variant="tertiary"
          color={button}
          onClick={onClose}
        />
      </div>
    </div>
  );
}

/** Place une vue dans la cellule commune de la grille : toutes les vues s'y superposent, la plus grande donne la taille
    du bloc ; seule la vue affichée est visible et accessible. */
function Layer({ shown, children }: { shown: boolean; children: ReactNode }) {
  return (
    <div aria-hidden={!shown} inert={!shown} className={`col-start-1 row-start-1 flex ${shown ? "" : "invisible"}`}>
      {children}
    </div>
  );
}

export function ArborescenceSchema() {
  const desktop = useMediaQuery(projectQuery);
  const [open, setOpen] = useState<Page | null>(null);
  const schema = useRef<HTMLDivElement>(null);
  const opener = useRef<string | null>(null);
  const changed = useRef(false);

  useEffect(() => {
    if (!changed.current) return;
    changed.current = false;
    const el = schema.current;
    // Au retour au schéma, le focus revient sur le bouton de la page fermée.
    if (!open && opener.current) {
      const name = opener.current;
      opener.current = null;
      el?.querySelectorAll<HTMLElement>("[data-page]").forEach((page) => {
        if (page.dataset.page === name) page.querySelector("button")?.focus({ preventScroll: true });
      });
    }
    // Mobile : après chaque clic, le haut du bloc revient à spacing/md sous l'en-tête de la phase (demande de
    // l'utilisateur), pour ne pas avoir à remonter.
    if (!desktop && el) {
      const place = () => {
        const root = getComputedStyle(document.documentElement);
        // spacing/md en px (la variable vaut 1rem).
        const probe = document.createElement("div");
        probe.style.height = "var(--spacing-md)";
        el.append(probe);
        const gap = probe.offsetHeight;
        probe.remove();
        const offset =
          (parseFloat(root.getPropertyValue("--page-header-height")) || 0) +
          (parseFloat(root.getPropertyValue("--project-flash-step-height")) || 0) +
          gap;
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: "instant" });
      };
      place();
      // L'en-tête de la phase change de hauteur une fois bloqué : seconde mise en place après son ajustement.
      let id = requestAnimationFrame(() => {
        id = requestAnimationFrame(place);
      });
      return () => cancelAnimationFrame(id);
    }
  }, [open, desktop]);

  const groupe = (g: Groupe) => t.arborescence_pages.filter((page) => page.groupe === g);
  const onOpen = (page: Page) => {
    opener.current = page.nom;
    changed.current = true;
    setOpen(page);
  };
  const onClose = () => {
    changed.current = true;
    setOpen(null);
  };

  // Taille fixe : le schéma et toutes les tuiles sont superposés dans une même cellule de grille, le bloc prend la
  // taille du plus grand (textes à leur hauteur, marges comprises), et ne change pas au clic (demande de l'utilisateur).
  // Hauteur Figma (325) au minimum.
  return (
    <div ref={schema} className="grid w-full project-desktop:min-h-(--project-graine-arborescence-height)">
      <Layer shown={!open}>
        <div className="flex w-full flex-col gap-(--project-graine-gap) project-desktop:flex-row">
          <Group groupe="entete" label={t.arborescence_entete_label} pages={groupe("entete")} onOpen={onOpen} />
          <Group groupe="navigation" label={t.arborescence_navigation_label} pages={groupe("navigation")} onOpen={onOpen} />
        </div>
      </Layer>
      {t.arborescence_pages.map((page) => (
        <Layer key={page.nom} shown={open?.nom === page.nom}>
          <Tile page={page} active={open?.nom === page.nom} onClose={onClose} />
        </Layer>
      ))}
    </div>
  );
}
