"use client";

import { useEffect, useRef, useState } from "react";
import { IconButton } from "@/components/ui/IconButton";
import { cssPx, quickScrollTo } from "@/components/ui/Methode/MethodeContainer";
import { commun } from "@/content/texts";

/*
 * Bouton « remonter » des pages projet (demande de l'utilisateur) : iconButton primary brand ArrowUp, fixe en bas à
 * droite, aux marges des pages projet (spacing/md, spacing/lg en mise en page desktop). Placé juste après l'en-tête du projet : il
 * apparaît en fondu (--motion-duration-base / --motion-ease-out) dès que l'en-tête n'est plus visible sous l'en-tête du
 * site. Au clic, défilement doux et court vers le haut (quickScrollTo, comme la méthode).
 * Discret (demande de l'utilisateur) : --back-to-top-rest-opacity au repos, opaque au survol et au focus clavier.
 * Autres pages du site (afterFirstScreen, demande de l'utilisateur) : même bouton et mêmes marges, qui apparaît une
 * fois le premier écran défilé (une hauteur d'écran) ; une page sans défilement ne l'affiche jamais.
 * Partout : il disparaît dès que le haut du pied de page atteint le milieu de l'écran (demande de l'utilisateur).
 */
export function BackToTop({ afterFirstScreen = false }: { afterFirstScreen?: boolean }) {
  const mark = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const footer = document.querySelector("footer");
      const nearFooter = !!footer && footer.getBoundingClientRect().top <= window.innerHeight / 2;
      if (afterFirstScreen) {
        setShown(!nearFooter && window.scrollY >= window.innerHeight);
        return;
      }
      const el = mark.current;
      if (el) setShown(!nearFooter && el.getBoundingClientRect().top <= cssPx("--page-header-height"));
    };
    const onChange = () => void (frame ||= requestAnimationFrame(check));
    check();
    window.addEventListener("scroll", onChange, { passive: true });
    window.addEventListener("resize", onChange);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onChange);
      window.removeEventListener("resize", onChange);
    };
  }, [afterFirstScreen]);

  return (
    <>
      {/* Repère : bas de l'en-tête du projet. */}
      <div aria-hidden ref={mark} />
      <div
        className={`fixed right-md bottom-md z-10 transition-opacity duration-(--motion-duration-base) ease-(--motion-ease-out) motion-reduce:transition-none project-desktop:right-lg project-desktop:bottom-lg ${
          shown
            ? "opacity-(--back-to-top-rest-opacity) hover:opacity-100 has-focus-visible:opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        inert={!shown}
      >
        <IconButton
          icon="ArrowUp"
          variant="primary"
          color="brand"
          label={commun.remonter}
          cursorLabel={commun.curseur_remonter}
          onClick={() => quickScrollTo(0)}
        />
      </div>
    </>
  );
}
