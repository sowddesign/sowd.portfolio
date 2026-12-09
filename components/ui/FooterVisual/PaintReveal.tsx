"use client";

import { useEffect, useRef, type RefObject } from "react";
import { createPaintCanvas, type PaintCanvas } from "./paint-canvas";

/*
 * Coloriage des logos de footerVisual (demande hors Figma) : le motif est en shape/neutral/black
 * (invisible sur le fond noir) ; chaque logo survolé (ou touché) passe en shape/brand/brand
 * et le reste. Fondu --motion-duration-base / --motion-ease-out, coupé si le mouvement est réduit.
 * Les logos sont placés un par un sur la grille du pattern Figma (voir pattern-geometry.ts).
 * Rendu en canvas, sur le modèle de l'éditeur de dessin (voir paint-canvas.ts) : les logos colorés restent dans le
 * moteur, hors de React, et le pointeur ne fait relire aucune mise en page.
 */

export type PaintRevealProps = {
  /** Frame qui reçoit les évènements du pointeur (boutons compris). */
  frameRef: RefObject<HTMLDivElement | null>;
  /** Moteur de rendu, rempli au montage (coloriage, reset, avancement). */
  engineRef: RefObject<PaintCanvas | null>;
  /** Taille de la frame (px). */
  width: number;
  height: number;
  /** Logos à afficher (patternLogos), dans l'ordre de superposition. */
  logos: { key: string; x: number; y: number }[];
  /** Calque des logos colorés posé par-dessus (« tout voir » et reset). */
  overlay: PaintOverlay;
  /** Survol actif (désactivé une fois tous les logos colorés). */
  interactive: boolean;
  /** Logo sous le pointeur. */
  onPaint: (key: string) => void;
};

/*
 * Calque des logos en brand au-dessus du motif : « tout voir » et reset ne font qu'un fondu d'opacité
 * sur ce seul calque, au lieu d'un fondu sur chaque logo (plus fluide).
 * keys : logos affichés dans le calque ; instant : changement sans transition (préparation du reset).
 */
export type PaintOverlay = { keys: "all" | ReadonlySet<string>; visible: boolean; instant: boolean };

const fade = "transition-opacity duration-(--motion-duration-base) ease-(--motion-ease-out) motion-reduce:transition-none";

type Box = { left: number; top: number; right: number; bottom: number };

export function PaintReveal({ frameRef, engineRef, width, height, logos, overlay, interactive, onPaint }: PaintRevealProps) {
  const baseRef = useRef<HTMLCanvasElement>(null);
  const topRef = useRef<HTMLCanvasElement>(null);
  /** Position du motif et des boutons à l'écran, lue une fois puis gardée (relue après défilement ou changement). */
  const boxes = useRef<{ frame: Box; buttons: Box[] } | null>(null);

  useEffect(() => {
    const e = createPaintCanvas(baseRef.current!, topRef.current!);
    engineRef.current = e;
    return () => {
      e.destroy();
      engineRef.current = null;
    };
  }, [engineRef]);

  useEffect(() => {
    if (width > 0) engineRef.current?.setLayout(logos, width, height);
  }, [engineRef, logos, width, height]);

  useEffect(() => {
    engineRef.current?.setOverlay(overlay.keys);
  }, [engineRef, overlay.keys]);

  // Boutons affichés ou taille changée : positions à relire au prochain mouvement.
  useEffect(() => {
    boxes.current = null;
  });

  // Survol et toucher : le logo sous le pointeur (le plus haut en cas de chevauchement) est coloré,
  // sauf sur les boutons. Positions lues une seule fois (pas à chaque mouvement), comme l'éditeur.
  useEffect(() => {
    const root = frameRef.current;
    const base = baseRef.current;
    if (!root || !base || !interactive) return;
    const forget = () => (boxes.current = null);
    const paintAt = (e: PointerEvent) => {
      boxes.current ??= {
        frame: base.getBoundingClientRect(),
        buttons: [...root.querySelectorAll("button, a")].map((el) => el.getBoundingClientRect()),
      };
      const { frame, buttons } = boxes.current;
      const { clientX: x, clientY: y } = e;
      if (x < frame.left || x >= frame.right || y < frame.top || y >= frame.bottom) return;
      if (buttons.some((b) => x >= b.left && x < b.right && y >= b.top && y < b.bottom)) return;
      const key = engineRef.current?.logoAt(x - frame.left, y - frame.top);
      if (key) onPaint(key);
    };
    root.addEventListener("pointerdown", paintAt);
    root.addEventListener("pointermove", paintAt);
    root.addEventListener("pointerleave", forget);
    window.addEventListener("scroll", forget, { capture: true, passive: true });
    window.addEventListener("resize", forget);
    return () => {
      root.removeEventListener("pointerdown", paintAt);
      root.removeEventListener("pointermove", paintAt);
      root.removeEventListener("pointerleave", forget);
      window.removeEventListener("scroll", forget, { capture: true });
      window.removeEventListener("resize", forget);
    };
  }, [frameRef, engineRef, interactive, onPaint]);

  return (
    <>
      <canvas ref={baseRef} aria-hidden className="absolute inset-0 block size-full" />
      <canvas
        ref={topRef}
        aria-hidden
        className={[
          "pointer-events-none absolute inset-0 block size-full",
          overlay.instant ? "" : fade,
          overlay.visible ? "opacity-100" : "opacity-0",
        ].join(" ")}
      />
    </>
  );
}
