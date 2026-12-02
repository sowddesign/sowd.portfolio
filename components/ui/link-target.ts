/*
 * Cible d'un lien ouvert dans un nouvel onglet (boutons de renvoi, liens des fiches méthode).
 * Lien interne : onglet nommé d'après la page visée, sans « ? » ni « # » (tabName), pour que le navigateur réutilise
 * l'onglet où cette page est déjà ouverte et l'amène à l'adresse du lien (ex. l'accueil ouvert : il passe à la bonne
 * étape de la méthode) au lieu d'en créer un autre (demande de l'utilisateur). Chaque page du site donne ce nom
 * à son onglet (app/(site)/TabName.tsx), qu'elle ait été ouverte par un lien ou non. Sans « noopener », qui empêcherait
 * de retrouver l'onglet par son nom : sans risque, la page ouverte est sur le même site.
 * Lien externe : nouvel onglet à chaque fois, isolé (noopener noreferrer).
 */
/** Nom d'onglet d'une page : « sowd: » suivi du chemin, sans requête ni ancre. */
export function tabName(href: string) {
  return `sowd:${href.split(/[?#]/)[0] || "/"}`;
}

export function newTabProps(href: string) {
  if (/^https?:\/\//.test(href)) return { target: "_blank", rel: "noopener noreferrer" } as const;
  return { target: tabName(href) } as const;
}
