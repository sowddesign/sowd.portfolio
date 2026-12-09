"use client";

import { commun } from "@/content/texts";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { IconButton } from "../IconButton";
import { edgeCompanions, patternLogos } from "../LogoPattern";
import { TextualButton } from "../TextualButton";
import { PaintHint } from "./PaintHint";
import type { PaintCanvas } from "./paint-canvas";
import { PaintReveal, type PaintOverlay } from "./PaintReveal";
import { reducedMotionQuery, touchQuery, useMediaQuery } from "../use-media-query";

/*
 * Visuel de pied de page — composant Figma « footerVisual » (fichier portfolio, node 5036:64225).
 * Fond background/buttons/neutral/black ; chaque logo survolé passe en brand et le reste (PaintReveal).
 * Les logos coupés par le bord gauche ou droit se colorent aussi avec le logo voisin survolé.
 * La variante Figma « device » passe par les breakpoints : la largeur gère l'affichage, l'appareil gère
 * les interactions. Souris / pavé tactile : coloriage au survol, sans consigne. Écran tactile : coloriage
 * en glissant le doigt, consigne animée « Appuie  et  glisse » tant qu'aucun logo n'est coloré (PaintHint).
 *
 * États (logique demandée par l'utilisateur, au-delà des variantes Figma) :
 * - départ (aucun logo coloré) : bouton œil seul, en tertiary white pour attirer moins l'attention ;
 * - en cours (au moins un logo coloré) : œil + bouton reset (iconButton primary black) ;
 * - terminé (dernier logo coloré) : le reset part, l'œil devient le textualButton « Bien joué ! Recommencer » ;
 * - clic sur l'œil : tous les logos en brand, même textualButton avec seulement « Recommencer ».
 * - terminé ou révélé : en dessous, iconButton pinceau vers l'éditeur de dessin, aux couleurs du bouton « Dessiner » de
 *   la 404 (demandes de l'utilisateur).
 * Reset et « Recommencer » remettent tous les logos en noir (retour au départ).
 *
 * Mise en page (Figma) : boutons en colonne alignés à droite (œil en haut, reset en dessous), écart spacing/sm ;
 * marges spacing/lg en haut et en bas, spacing/md sur les côtés en mobile et spacing/lg à partir de la tablette.
 */

type Logo = ReturnType<typeof patternLogos>[number];

/** Éditeur de dessin du motif : page 404, ouverte directement sur l'éditeur. */
const EDITOR_HREF = "/page-introuvable#editeur";

// Durée pendant laquelle le coloriage est désactivé après un reset (ms, demandée par l'utilisateur).
const RESET_COOLDOWN = 1000;

export type FooterVisualProps = {
  className?: string;
};

export function FooterVisual({ className = "" }: FooterVisualProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  // Moteur du coloriage : il garde les logos colorés (hors de React). Seul l'avancement passe dans l'état,
  // et ne change qu'au premier logo coloré et au dernier.
  const engineRef = useRef<PaintCanvas>(null);
  const [progress, setProgress] = useState({ started: false, all: false });
  // Tous les logos affichés via le bouton œil.
  const [revealed, setRevealed] = useState(false);
  const [overlay, setOverlay] = useState<PaintOverlay>({ keys: "all", visible: false, instant: false });
  // Coloriage désactivé juste après un reset (évite de recolorer aussitôt les logos sous le pointeur).
  const [cooldown, setCooldown] = useState(false);
  const cooldownTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(cooldownTimer.current), []);
  const touch = useMediaQuery(touchQuery);
  const reducedMotion = useMediaQuery(reducedMotionQuery);

  // Taille de la frame (padding compris) : détermine les logos à placer.
  useEffect(() => {
    const root = frameRef.current;
    if (!root) return;
    const observer = new ResizeObserver(() => setSize({ width: root.clientWidth, height: root.clientHeight }));
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const logos: Logo[] = useMemo(() => patternLogos(size.width, size.height), [size]);
  // Logos coupés par le bord gauche ou droit : colorés avec leur voisin (zone de survol élargie).
  const companions = useMemo(() => edgeCompanions(logos, size.width), [logos, size.width]);
  const paintedAll = size.width > 0 && progress.all;
  const done = revealed || paintedAll;
  const started = progress.started;

  // Avancement relu dans le moteur ; l'état n'est mis à jour que s'il change.
  const syncProgress = useCallback(() => {
    const next = engineRef.current?.progress();
    if (next) setProgress((prev) => (prev.started === next.started && prev.all === next.all ? prev : next));
  }, []);
  // Nouvelle taille : d'autres logos sont affichés (tous colorés ou non).
  useEffect(syncProgress, [logos, syncProgress]);

  const onPaint = useCallback(
    (key: string) => {
      if (engineRef.current?.paint([key, ...(companions.get(key) ?? [])], !reducedMotion)) syncProgress();
    },
    [companions, reducedMotion, syncProgress],
  );
  const reveal = () => {
    setOverlay({ keys: "all", visible: true, instant: false });
    setRevealed(true);
  };
  // Reset : le calque reprend instantanément les logos colorés pendant que le motif repasse en noir
  // sans transition, puis le calque s'efface en fondu.
  const restart = () => {
    const was = engineRef.current?.clear() ?? new Set<string>();
    setOverlay({ keys: revealed ? "all" : was, visible: true, instant: true });
    setProgress({ started: false, all: false });
    setRevealed(false);
    setCooldown(true);
    clearTimeout(cooldownTimer.current);
    cooldownTimer.current = setTimeout(() => setCooldown(false), RESET_COOLDOWN);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => setOverlay((prev) => ({ ...prev, visible: false, instant: false }))),
    );
  };

  return (
    <div
      ref={frameRef}
      // Hauteur des frames Figma (valeur fixe sans variable) : 170px pour tous les devices.
      // touch-none (écran tactile) : le doigt colore les logos dans toutes les directions (pas de défilement depuis le visuel).
      className={[
        "relative flex h-[170px] w-full flex-col items-end gap-sm overflow-hidden px-md py-lg",
        "bg-background-buttons-neutral-black tablet:px-lg",
        touch && !done ? "touch-none" : "",
        className,
      ].join(" ")}
    >
      <PaintReveal
        frameRef={frameRef}
        engineRef={engineRef}
        width={size.width}
        height={size.height}
        logos={logos}
        overlay={overlay}
        interactive={!done && !cooldown}
        onPaint={onPaint}
      />

      {touch && !started && !done && <PaintHint animated={!reducedMotion} />}

      {done ? (
        <>
          {/* Largeur ajustée au contenu (le textualButton occupe toute la largeur de son parent). */}
          <div className="relative">
            <TextualButton variant="primary" color="white" icon="ArrowCounterClockwise" iconPosition="right" onClick={restart}>
              <span className="whitespace-nowrap">{paintedAll && !revealed ? commun.visuel_bien_joue : commun.visuel_recommencer}</span>
            </TextualButton>
          </div>
          {/* Pinceau sous « Recommencer » (tout coloré ou révélé, demande de l'utilisateur) : ouvre l'éditeur de dessin
              de la 404 (#editeur), aligné à droite comme l'œil. */}
          <IconButton
            icon="PaintBrush"
            label={commun.visuel_editeur}
            cursorLabel={commun.curseur_visuel_editeur}
            color="white"
            href={EDITOR_HREF}
            // Couleurs du bouton « Dessiner » de la page 404 (demande de l'utilisateur) : somber et blanc, bright et noir
            // au survol, noir et bright à l'appui.
            className={[
              "relative bg-background-buttons-brand-somber! *:text-text-neutral-white!",
              "hover:bg-background-buttons-brand-bright! hover:*:text-text-neutral-black!",
              "active:bg-background-buttons-neutral-black! active:*:text-text-brand-bright!",
            ].join(" ")}
          />
        </>
      ) : (
        <IconButton
          icon="Eye"
          label={commun.visuel_afficher}
          cursorLabel={commun.curseur_visuel_afficher}
          // Tertiary tant qu'aucun logo n'est coloré (attire moins l'attention), primary ensuite (Figma).
          variant={started ? "primary" : "tertiary"}
          color="white"
          className="relative"
          onClick={reveal}
        />
      )}

      {started && !done && (
        <IconButton
          icon="ArrowCounterClockwise"
          label={commun.visuel_remettre_noir}
          cursorLabel={commun.curseur_visuel_remettre_noir}
          variant="primary"
          color="black"
          className="relative"
          onClick={restart}
        />
      )}
    </div>
  );
}
