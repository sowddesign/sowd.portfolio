"use client";

import { useEffect, useRef, type RefObject } from "react";

/*
 * Flèches ← → du clavier pour les carrousels (photos, user journey) : une seule écoute pour la page ; la touche pilote
 * le carrousel le plus visible à l'écran (choix de l'utilisateur). Rien ne se passe pendant la saisie dans un champ,
 * avec une touche de modification, ou quand une fenêtre modale est ouverte (la visionneuse plein écran a ses propres
 * flèches).
 */

type Entry = { el: HTMLElement; step: (direction: -1 | 1) => void };

const entries = new Set<Entry>();

/** Surface de l'élément visible dans la fenêtre. */
function visibleArea(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  const width = Math.min(r.right, window.innerWidth) - Math.max(r.left, 0);
  const height = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
  return width > 0 && height > 0 ? width * height : 0;
}

function onKeyDown(event: KeyboardEvent) {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const target = event.target as HTMLElement | null;
  if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
  if (document.querySelector("[aria-modal]")) return;
  let best: Entry | null = null;
  let bestArea = 0;
  for (const entry of entries) {
    const area = visibleArea(entry.el);
    if (area > bestArea) {
      bestArea = area;
      best = entry;
    }
  }
  if (!best) return;
  event.preventDefault();
  best.step(event.key === "ArrowLeft" ? -1 : 1);
}

/** Inscrit un carrousel : step(-1) pour la flèche gauche, step(1) pour la droite. */
export function useArrowKeys(ref: RefObject<HTMLElement | null>, step: (direction: -1 | 1) => void) {
  const stepRef = useRef(step);
  useEffect(() => {
    stepRef.current = step;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const entry: Entry = { el, step: (direction) => stepRef.current(direction) };
    if (entries.size === 0) window.addEventListener("keydown", onKeyDown);
    entries.add(entry);
    return () => {
      entries.delete(entry);
      if (entries.size === 0) window.removeEventListener("keydown", onKeyDown);
    };
  }, [ref]);
}
