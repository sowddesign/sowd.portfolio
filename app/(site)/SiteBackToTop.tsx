"use client";

import { usePathname } from "next/navigation";
import { BackToTop } from "@/components/ui/BackToTop";

/* Bouton « remonter » sur toutes les pages du site (demande de l'utilisateur), sauf les pages projet qui ont le leur
   (apparition après leur en-tête) : il apparaît une fois le premier écran défilé. */
export function SiteBackToTop() {
  const pathname = usePathname();
  if (/^\/projects\/[^/]+/.test(pathname)) return null;
  return <BackToTop key={pathname} afterFirstScreen />;
}
