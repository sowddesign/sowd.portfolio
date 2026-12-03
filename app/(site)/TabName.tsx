"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { tabName } from "@/components/ui/link-target";

/* Onglet nommé d'après la page affichée (ex. « sowd:/ » pour l'accueil) : un lien interne ouvert « dans un nouvel
   onglet » (newTabProps) réutilise l'onglet où cette page est déjà ouverte, même arrivée autrement que par un lien,
   et l'amène à l'adresse du lien (ex. la bonne étape de la méthode) au lieu d'en ouvrir un autre (demande de
   l'utilisateur). Le nom suit la navigation dans l'onglet. */
export function TabName() {
  const pathname = usePathname();
  useEffect(() => {
    window.name = tabName(pathname);
  }, [pathname]);
  return null;
}
