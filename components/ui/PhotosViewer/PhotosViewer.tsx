"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent, type TransitionEvent } from "react";
import { IconButton } from "../IconButton";
import { ZoomTrigger } from "../ImageLightbox";
import { useArrowKeys } from "../use-arrow-keys";
import { commun } from "@/content/texts";
import type { Photo } from "../Photos";

/*
 * Vue photo du composant Photos (Figma « photos », fichier portfolio, node 4440:8739) : carrousel d'une photo à la fois,
 * ouvert au clic sur une photo de la mosaïque. Ses calques et boutons reprennent les variantes Figma « n » (01, 02…),
 * qui ne sont pas des props : chaque variante est une photo de content/photos/ordre.yaml (lue par lib/photos.ts).
 * Le composant remplit son parent.
 *
 * Description : infobulle native du navigateur au survol de la photo (title) et texte alternatif.
 * Provisoire : un effet de survol dédié la remplacera.
 *
 * Passage d'une photo à l'autre (choix validé, sans maquette Figma) : glissement horizontal
 * --motion-duration-base / --motion-ease-out, coupé si le mouvement est réduit.
 * Navigation en boucle : la piste porte une copie de la dernière photo avant la première et de la première après
 * la dernière ; une fois le glissement vers une copie terminé, la piste saute sans animation sur la vraie photo.
 * Boutons tertiary (choix validé), couleur (black / white) propre à chaque photo, « bouton » dans ordre.yaml ; avec onClose, bouton de
 * fermeture tertiary en haut à droite, sans espacement (choix validé).
 * Gestes : chevrons ; glisser au doigt (la photo suit le doigt). Pas de scroll dans la photo (choix validé) :
 * sur ordinateur, seuls les chevrons changent de photo.
 * Au relâcher, la photo change si le geste dépasse SWIPE_THRESHOLD de la largeur, sinon elle revient en place.
 *
 * Calques Figma : photo (object-cover) puis voile extra/backgroundColor/hoverVisual/screeneffect, sans coins arrondis.
 * Pour des coins arrondis, le conteneur parent les applique avec overflow-clip : il recadre les photos.
 * Réutilisé pour les écrans d'application d'une page projet (page FlashinvadersBis, demande de l'utilisateur : même
 * animation) : fit="contain" (Figma « Fit »), sans voile (screenEffect={false}) et textes propres (labels).
 * Défilement automatique facultatif (benchmark de la page graine, demande de l'utilisateur) : autoplay nomme la
 * variable CSS de la durée d'affichage ; la photo suivante vient après ce délai, compté de nouveau à chaque changement.
 * Chevrons adaptés au fond (facultatif, adaptiveButtons ; pages projet, demande de l'utilisateur) : sous chaque
 * chevron, la luminance moyenne de la photo (ou du fond de la page là où la photo ne passe pas) choisit black ou white.
 * Seul le carrousel à défilement automatique le plus proche du centre de l'écran (et visible) défile ; les autres
 * attendent (demande de l'utilisateur). Survolé à la souris, il s'arrête (demande de l'utilisateur).
 * Dans un ImageLightboxGroup (pages projets), un clic sur la photo l'agrandit comme les autres images de la page
 * (ZoomTrigger, « Agrandir » au curseur ; demande de l'utilisateur) ; les copies de bord de la boucle ne comptent pas.
 */

export type PhotosViewerProps = {
  photos: Photo[];
  /** Index de la photo affichée au départ. */
  start?: number;
  /** Ferme la vue photo : affiche le bouton icône (tertiary) en haut à droite. */
  onClose?: () => void;
  /** Appelé avec l'index de la photo visée, au départ puis à chaque changement. */
  onChange?: (index: number) => void;
  /** Attribut sizes de next/image, selon la largeur du conteneur. */
  sizes?: string;
  /** cover : la photo couvre le cadre (par défaut) · contain : l'image entière dans le cadre (Figma « Fit »). */
  fit?: "cover" | "contain";
  /** Qualité next/image (75 ou 90, voir next.config) ; 90 pour les images avec du texte fin. */
  quality?: 75 | 90;
  /** Voile extra/backgroundColor/hoverVisual/screeneffect sur la photo (par défaut). */
  screenEffect?: boolean;
  /** Textes des chevrons (libellé accessible et curseur) ; par défaut, ceux des photos (content/commun.md). */
  labels?: {
    previous: string;
    next: string;
    cursorPrevious: string;
    cursorNext: string;
  };
  /** Variable CSS de la durée d'affichage d'une photo (ex. --project-graine-benchmark-interval) : passage automatique à la suivante. */
  autoplay?: string;
  /** Couleur de chaque chevron selon ce qu'il recouvre (photo ou fond de la page), au lieu de buttonColor. */
  adaptiveButtons?: boolean;
  className?: string;
};

/* ---------- Carrousel au centre de l'écran (défilement automatique) ---------- */

const autoplayFrames = new Set<HTMLElement>();
const listeners = new Set<() => void>();
let centered: HTMLElement | null = null;
let frameRequest = 0;

/** Cherche, parmi les carrousels visibles, celui dont le centre est le plus proche du centre de l'écran. */
function updateCentered() {
  frameRequest = 0;
  const middle = window.innerHeight / 2;
  let best: HTMLElement | null = null;
  let bestDistance = Infinity;
  autoplayFrames.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.height === 0 || rect.bottom <= 0 || rect.top >= window.innerHeight) return;
    const distance = Math.abs(rect.top + rect.height / 2 - middle);
    if (distance < bestDistance) {
      bestDistance = distance;
      best = el;
    }
  });
  if (best !== centered) {
    centered = best;
    listeners.forEach((listener) => listener());
  }
}

function scheduleCentered() {
  if (!frameRequest) frameRequest = requestAnimationFrame(updateCentered);
}

function registerAutoplay(el: HTMLElement) {
  autoplayFrames.add(el);
  if (autoplayFrames.size === 1) {
    window.addEventListener("scroll", scheduleCentered, { passive: true });
    window.addEventListener("resize", scheduleCentered);
  }
  scheduleCentered();
  return () => {
    autoplayFrames.delete(el);
    if (autoplayFrames.size === 0) {
      window.removeEventListener("scroll", scheduleCentered);
      window.removeEventListener("resize", scheduleCentered);
    }
    scheduleCentered();
  };
}

function subscribeCentered(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/* ---------- Chevrons adaptés au fond ---------- */

type ButtonColor = "black" | "white";

/** Luminance relative (0 à 1) d'une couleur sRGB. */
function luminance(r: number, g: number, b: number) {
  const c = (v: number) => {
    const x = v / 255;
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * c(r) + 0.7152 * c(g) + 0.0722 * c(b);
}

/** Couleur de chevron lisible sur un fond de cette luminance. */
const readable = (lum: number): ButtonColor => (lum > 0.18 ? "black" : "white");

/** Fond visible derrière un élément : premier parent au fond opaque. */
function backdropColor(el: HTMLElement): ButtonColor {
  for (let node: HTMLElement | null = el; node; node = node.parentElement) {
    const m = getComputedStyle(node).backgroundColor.match(/[\d.]+/g);
    if (m && (m.length < 4 || Number(m[3]) > 0.5)) return readable(luminance(+m[0], +m[1], +m[2]));
  }
  return "black";
}

let sampler: CanvasRenderingContext2D | null = null;

/** Couleur du chevron posé sur la zone `zone` (coordonnées de la page) d'une image affichée en contain ou cover. */
function colorUnder(img: HTMLImageElement, zone: DOMRect, fit: "cover" | "contain", frame: HTMLElement): ButtonColor {
  const box = img.getBoundingClientRect();
  const { naturalWidth: nw, naturalHeight: nh } = img;
  if (!nw || !nh || zone.width === 0) return backdropColor(frame);
  const scale = fit === "contain" ? Math.min(box.width / nw, box.height / nh) : Math.max(box.width / nw, box.height / nh);
  const left = box.left + (box.width - nw * scale) / 2;
  const top = box.top + (box.height - nh * scale) / 2;
  // Partie de la zone couverte par l'image.
  const x0 = Math.max(zone.left, left, box.left);
  const x1 = Math.min(zone.right, left + nw * scale, box.right);
  const y0 = Math.max(zone.top, top, box.top);
  const y1 = Math.min(zone.bottom, top + nh * scale, box.bottom);
  const covered = Math.max(0, x1 - x0) * Math.max(0, y1 - y0);
  if (covered < (zone.width * zone.height) / 2) return backdropColor(frame);
  try {
    sampler ??= document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    if (!sampler) return backdropColor(frame);
    sampler.canvas.width = 8;
    sampler.canvas.height = 8;
    sampler.clearRect(0, 0, 8, 8);
    sampler.drawImage(img, (x0 - left) / scale, (y0 - top) / scale, (x1 - x0) / scale, (y1 - y0) / scale, 0, 0, 8, 8);
    const data = sampler.getImageData(0, 0, 8, 8).data;
    let sum = 0;
    for (let i = 0; i < data.length; i += 4) sum += luminance(data[i], data[i + 1], data[i + 2]);
    return readable(sum / (data.length / 4));
  } catch {
    return backdropColor(frame);
  }
}

/** Part de la largeur à dépasser au glisser pour changer de photo. */
const SWIPE_THRESHOLD = 0.2;

const slide = "transition-[translate] duration-(--motion-duration-base) ease-(--motion-ease-out) motion-reduce:transition-none";

const photoLabels = {
  previous: commun.photos_precedente,
  next: commun.photos_suivante,
  cursorPrevious: commun.curseur_photos_precedente,
  cursorNext: commun.curseur_photos_suivante,
};

export function PhotosViewer({
  photos,
  start = 0,
  onClose,
  onChange,
  sizes = "100vw",
  fit = "cover",
  quality = 75,
  screenEffect = true,
  labels = photoLabels,
  autoplay,
  adaptiveButtons = false,
  className = "",
}: PhotosViewerProps) {
  const count = photos.length;
  /** Position dans la piste : 0 = copie de la dernière, 1 à count = photos, count + 1 = copie de la première. */
  const [position, setPosition] = useState(start + 1);
  /** Décalage en px pendant un glisser (la piste suit le doigt). */
  const [offset, setOffset] = useState(0);
  /** Vrai pendant un geste ou un saut de boucle : pas de transition. */
  const [still, setStill] = useState(false);
  const moving = useRef(false);
  const fallback = useRef(0);
  const positionRef = useRef(position);
  const frame = useRef<HTMLDivElement>(null);
  const pointer = useRef<{
    id: number;
    x: number;
    y: number;
    horizontal: boolean | null;
  } | null>(null);

  const go = (step: number) => {
    if (moving.current || count < 2) return;
    setOffset(0);
    // Mouvement réduit : pas de transition (donc pas de transitionend), la boucle se règle tout de suite.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPosition((p) => ((p - 1 + step + count) % count) + 1);
      return;
    }
    moving.current = true;
    setStill(false);
    setPosition((p) => p + step);
    // Filet de sécurité si transitionend n'arrive pas (onglet en arrière-plan…) : le carrousel ne reste pas bloqué.
    const duration = parseFloat(getComputedStyle(frame.current?.firstElementChild ?? document.body).transitionDuration) || 0;
    window.clearTimeout(fallback.current);
    fallback.current = window.setTimeout(finish, duration * 1000 + 100);
  };

  /** Fin du glissement : débloque, et saute sans animation de la copie de bord vers la vraie photo. */
  const finish = () => {
    window.clearTimeout(fallback.current);
    moving.current = false;
    const p = positionRef.current;
    if (p === 0 || p === count + 1) {
      setStill(true);
      setPosition(p === 0 ? count : 1);
    }
  };

  useEffect(() => {
    positionRef.current = position;
  }, [position]);

  /** Fin d'un geste : change de photo au-delà du seuil, sinon revient en place. */
  const release = (distance: number) => {
    const width = frame.current?.clientWidth ?? 1;
    if (Math.abs(distance) > width * SWIPE_THRESHOLD) {
      go(distance < 0 ? 1 : -1);
    } else {
      setStill(false);
      setOffset(0);
    }
  };

  const onTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget && moving.current) finish();
  };

  // Après un saut de boucle, réactive la transition une fois la nouvelle position affichée.
  useEffect(() => {
    if (!still || pointer.current) return;
    let id = requestAnimationFrame(() => {
      id = requestAnimationFrame(() => setStill(false));
    });
    return () => cancelAnimationFrame(id);
  }, [still, position]);

  /** Glissé au doigt en cours ou juste fini : le clic qui suit n'agrandit pas la photo. */
  const swiped = useRef(false);
  // Glisser au doigt (tactile et stylet ; la souris garde les chevrons).
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    swiped.current = false;
    if (event.pointerType === "mouse" || moving.current || count < 2) return;
    pointer.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      horizontal: null,
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const start = pointer.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    // Le premier mouvement décide : horizontal = carrousel, vertical = défilement de la page.
    if (start.horizontal === null) {
      if (Math.abs(dx) < 4 && Math.abs(dy) < 4) return;
      start.horizontal = Math.abs(dx) > Math.abs(dy);
      if (!start.horizontal) {
        pointer.current = null;
        return;
      }
      swiped.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    setStill(true);
    setOffset(dx);
  };

  const onPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    const start = pointer.current;
    if (!start || start.id !== event.pointerId) return;
    pointer.current = null;
    if (start.horizontal) release(event.clientX - start.x);
  };

  // Défilement automatique : la photo suivante après la durée de la variable CSS, comptée depuis le dernier changement.
  const goRef = useRef(go);
  useEffect(() => {
    goRef.current = go;
  });
  // Flèches ← → du clavier : le carrousel le plus visible à l'écran change de photo (demande de l'utilisateur).
  useArrowKeys(frame, (direction) => goRef.current(direction));
  useEffect(() => {
    if (!autoplay || !frame.current) return;
    return registerAutoplay(frame.current);
  }, [autoplay]);
  const isCentered = useSyncExternalStore(
    subscribeCentered,
    () => centered !== null && centered === frame.current,
    () => false,
  );
  /** Souris sur le carrousel : le défilement automatique s'arrête, et reprend à la sortie (délai complet). */
  const [hovered, setHovered] = useState(false);
  useEffect(() => {
    if (!autoplay || !isCentered || hovered || count < 2) return;
    const value = getComputedStyle(document.documentElement).getPropertyValue(autoplay).trim();
    const delay = value.endsWith("ms") ? parseFloat(value) : parseFloat(value) * 1000;
    if (!delay) return;
    // Photo agrandie (ImageLightbox : sa place dans la page est masquée) : le carrousel attend la fermeture, pour que
    // l'image retourne à sa place.
    let id = 0;
    const tick = () => {
      if (frame.current?.querySelector('[style*="visibility: hidden"]')) id = window.setTimeout(tick, delay);
      else goRef.current(1);
    };
    id = window.setTimeout(tick, delay);
    return () => window.clearTimeout(id);
  }, [autoplay, isCentered, hovered, count, position]);

  // Index de la photo visée (une copie de bord vaut la photo qu'elle copie).
  const index = count ? (((position - 1) % count) + count) % count : 0;

  // Chevrons adaptés au fond : recalculés au changement de photo, au chargement de l'image et au redimensionnement.
  const buttons = useRef<HTMLDivElement>(null);
  const [adapted, setAdapted] = useState<[ButtonColor, ButtonColor] | null>(null);
  const [loaded, setLoaded] = useState(0);
  /** Dimensions de chaque photo chargée : place exacte de l'image en contain, d'où grandit l'agrandissement (sinon il
      partirait du cadre entier, déformé) ; données à l'agrandissement, qui n'a pas à relire le fichier (ouverture
      immédiate). */
  const [dims, setDims] = useState<Record<string, { w: number; h: number }>>({});
  useEffect(() => {
    const el = frame.current;
    const row = buttons.current;
    if (!adaptiveButtons || !el || !row) return;
    const update = () => {
      const img = el.querySelectorAll<HTMLImageElement>("img")[count > 1 ? index + 1 : 0];
      const [prev, next] = Array.from(row.children) as HTMLElement[];
      if (!img || !prev || !next) return;
      // L'image visée, à sa place finale (la piste peut être en plein glissement).
      const shift = el.getBoundingClientRect().left - img.getBoundingClientRect().left;
      const place = (zone: DOMRect) => new DOMRect(zone.left - shift, zone.top, zone.width, zone.height);
      const color = (b: HTMLElement) => colorUnder(img, place(b.getBoundingClientRect()), fit, el);
      setAdapted([color(prev), color(next)]);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [adaptiveButtons, index, count, fit, loaded]);
  useEffect(() => {
    onChange?.(index);
  }, [index, onChange]);

  if (count === 0) return null;

  // Piste avec les copies de bord pour la boucle.
  const track = count > 1 ? [photos[count - 1], ...photos, photos[0]] : photos;
  const shown = count > 1 ? position : 0;
  // Couleur des boutons : celle de la photo visée.
  const buttonColor = photos[index].buttonColor;

  return (
    <div
      ref={frame}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onClickCapture={(event) => {
        if (!swiped.current) return;
        swiped.current = false;
        event.preventDefault();
        event.stopPropagation();
      }}
      className={`relative flex size-full touch-pan-y flex-col items-center justify-center overflow-clip ${className}`}
    >
      <div
        onTransitionEnd={onTransitionEnd}
        style={{ translate: `calc(${-shown * 100}% + ${offset}px) 0` }}
        className={`absolute inset-0 flex ${still ? "" : slide}`}
      >
        {track.map((photo, i) => (
          <div
            key={`${i}-${photo.src}`}
            title={photo.description}
            aria-hidden={i !== shown}
            className="relative h-full w-full shrink-0 [container-type:size]"
          >
            {(() => {
              const image = (
                <Image
                  src={photo.src}
                  alt={photo.description}
                  fill
                  sizes={sizes}
                  quality={quality}
                  draggable={false}
                  onLoad={(event) => {
                    const { naturalWidth: w, naturalHeight: h } = event.currentTarget;
                    if (w && h)
                      setDims((all) =>
                        all[photo.src]?.w === w && all[photo.src]?.h === h ? all : { ...all, [photo.src]: { w, h } },
                      );
                    if (adaptiveButtons) setLoaded((n) => n + 1);
                  }}
                  className={`${fit === "contain" ? "object-contain" : "object-cover"} select-none`}
                />
              );
              const dim = dims[photo.src];
              const ratio = fit === "contain" && dim ? dim.w / dim.h : undefined;
              // Copies de bord (boucle) : pas agrandissables, la vraie photo l'est déjà.
              const copy = count > 1 && (i === 0 || i === track.length - 1);
              return copy ? (
                image
              ) : (
                <ZoomTrigger
                  src={photo.src}
                  alt={photo.description}
                  width={dim?.w}
                  height={dim?.h}
                  className="absolute inset-0 block size-full"
                >
                  {/* Zone à la taille de l'image affichée (contain) : l'agrandissement en part et y retourne. */}
                  <span
                    data-lightbox-visual
                    style={
                      ratio
                        ? {
                            width: `min(100cqw, 100cqh * ${ratio})`,
                            height: `min(100cqh, 100cqw / ${ratio})`,
                          }
                        : undefined
                    }
                    className="absolute inset-0 m-auto block size-full"
                  >
                    {image}
                  </span>
                </ZoomTrigger>
              );
            })()}
            {/* Mention (ex. IA) en bas à droite de l'image, comme celle des images de C-Média (caption regular,
                faded-black-40, marge spacing/xs) ; zone à la taille de l'image affichée en contain (ratio de la photo). */}
            {photo.mention && (
              <div
                aria-hidden
                style={
                  fit === "contain"
                    ? {
                        width: `min(100cqw, 100cqh * ${photo.mention.ratio})`,
                        height: `min(100cqh, 100cqw / ${photo.mention.ratio})`,
                      }
                    : undefined
                }
                className={`pointer-events-none absolute m-auto ${fit === "contain" ? "inset-0" : "inset-0 size-full"}`}
              >
                <span
                  className={`type-caption-regular absolute right-xs bottom-xs ${photo.mention.light ? "text-faded-white-40" : "text-faded-black-40"}`}
                >
                  {photo.mention.text}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
      {screenEffect && <div aria-hidden className="pointer-events-none absolute inset-0 bg-extra-screeneffect" />}

      {/* Rangée transparente aux clics entre les chevrons : la photo dessous reste cliquable (agrandissement). */}
      <div ref={buttons} className="pointer-events-none relative flex w-full items-center justify-between">
        <IconButton
          icon="CaretLeft"
          label={labels.previous}
          cursorLabel={labels.cursorPrevious}
          variant="tertiary"
          color={adapted?.[0] ?? buttonColor}
          onClick={() => go(-1)}
          className="pointer-events-auto"
        />
        <IconButton
          icon="CaretRight"
          label={labels.next}
          cursorLabel={labels.cursorNext}
          variant="tertiary"
          color={adapted?.[1] ?? buttonColor}
          onClick={() => go(1)}
          className="pointer-events-auto"
        />
      </div>

      {onClose && (
        <IconButton
          icon="X"
          label={commun.photos_fermer}
          cursorLabel={commun.curseur_photos_fermer}
          variant="tertiary"
          color={buttonColor}
          onClick={onClose}
          className="absolute! top-0 right-0"
        />
      )}
    </div>
  );
}
