"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/*
 * Liens vers l'accueil (bouton « accueil », logo sowd, menu) cliqués depuis l'accueil : retour en haut de la page
 * (demande de l'utilisateur), en fluide comme les ancres (scroll-behavior de <html>). Ailleurs, Next.js ouvre
 * l'accueil en haut de page.
 */

export function HomeTopScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") return;
    const onClick = (event: MouseEvent) => {
      // Pas de test de defaultPrevented : le Link de Next.js annule le clic natif avant cet écouteur.
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== "/" || url.hash) return;
      window.scrollTo({ top: 0 });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname]);

  return null;
}
