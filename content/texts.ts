import accueilSource from "./pages/accueil.md";
import aProposSource from "./pages/a-propos.md";
import contactSource from "./pages/contact.md";
import projetsSource from "./pages/projets.md";
import introuvableSource from "./pages/introuvable.md";
import communSource from "./commun.md";
import cMediaSource from "./projects/c-media/page.md";
import flashInvadersSource from "./projects/flashinvaders/page.md";
import { iconNames, type IconName } from "@/components/ui/Icon/icon-names";

/*
 * Textes du site, modifiables dans content/ : commun.md (en-tête, menu, pied de page, tuiles)
 * et un fichier par page dans content/pages/.
 * Chaque liste ci-dessous donne les clés attendues : une clé absente du fichier bloque la compilation
 * avec un message qui nomme le fichier et la clé.
 * Utilisable côté serveur comme côté client (fichiers lus à la compilation).
 */

function texts<const K extends string, const L extends string = never>(
  file: string,
  source: Record<string, string | string[] | Record<string, string>[]>,
  keys: readonly K[],
  /** Clés attendues sous forme de liste (« - » par ligne). */
  lists: readonly L[] = [],
) {
  for (const key of keys) {
    if (typeof source[key] !== "string") throw new Error(`content/${file} : le texte « ${key} » est manquant.`);
  }
  for (const key of lists) {
    if (!Array.isArray(source[key])) throw new Error(`content/${file} : la liste « ${key} » est manquante.`);
  }
  return source as Record<K, string> & Record<L, string[]>;
}

export const commun = texts("commun.md", communSource, [
  "site_titre",
  "site_description",
  "entete_accueil",
  "entete_projets",
  "entete_a_propos",
  "entete_contact",
  "menu_ouvrir",
  "menu_fermer",
  "naviguer_titre",
  "naviguer_accueil",
  "naviguer_showreel",
  "naviguer_demarche_ux",
  "naviguer_projets",
  "naviguer_a_propos",
  "contacter_titre",
  "contacter_linkedin",
  "contacter_instagram",
  "contacter_email",
  "contacter_telephone",
  "message_curieux",
  "message_decouvre",
  "savoir_plus_titre",
  "savoir_plus_cv",
  "savoir_plus_demarche_ux",
  "savoir_plus_contacter",
  "visuel_afficher",
  "visuel_remettre_noir",
  "visuel_recommencer",
  "visuel_bien_joue",
  "visuel_editeur",
  "pied_signature",
  "pied_annee",
  "pied_design_par",
  "tuile_nouveau",
  "tuile_voir_projet",
  "tuile_bientot",
  "autres_projets_titre",
  "infos_numero",
  "infos_question",
  "infos_reponse",
  "photos_precedente",
  "photos_suivante",
  "photos_fermer",
  "photos_appuie",
  "header_image_reste_appuye",
  "champ_supprimer",
  "curseur_menu_ouvrir",
  "curseur_menu_fermer",
  "curseur_visuel_afficher",
  "curseur_visuel_remettre_noir",
  "curseur_visuel_editeur",
  "curseur_voir_projet",
  "curseur_bientot",
  "curseur_photos_precedente",
  "curseur_photos_suivante",
  "curseur_photos_fermer",
  "curseur_champ_supprimer",
  "curseur_agrandir",
  "curseur_regarder_dessous",
  "curseur_video_lecture",
  "curseur_video_pause",
  "curseur_couper_son",
  "curseur_remettre_son",
  "curseur_methode_etape",
  "curseur_methode_intro_ouvrir",
  "curseur_methode_intro_fermer",
  "curseur_methode_selectionner",
  "curseur_methode_fermer_page",
  "curseur_video_fermer",
  "video_lecture",
  "video_pause",
  "video_couper_son",
  "video_remettre_son",
  "video_son_coupe",
  "video_volume",
  "video_progression",
  "video_agrandir",
  "video_fermer",
  "audio_lecture",
  "audio_pause",
  "audio_progression",
  "chargement_progression",
  "double_probleme",
  "double_solution",
  "double_decouvrir",
  "double_definir",
  "double_developper",
  "double_livrer",
  "double_texte_diamants",
  "double_texte_probleme",
  "double_texte_01",
  "double_texte_02",
  "double_texte_solution",
  "double_texte_03",
  "double_texte_04",
  "double_consigne",
  "double_commencer",
  "double_redecouvrir",
  "double_revenir_debut",
  "double_etape_precedente",
  "double_etape_suivante",
  "double_copyright",
  "methode_definition_titre",
  "methode_projet_titre",
  "methode_etape_suivante",
  "methode_etape_suivante_court",
  "methode_precedente",
  "methode_suivante",
  "methode_ouvrir",
  "methode_fermer",
  "methode_agrandir",
  "methode_image_fermer",
  "methode_terminees",
  "methode_bonus",
  "methode_bonus_texte",
  "methode_bonus_page_secrete",
  "methode_bonus_page_secrete_court",
  "methode_bonus_page_secrete_lien",
  "methode_bonus_telecharger",
  "methode_bonus_legende",
]);

export const accueil = texts("pages/accueil.md", accueilSource, [
  "titre",
  "showreel",
  "demarche_ux",
  "demarche_methode",
  "demarche_methode_nom",
  "demarche_description",
  "demarche_copyright",
  "showreel_duree",
  "showreel_logiciel",
  "showreel_attends",
  "showreel_metier",
  "showreel_projets",
  "appliquer_methode",
  "appliquer_methode_nom",
], ["showreel_mots_cles"]);

export const projets = texts("pages/projets.md", projetsSource, [
  "titre",
  "recent_details",
  "recent_titre",
  "autres_details",
  "autres_titre",
]);

export const introuvable = texts("pages/introuvable.md", introuvableSource, [
  "entete_titre",
  "entete_texte",
  "retour_accueil",
  "retour_accueil_court",
  "acceder_editeur",
  "curseur_editeur",
  "tout_reveler",
  "editeur_zone",
  "editeur_guide",
  "editeur_guide_etape",
  "editeur_guide_1_titre",
  "editeur_guide_1_texte",
  "editeur_guide_2_titre",
  "editeur_guide_2_texte",
  "editeur_guide_3_titre",
  "editeur_guide_3_texte",
  "editeur_guide_passer",
  "editeur_guide_suivant",
  "editeur_guide_commencer",
  "editeur_main",
  "editeur_pinceau",
  "editeur_pinceau_1",
  "editeur_pinceau_3",
  "editeur_pinceau_6",
  "editeur_gomme",
  "editeur_taille_gomme",
  "editeur_remplir",
  "editeur_couleur",
  "editeur_fond_dessin",
  "carte_titre",
  "carte_fermer",
  "carte_signature",
  "carte_nom",
  "carte_qr",
  "carte_parametres",
  "carte_appliquer_signature",
  "carte_couleur_fond",
  "carte_couleur_signature",
  "carte_couleur_nom",
  "carte_couleur_qr",
  "carte_telecharger",
  "carte_fichier",
  "carte_fichier_sans_nom",
  "editeur_aides",
  "editeur_aides_fermer",
  "editeur_touche_ctrl",
  "editeur_touche_cmd",
  "editeur_raccourci_1",
  "editeur_raccourci_2",
  "editeur_raccourci_3",
  "editeur_raccourci_4",
  "editeur_raccourci_5",
  "editeur_raccourci_6",
  "editeur_raccourci_7",
  "editeur_raccourci_8",
  "editeur_raccourci_9",
  "editeur_couleurs_portfolio",
  "editeur_couleurs_perso",
  "editeur_ajouter_couleur",
  "editeur_modifier_couleur",
  "editeur_valider_couleur",
  "editeur_hex",
  "editeur_couleur_cadre",
  "editeur_couleur_nuance",
  "editeur_tailles",
  "editeur_options_fermer",
  "editeur_effacer",
  "editeur_annuler",
  "editeur_refaire",
  "editeur_dezoomer",
  "editeur_zoomer",
  "editeur_zoom",
  "editeur_exporter",
  "editeur_copier_lien",
  "editeur_lien_copie",
  "editeur_lien_duree",
  "editeur_dessin_indisponible",
  "editeur_fond_transparent",
  "editeur_fond",
  "editeur_recadrer",
  "editeur_valider",
  "editeur_quitter_titre",
  "editeur_quitter_texte",
  "editeur_quitter_rester",
  "editeur_quitter_partir",
  "editeur_terminer",
  "editeur_telecharge",
  "editeur_fichier",
  "indice",
]);

export const aPropos = texts(
  "pages/a-propos.md",
  aProposSource,
  ["titre", "entete_details", "entete_titre", "entete_image", "faq_titre"],
  ["entete_tags"],
);

export const contact = texts("pages/contact.md", contactSource, [
  "titre",
  "photos_texte",
  "formulaire_details",
  "formulaire_titre",
  "obligatoire_legende",
  "au_moins_un_texte",
  "au_moins_un_separateur",
  "objet_titre",
  "objet_details",
  "objet_obligatoire",
  "objet_icone",
  "message_titre",
  "message_details",
  "message_obligatoire",
  "message_icone",
  "email_invalide",
  "telephone_invalide",
  "envoyer",
  "envoye",
  "alerte_envoi",
  "alerte_envoye",
  "alerte_hors_ligne",
  "alerte_hors_ligne_details",
  "alerte_echec",
  "alerte_echec_details",
  "mail_objet",
  "mail_objet_debut",
]);

/* Champs du formulaire de contact (content/pages/contact.md) : ordre, textes, obligatoire, icône et type. */

export type ContactFieldType = "texte" | "email" | "telephone";

export type ContactField = {
  titre: string;
  /** Vide : pas de texte sous le trait. */
  details: string;
  /** Astérisque ; vrai aussi pour « au moins un ». */
  obligatoire: boolean;
  /** « au moins un » : champ du groupe dont il suffit qu'un champ soit rempli correctement. */
  auMoinsUn: boolean;
  /** Absente : pas d'icône avant le texte. */
  icone?: IconName;
  type: ContactFieldType;
  /** Autocomplétion du navigateur (absente : aucune). */
  autocompletion?: ContactAutocomplete;
};

/* Valeurs d'autocomplétion acceptées dans content/pages/contact.md (attribut HTML autocomplete). */
const contactAutocompletes = ["given-name", "family-name", "name", "email", "tel", "organization"] as const;
export type ContactAutocomplete = (typeof contactAutocompletes)[number];

const fieldTypes: readonly ContactFieldType[] = ["texte", "email", "telephone"];

function contactField(where: string, block: Record<string, string | undefined>): ContactField {
  const fail = (message: string): never => {
    throw new Error(`content/pages/contact.md, ${where} : ${message}`);
  };
  const titre = block.titre ?? fail("le texte « titre » est manquant.");
  const obligatoire = block.obligatoire ?? "non";
  if (!["oui", "non", "au moins un"].includes(obligatoire)) {
    fail(`« obligatoire » doit valoir oui, non ou au moins un (« ${obligatoire} »).`);
  }
  const icone = block.icone ?? "";
  if (icone !== "" && !(iconNames as readonly string[]).includes(icone)) {
    fail(`l'icône « ${icone} » n'existe pas dans public/icons.`);
  }
  const autocompletion = block.autocompletion ?? "";
  if (autocompletion !== "" && !(contactAutocompletes as readonly string[]).includes(autocompletion)) {
    fail(`« autocompletion » doit valoir ${contactAutocompletes.join(", ")} ou "" (« ${autocompletion} »).`);
  }
  const type = block.type ?? "texte";
  if (!(fieldTypes as readonly string[]).includes(type)) fail(`« type » doit valoir texte, email ou telephone (« ${type} »).`);
  return {
    titre,
    details: block.details ?? "",
    obligatoire: obligatoire !== "non",
    auMoinsUn: obligatoire === "au moins un",
    icone: icone === "" ? undefined : (icone as IconName),
    type: type as ContactFieldType,
    autocompletion: autocompletion === "" ? undefined : (autocompletion as ContactAutocomplete),
  };
}

const contactFieldBlocks = contactSource.champs;
if (!Array.isArray(contactFieldBlocks) || !contactFieldBlocks.every((block) => typeof block === "object")) {
  throw new Error("content/pages/contact.md : la liste de blocs « champs » est manquante.");
}

/** Champs deux par ligne à partir de la tablette, dans l'ordre du fichier. */
export const contactFields = (contactFieldBlocks as Record<string, string>[]).map((block, index) =>
  contactField(`champ n° ${index + 1}`, block),
);

/** Objet du message, pleine largeur juste au-dessus du message. */
export const contactObjet = contactField("objet", {
  titre: contact.objet_titre,
  details: contact.objet_details,
  obligatoire: contact.objet_obligatoire,
  icone: contact.objet_icone,
});

/** Zone du message, pleine largeur au-dessus du bouton Envoyer. */
export const contactMessage = contactField("message", {
  titre: contact.message_titre,
  details: contact.message_details,
  obligatoire: contact.message_obligatoire,
  icone: contact.message_icone,
});

/** Page projet C-Media (content/projects/c-media/page.md). */
export const cMedia = texts(
  "projects/c-media/page.md",
  cMediaSource,
  [
    "contexte_titre",
    "contexte_texte",
    "contexte_intro",
    "entreprise_titre",
    "entreprise_groupe_titre",
    "entreprise_groupe_texte",
    "entreprise_filiale_texte",
    "entreprise_solutions_texte",
    "entreprise_logo_groupe",
    "entreprise_logo_filiale",
    "equipe_titre",
    "equipe_texte_1",
    "equipe_texte_2",
    "equipe_texte_3",
    "equipe_texte_4",
    "schema_lead",
    "schema_lead_label",
    "schema_lead_court",
    "schema_po",
    "schema_po_label",
    "schema_moi",
    "schema_moi_label",
    "schema_moi_court",
    "schema_devs",
    "schema_devs_label",
    "schema_devs_court",
    "schema_validation",
    "schema_cadrage",
    "schema_specifications_desktop",
    "schema_specifications_mobile",
    "schema_retours",
    "schema_apprentissages",
    "projets_titre",
    "projets_intervention",
    "projet_1_titre",
    "projet_1_texte",
    "projet_1_enjeu",
    "projet_1_action_1_titre",
    "projet_1_action_1_texte",
    "projet_1_action_2_titre",
    "projet_1_action_2_texte",
    "projet_1_action_3_titre",
    "projet_1_action_3_texte",
    "projet_2_titre",
    "projet_2_texte",
    "projet_2_enjeu",
    "projet_2_action_1_titre",
    "projet_2_action_1_texte",
    "projet_2_action_2_titre",
    "projet_2_action_2_texte",
    "projet_2_action_2_note",
    "projet_2_action_3_titre",
    "projet_2_action_3_texte",
    "projet_3_titre",
    "projet_3_texte",
    "projet_3_enjeu",
    "projet_3_action_1_titre",
    "projet_3_action_1_texte",
    "projet_3_action_2_titre",
    "projet_3_action_2_texte",
    "projet_3_action_3_titre",
    "projet_3_action_3_texte",
    "apprentissages_titre",
    "appris_1_titre",
    "appris_1_texte",
    "appris_1_suite",
    "appris_2_titre",
    "appris_2_texte",
    "appris_2_suite",
    "appris_3_titre",
    "appris_3_texte",
    "appris_3_suite",
    "appris_4_titre",
    "appris_4_texte",
    "appris_4_suite",
  ],
  ["contexte_liste", "entreprise_canaux", "roles"],
);

/** Liste de blocs attendue dans un fichier de textes, chaque bloc avec les champs donnés. */
function blocks<const F extends string>(
  file: string,
  source: Record<string, string | string[] | Record<string, string>[]>,
  key: string,
  fields: readonly F[],
) {
  const value = source[key];
  if (!Array.isArray(value) || value.some((item) => typeof item !== "object")) {
    throw new Error(`content/${file} : la liste de blocs « ${key} » est manquante.`);
  }
  (value as Record<string, string>[]).forEach((block, i) => {
    for (const field of fields) {
      if (typeof block[field] !== "string") throw new Error(`content/${file} : « ${field} » manque dans le bloc ${i + 1} de « ${key} ».`);
    }
  });
  return value as Record<F, string>[];
}

const FLASH_INVADERS = "projects/flashinvaders/page.md";

/** Vérifie qu'un champ de chaque bloc nomme une icône de public/icons. */
function flashIcons<const F extends string, const I extends F>(key: string, list: Record<F, string>[], field: I) {
  list.forEach((block, i) => {
    if (!(iconNames as readonly string[]).includes(block[field])) {
      throw new Error(`content/${FLASH_INVADERS} : l'icône « ${block[field]} » (bloc ${i + 1} de « ${key} ») n'existe pas dans public/icons.`);
    }
  });
  return list as (Record<Exclude<F, I>, string> & Record<I, IconName>)[];
}

/** Page projet Flash Invaders (content/projects/flashinvaders/page.md). */
export const flashInvaders = {
  ...texts(
    FLASH_INVADERS,
    flashInvadersSource,
    [
      "contexte_titre",
      "contexte_note",
      "objectif",
      "voir_methode_observation",
      "voir_methode_user_journey",
      "encart_methode",
      "encart_suite",
      "encart_debut",
      "phase_1_titre",
      "phase_1_numero",
      "phase_1_sous_titre",
      "phase_1_encart",
      "entretiens_titre",
      "entretiens_sous_titre",
      "entretiens_duree_label",
      "entretiens_duree",
      "entretiens_objectif",
      "entretiens_criteres_label",
      "entretiens_questions_label",
      "audit_titre",
      "audit_sous_titre",
      "audit_positifs_label",
      "audit_negatifs_label",
      "audit_axes_label",
      "benchmark_titre",
      "benchmark_sous_titre",
      "benchmark_retenir_label",
      "benchmark_eviter_label",
      "observation_titre",
      "observation_organisation_label",
      "observation_organisation",
      "observation_deroule_label",
      "observation_bonus_label",
      "observation_bonus",
      "observation_apports_label",
      "questionnaire_titre",
      "questionnaire_deroule_label",
      "questionnaire_deroule",
      "questionnaire_lien_label",
      "questionnaire_lien_texte",
      "questionnaire_lien",
      "questionnaire_resultats_label",
      "phase_2_titre",
      "phase_2_numero",
      "phase_2_sous_titre",
      "phase_2_encart",
      "personas_titre",
      "user_journey_titre",
      "user_journey_sous_titre",
      "persona_titre",
      "persona_principal",
      "persona_secondaire",
      "persona_age_label",
      "persona_etudes_label",
      "persona_metier_label",
      "persona_habite_label",
      "persona_statut_label",
      "persona_attentes_label",
      "persona_frustrations_label",
      "persona_deplacement_label",
      "persona_gps_label",
      "user_journey_etape_label",
      "user_journey_contexte_label",
      "user_journey_pensees_label",
      "user_journey_insight_label",
      "user_journey_painpoint_label",
      "user_journey_opportunite_label",
      "phase_3_titre",
      "phase_3_numero",
      "phase_3_sous_titre",
      "phase_3_encart",
      "arborescence_titre",
      "arborescence_audit_label",
      "arborescence_audit",
      "arborescence_legende_note",
      "wireframe_titre",
      "wireframe_sous_titre",
      "wireframe_embed",
      "design_system_titre",
      "phase_4_titre",
      "phase_4_numero",
      "phase_4_sous_titre",
      "phase_4_encart",
      "prototype_titre",
      "prototype_sous_titre",
      "presentation_titre",
      "presentation_sous_titre",
      "presentation_embed",
      "audit_ecran_description",
      "audit_ecran_depart",
      "audit_ecran_precedent",
      "audit_ecran_suivant",
      "curseur_audit_ecran_precedent",
      "curseur_audit_ecran_suivant",
      "wireframe_deroule_label",
      "wireframe_deroule",
      "design_system_sous_titre",
      "design_system_label",
      "design_system_texte",
      "design_system_image_description",
      "design_system_image_precedente",
      "design_system_image_suivante",
      "curseur_design_system_precedente",
      "curseur_design_system_suivante",
      "prototype_deroule_label",
      "prototype_deroule",
      "presentation_label",
      "presentation_texte",
      "benchmark_zoom",
      "curseur_benchmark_zoom",
      "questionnaire_embed",
    ],
    [
      "contexte_paragraphes",
      "roles",
      "entretiens_criteres",
      "audit_positifs",
      "audit_negatifs",
      "audit_axes",
      "benchmark_retenir",
      "benchmark_eviter",
      "observation_deroule",
      "user_journey_texte",
      "audit_ecrans",
    ],
  ),
  entretiens_questions: blocks(FLASH_INVADERS, flashInvadersSource, "entretiens_questions", ["question", "objectif"]),
  observation_apports: blocks(FLASH_INVADERS, flashInvadersSource, "observation_apports", ["constat", "refonte"]),
  questionnaire_resultats: blocks(FLASH_INVADERS, flashInvadersSource, "questionnaire_resultats", ["chiffre", "legende"]),
  personas: blocks(FLASH_INVADERS, flashInvadersSource, "personas", ["cible", "prenom", "description", "image"]),
  persona_fiches: blocks(FLASH_INVADERS, flashInvadersSource, "persona_fiches", [
    "cible",
    "nom",
    "photo",
    "age",
    "etudes",
    "metier",
    "habite",
    "statut",
    "citation",
    "biographie",
  ]),
  persona_listes: blocks(FLASH_INVADERS, flashInvadersSource, "persona_listes", ["cible", "liste", "texte"]),
  persona_outils: flashIcons(
    "persona_outils",
    blocks(FLASH_INVADERS, flashInvadersSource, "persona_outils", ["cible", "groupe", "icone", "texte"]),
    "icone",
  ),
  user_journey_etapes: flashIcons(
    "user_journey_etapes",
    blocks(FLASH_INVADERS, flashInvadersSource, "user_journey_etapes", [
      "titre",
      "contexte_1",
      "contexte_2",
      "pensees_1",
      "pensees_2",
      "insight",
      "painpoint",
      "opportunite_1",
      "opportunite_2",
      "emotion",
      "emotion_hauteur",
    ]),
    "emotion",
  ),
  arborescence_legende: blocks(FLASH_INVADERS, flashInvadersSource, "arborescence_legende", ["page", "nom"]),
  arborescence_postits: blocks(FLASH_INVADERS, flashInvadersSource, "arborescence_postits", [
    "ligne",
    "colonne",
    "page",
    "texte",
    "etiquette",
  ]),
};
