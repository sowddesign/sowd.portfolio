import { patternGeometry, toFramePx } from "../LogoPattern";
import { logoPatternPaths } from "../LogoPattern/logo-pattern-paths";
import { tokenDuration } from "../token-duration";

/*
 * Rendu canvas du coloriage de footerVisual, sur le modèle de l'éditeur de dessin (motif-editor-engine.ts) :
 *  - logo dessiné une fois par couleur (sprite à la résolution affichée), puis simplement copié à chaque logo ;
 *  - aucun rendu en continu : on dessine seulement quand quelque chose change, et l'animation ne tourne que
 *    pendant les fondus en cours ;
 *  - logo sous le pointeur calculé directement (boîte du logo puis tracé), sans test du navigateur sur des
 *    centaines de tracés SVG.
 * Rendu identique à l'ancien SVG : contour border/neutral/black de 12 sous le remplissage, logos
 * en shape/neutral/black ou shape/brand/brand, fondu --motion-duration-base / --motion-ease-out par logo.
 */

const { scale, originX, originY, logoMin, logoMax } = patternGeometry;
const STROKE = 12;
/** Taille du logo, repère interne. */
const LOGO_UNITS = 442;

export type PaintLogo = { key: string; x: number; y: number };

/** Couleur d'un token, résolue par le navigateur (les tokens peuvent être des color-mix). */
function tokenColor(host: Element, token: string) {
  const probe = document.createElement("span");
  probe.style.color = `var(${token})`;
  host.append(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();
  return color;
}

/** Courbe CSS cubic-bezier(x1, y1, x2, y2) d'un token, en fonction (linéaire si la valeur n'est pas lisible). */
function tokenEasing(host: Element, token: string) {
  const match = getComputedStyle(host)
    .getPropertyValue(token)
    .match(/cubic-bezier\(([^)]+)\)/);
  const [x1, y1, x2, y2] = match ? match[1].split(",").map(Number) : [0, 0, 1, 1];
  const bezier = (a: number, b: number, t: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
  return (x: number) => {
    // Recherche par dichotomie du paramètre t dont l'abscisse vaut x.
    let lo = 0,
      hi = 1,
      t = x;
    for (let i = 0; i < 20; i++) {
      if (bezier(x1, x2, t) < x) lo = t;
      else hi = t;
      t = (lo + hi) / 2;
    }
    return bezier(y1, y2, t);
  };
}

export function createPaintCanvas(base: HTMLCanvasElement, top: HTMLCanvasElement) {
  const host = base.parentElement ?? document.body;
  const paths = logoPatternPaths.map((d) => new Path2D(d));
  const strokeColor = tokenColor(host, "--border-neutral-black");
  const fills = { black: tokenColor(host, "--shape-neutral-black"), brand: tokenColor(host, "--shape-brand-brand") };
  const duration = tokenDuration(host, "--motion-duration-base");
  const ease = tokenEasing(host, "--motion-ease-out");
  const bctx = base.getContext("2d")!;
  const tctx = top.getContext("2d")!;
  // Contexte réservé au test du logo sous le pointeur (repère interne du logo).
  const hit = document.createElement("canvas").getContext("2d")!;
  hit.lineWidth = STROKE;
  hit.lineJoin = "round";

  let logos: PaintLogo[] = [];
  let dpr = 1;
  /** Logos colorés (gardés ici, hors de React : aucun rendu de composant pendant le coloriage). */
  const painted = new Set<string>();
  let overlayKeys: "all" | ReadonlySet<string> = "all";
  /** Fondus en cours : logo → instant de départ et sens (true = vers brand). */
  const fades = new Map<PaintLogo, { start: number; toBrand: boolean }>();
  let frame = 0;

  /* Logo d'une couleur, dessiné une fois à la résolution affichée. */
  const sprites = new Map<keyof typeof fills, { c: HTMLCanvasElement; pad: number }>();
  const spriteOf = (fill: keyof typeof fills) => {
    let s = sprites.get(fill);
    if (!s) {
      const unit = scale * dpr;
      const pad = Math.ceil((STROKE / 2) * unit) + 1;
      const c = document.createElement("canvas");
      c.width = c.height = Math.ceil(LOGO_UNITS * unit) + 2 * pad;
      const x = c.getContext("2d")!;
      x.translate(pad, pad);
      x.scale(unit, unit);
      x.strokeStyle = strokeColor;
      x.lineWidth = STROKE;
      x.lineJoin = "round";
      paths.forEach((p) => x.stroke(p));
      x.fillStyle = fills[fill];
      paths.forEach((p) => x.fill(p));
      s = { c, pad };
      sprites.set(fill, s);
    }
    return s;
  };
  // Coin haut gauche du logo (repère interne 0, 0) en px de la frame.
  const left = (l: PaintLogo) => toFramePx(l.x, originX);
  const topOf = (l: PaintLogo) => toFramePx(l.y, originY);
  const stamp = (ctx: CanvasRenderingContext2D, l: PaintLogo, fill: keyof typeof fills) => {
    const s = spriteOf(fill);
    ctx.drawImage(s.c, Math.round(left(l) * dpr) - s.pad, Math.round(topOf(l) * dpr) - s.pad);
  };
  /** Rectangle occupé par un logo (px canvas, contour compris). */
  const boxOf = (l: PaintLogo) => {
    const s = spriteOf("black");
    const x = Math.round(left(l) * dpr) - s.pad;
    const y = Math.round(topOf(l) * dpr) - s.pad;
    return [x, y, x + s.c.width, y + s.c.height] as const;
  };

  /** Un logo, fondu en cours compris. */
  const drawLogo = (l: PaintLogo, now: number) => {
    const fade = fades.get(l);
    if (!fade) return stamp(bctx, l, painted.has(l.key) ? "brand" : "black");
    stamp(bctx, l, fade.toBrand ? "black" : "brand");
    bctx.globalAlpha = ease(Math.min((now - fade.start) / duration, 1));
    stamp(bctx, l, fade.toBrand ? "brand" : "black");
    bctx.globalAlpha = 1;
  };
  /** Motif entier, dans l'ordre de superposition (taille de la frame seulement). */
  const drawAll = (now: number) => {
    bctx.clearRect(0, 0, base.width, base.height);
    for (const l of logos) drawLogo(l, now);
  };
  /*
   * Fondus (comme la zone redessinée de l'éditeur) : seule la place de chaque logo qui change est effacée, puis les
   * logos qui la touchent sont reposés dans l'ordre de superposition. Le reste du motif n'est pas redessiné.
   */
  const step = (now: number) => {
    for (const changing of [...fades.keys()]) {
      const [x0, y0, x1, y1] = boxOf(changing);
      bctx.save();
      bctx.beginPath();
      bctx.rect(x0, y0, x1 - x0, y1 - y0);
      bctx.clip();
      bctx.clearRect(x0, y0, x1 - x0, y1 - y0);
      for (const l of logos) {
        const [a0, b0, a1, b1] = boxOf(l);
        if (a1 > x0 && a0 < x1 && b1 > y0 && b0 < y1) drawLogo(l, now);
      }
      bctx.restore();
    }
    for (const [l, fade] of fades) if (now - fade.start >= duration) fades.delete(l);
    frame = fades.size ? requestAnimationFrame(step) : 0;
  };
  const request = () => {
    if (!frame) frame = requestAnimationFrame(step);
  };

  /** Calque des logos en brand (« tout voir » et reset), seulement les logos demandés. */
  const drawTop = () => {
    tctx.clearRect(0, 0, top.width, top.height);
    for (const l of logos) if (overlayKeys === "all" || overlayKeys.has(l.key)) stamp(tctx, l, "brand");
  };

  return {
    /** Taille de la frame et logos à afficher. */
    setLayout(next: PaintLogo[], width: number, height: number) {
      const nextDpr = window.devicePixelRatio || 1;
      if (nextDpr !== dpr) sprites.clear();
      dpr = nextDpr;
      logos = next;
      base.width = top.width = Math.round(width * dpr);
      base.height = top.height = Math.round(height * dpr);
      fades.clear();
      cancelAnimationFrame(frame);
      frame = 0;
      drawAll(performance.now());
      drawTop();
    },
    /** Colore des logos ; animate : fondu (sinon changement immédiat). Renvoie true si un logo a changé. */
    paint(keys: string[], animate: boolean) {
      const added = keys.filter((k) => !painted.has(k));
      if (!added.length) return false;
      const now = performance.now();
      for (const key of added) {
        painted.add(key);
        const l = logos.find((logo) => logo.key === key);
        if (l) fades.set(l, { start: animate && duration > 0 ? now : -Infinity, toBrand: true });
      }
      request();
      return true;
    },
    /** Tous les logos en noir, sans fondu. Renvoie les logos qui étaient colorés. */
    clear() {
      const was = new Set(painted);
      painted.clear();
      fades.clear();
      cancelAnimationFrame(frame);
      frame = 0;
      drawAll(performance.now());
      return was;
    },
    /** Au moins un logo coloré, et tous les logos affichés colorés. */
    progress() {
      return { started: painted.size > 0, all: logos.length > 0 && logos.every(({ key }) => painted.has(key)) };
    },
    setOverlay(keys: "all" | ReadonlySet<string>) {
      overlayKeys = keys;
      drawTop();
    },
    /** Logo sous un point de la frame (px), le plus haut en cas de chevauchement. */
    logoAt(px: number, py: number) {
      for (let i = logos.length - 1; i >= 0; i--) {
        const l = logos[i];
        const ix = (px - left(l)) / scale;
        const iy = (py - topOf(l)) / scale;
        if (ix < logoMin || iy < logoMin || ix > logoMax || iy > logoMax) continue;
        if (paths.some((p) => hit.isPointInPath(p, ix, iy) || hit.isPointInStroke(p, ix, iy))) return l.key;
      }
      return undefined;
    },
    destroy() {
      cancelAnimationFrame(frame);
    },
  };
}

export type PaintCanvas = ReturnType<typeof createPaintCanvas>;
