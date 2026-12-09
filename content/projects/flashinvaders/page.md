---
# TEXTES DE LA PAGE PROJET FLASH INVADERS (/projects/flashinvaders)
# Modifie seulement le texte après « : ». Ne change pas le nom avant « : ».
# Les textes sont entre guillemets : garde-les. Pour un retour à la ligne, écris \n.
# Mise en forme dans un texte : **gras**, *italique*, [lien](https://…), [texte]{bright} (couleur).
# Les images et vidéos sont dans public/projects/flashinvaders/.

# Contexte
contexte_titre: Contexte
contexte_paragraphes:
  - "Flash Invaders est une application qui permet de « flasher » les mosaïques du street artiste Invader, posées dans la rue, pour gagner des points et monter dans le classement."
  - "C'est un projet scolaire (Mastère UX Design), réalisé seul sur trois mois, autour de la thématique des nouvelles mobilités. J'ai proposé une refonte de l'application pour en [améliorer l'expérience]{bright}, sur le plan fonctionnel comme graphique."
# Note en italique, colonne du milieu
contexte_note: "L'application étant gamifiée, je parle de [joueurs plutôt que d'utilisateurs]{bright}."
# Mes rôles (repris de l'introduction au projet de la méthode)
roles:
  - UX / UI Designer
  - UX Researcher
  - Chargé de création du prototype

# Libellés communs
objectif: "Objectif"
voir_methode_observation: Voir la méthode Observation terrain
voir_methode_user_journey: Voir la méthode User journey

# Encart en bas de chaque phase (page d'essai FlashinvadersBis) : texte à gauche, deux boutons à droite
encart_methode: Voir ma démarche UX
encart_suite: Voir l’étape suivante
# Bouton de l'encart de la dernière phase : ramène à la première
encart_debut: Retourner au début

# Découvrir (01)
phase_1_titre: Découvrir
phase_1_numero: (01)
phase_1_sous_titre: Explorer les besoins
phase_1_encart: "Ma façon de traiter la phase Découvrir est détaillée méthode par méthode dans la démarche UX, avec des exemples tirés de mes projets."

entretiens_titre: Entretiens exploratoires
entretiens_sous_titre: L'organisation
entretiens_duree_label: "Durée"
entretiens_duree: "Entre [20]{bright} et [30]{bright} minutes par entretien"
entretiens_objectif: "Comprendre les différentes façons de jouer, pour [améliorer l'expérience]{bright} de chacun [sans changer sa façon de jouer]{bright}."
entretiens_criteres_label: "Critères de recrutement"
entretiens_criteres:
  - Habiter à Paris ou en proche banlieue.
  - Avoir déjà joué ou jouer actuellement.
  - Moitié de joueurs de longue date, moitié de joueurs récents (certains avaient téléchargé l'application juste avant l'entretien).
entretiens_questions_label: "Exemples de questions posées"
entretiens_questions:
  - question: "Quand et comment avez-vous découvert Flash Invaders ?"
    objectif: "comprendre ce qui motive le joueur et, s'il joue depuis longtemps, ce qui lui donne envie de continuer."
  - question: "Comment faites-vous pour repérer les Invaders manquants ?"
    objectif: "identifier les besoins d'information que l'application ne couvre pas."
  - question: "Comment faites-vous ensuite pour les localiser ?"
    objectif: "repérer des comportements émergents et voir si d'autres applications y répondent."

audit_titre: Audit de l'existant
audit_sous_titre: "Exemple : la page « Live »"
audit_positifs_label: "Points positifs"
audit_positifs:
  - "Les pseudos visibles montrent une [communauté active]{bright}."
  - "L'option « Ville incluse », une fois désactivée, masque les Invaders flashés dans sa ville et évite de se gâcher la surprise."
  - Les joueurs peuvent voir les noms des Invaders existants, même manquants.
audit_negatifs_label: "Points négatifs"
audit_negatifs:
  - Aucune [interaction]{bright} n'est possible avec les photos ou les pseudos des autres joueurs.
  - Impossible de n'afficher que les Invaders flashés par ses amis ou par les joueurs qu'on suit.
audit_axes_label: "Axes d'amélioration"
audit_axes:
  - "Ajouter des Invaders à sa [liste de souhaits]{bright}."
  - "Ajouter un [onglet Amis]{bright} pour suivre leur activité."

benchmark_titre: Benchmark concurrentiel
benchmark_sous_titre: "Exemple : la fonctionnalité Routes de Pokémon GO"
benchmark_retenir_label: "À retenir"
benchmark_retenir:
  - Création de routes à partir du suivi GPS.
  - Départ et arrivée sur des éléments du jeu (les Pokéstops).
  - "[Partage avec la communauté]{bright} et choix d'une route sur une carte dédiée."
benchmark_eviter_label: "À éviter"
benchmark_eviter:
  - Les routes hors du périmètre [proche]{bright} ne sont pas visibles.
  - "[Manque de dimension communautaire]{bright} : impossible de faire une route à plusieurs."

observation_titre: Observation terrain
observation_organisation_label: "Organisation"
observation_organisation: "Une balade dans le Marais avec trois joueurs de [profils différents]{bright} : un expérimenté, un occasionnel et un novice."
observation_deroule_label: "Déroulé"
observation_deroule:
  - "Pour ne pas influencer les joueurs, je ne suis pas intervenu : je les ai suivis, observés et j'ai pris des notes."
  - À mi-parcours, j'ai interrogé chaque joueur à l'écart du groupe sur ce qui enrichirait son expérience.
observation_bonus_label: "Bonus"
observation_bonus: "nous avons croisé un autre joueur en train de flasher un Invader. Il suivait un itinéraire sur son téléphone, s'arrêtait à des points précis pour regarder autour de lui et marchait rapidement."
observation_apports_label: "Ce que cela a apporté"
observation_apports:
  - constat: L'expérimenté passait sans cesse de Flash Invaders à Google Maps.
    refonte: "→ Refonte : des [marqueurs personnels]{bright} dans l'application."
  - constat: Les joueurs ont choisi un itinéraire qui passait par un maximum d'Invaders.
    refonte: "→ Refonte : des [balades guidées]{bright} par des indices."
  - constat: Sans l'aide de l'expérimenté, le novice aurait peut-être abandonné.
    refonte: "→ Refonte : des [fonctionnalités communautaires]{bright}."

questionnaire_titre: Questionnaire et réseaux sociaux
questionnaire_deroule_label: "Déroulé"
questionnaire_deroule:
  - Créé sur Google Forms, envoyé aux joueurs de mon entourage puis publié sur Reddit
  - 17 questions
  - "Temps estimé : entre 5 et 10 minutes"
  - Réponses collectées dans Google Sheets
questionnaire_lien_label: "Lien"
questionnaire_lien_texte: Questionnaire Projet Flash Invaders
questionnaire_lien: https://docs.google.com/forms/d/e/1FAIpQLSdjNQkbkef8hUgJW9SN87c-1lJnpcvUEkGTFLicixz8YmABRg/viewform?usp=header
questionnaire_resultats_label: "Résultats"
questionnaire_resultats:
  - chiffre: "20"
    legende: joueurs ayant répondu
  - chiffre: "3"
    legende: Profils de joueurs identifiés
  - chiffre: "4"
    legende: Applications utilisées en moyenne pendant une session de jeu

# Définir (02)
phase_2_titre: Définir
phase_2_numero: (02)
phase_2_sous_titre: Préciser le problème à résoudre
phase_2_encart: "Ma façon de traiter la phase Définir est détaillée méthode par méthode dans la démarche UX, avec des exemples tirés de mes projets."

personas_titre: Personas
personas:
  - cible: "Cible principale :"
    prenom: Élodie
    description: fan d'Invader, très investie dans l'application.
    image: persona-elodie.webp
  - cible: "Cible secondaire :"
    prenom: Romain
    description: joueur régulier mais peu investi.
    image: persona-romain.webp

user_journey_titre: "User journey (Élodie)"
user_journey_sous_titre: Parcours d'Élodie sur l'application actuelle
user_journey_texte:
  - "Presque tout se passe [hors de l'application]{bright} : Instagram pour enquêter, Maps pour placer ses points et tracer son itinéraire, WhatsApp ou Discord pour retrouver ses amis. Flash Invaders n'est ouverte que le temps de flasher."
  - "La refonte vise donc à [ramener ces usages dans l'application]{bright}."

# Définir, page d'essai FlashinvadersBis (/projects/flashinvaders-bis) : persona et user journey
persona_titre: Persona
persona_principal: Principal
persona_secondaire: Secondaire
persona_age_label: Âge
persona_etudes_label: Études
persona_metier_label: Métier
persona_habite_label: Habite à
persona_statut_label: Collection
persona_attentes_label: Attentes sur ce type d’application
persona_frustrations_label: Frustrations sur ce type d’application
persona_deplacement_label: Méthode de déplacement
persona_gps_label: GPS
# Mobile : titres des lignes à ouvrir (biographie ; déplacement et GPS ensemble).
persona_biographie_label: Biographie
persona_outils_label: Déplacement et GPS
# Une fiche par cible (« cible » : principal ou secondaire) ; photo dans public/projects/flashinvaders/.
persona_fiches:
  - cible: principal
    nom: Élodie Grivois
    photo: persona-elodie-photo.webp
    age: "33 ans"
    etudes: Master en Commerce
    metier: PMO à Netflix
    habite: Pantin, France
    statut: "1 459 Invaders flashés"
    citation: "En tant que Flashinvadeuse, dès que je pars en vacances, j’en profite pour faire du vélo et chasser des Invaders."
    biographie: "Élodie habite la proche banlieue parisienne et se rend à Paris surtout pour le travail. Fan d'Invader, elle [s'investit beaucoup]{bright} dans Flash Invaders : le week-end, elle organise des sorties « flash » entre amis, et dès qu'elle peut, elle part en road trip à vélo, en France ou à l'étranger, pour flasher de nouveaux Invaders."
  - cible: secondaire
    nom: Romain Breguet
    photo: persona-romain-photo.webp
    age: "36 ans"
    etudes: BTS en Comptabilité
    metier: Comptable à Orange
    habite: Boulogne, France
    statut: "230 Invaders flashés"
    citation: "Quand je me balade, je lève les yeux, et si je vois un Invader sur un mur, je sors mon téléphone pour le flasher. Pas besoin de courir, c’est le hasard qui me les offre."
    biographie: "Romain habite à Boulogne-Billancourt. Il ne se rend à Paris en semaine que pour sortir au restaurant ou aller boire un verre avec ses amis. Il aime bien le street art mais n’a pas d’artiste préféré. [Peu investi]{bright} dans l’application Flash Invaders, il aime simplement [croiser ces petites œuvres par hasard]{bright}. Il ne sortirait donc jamais exprès pour en flasher."
# Listes des fiches : « liste » vaut traits, attentes ou frustrations.
persona_listes:
  - { cible: principal, liste: traits, texte: Extravertie }
  - { cible: principal, liste: traits, texte: Réfléchie }
  - { cible: principal, liste: traits, texte: Curieuse }
  - { cible: principal, liste: traits, texte: Tech-Addict }
  - { cible: principal, liste: attentes, texte: "Créer facilement ses itinéraires et les partager avec la communauté" }
  - { cible: principal, liste: attentes, texte: Voir rapidement les Invaders manquants }
  - { cible: principal, liste: attentes, texte: "Un GPS précis, suivi en temps réel" }
  - { cible: principal, liste: attentes, texte: "Débloquer des récompenses exclusives et interagir avec la carte" }
  - { cible: principal, liste: frustrations, texte: "Manque de précision sur le GPS, lenteur du rafraîchissement" }
  - { cible: principal, liste: frustrations, texte: "Manque de défis hebdomadaires et de mises à jour" }
  - { cible: principal, liste: frustrations, texte: Interface qui ne s’adapte pas au mode de déplacement }
  - { cible: principal, liste: frustrations, texte: "Des routes difficiles à créer à cause de l'interface" }
  - { cible: secondaire, liste: traits, texte: Calme }
  - { cible: secondaire, liste: traits, texte: Méthodique }
  - { cible: secondaire, liste: traits, texte: Rigoureux }
  - { cible: secondaire, liste: traits, texte: Tech-Addict }
  - { cible: secondaire, liste: attentes, texte: "Des interfaces et des mécaniques intuitives : il ne veut pas passer plus de deux minutes à chercher ce qu’il lui faut" }
  - { cible: secondaire, liste: attentes, texte: Être averti s'il passe à côté d’un objectif }
  - { cible: secondaire, liste: attentes, texte: Pouvoir entrer une adresse et suivre l’itinéraire comme sur Maps }
  - { cible: secondaire, liste: attentes, texte: "Pouvoir suivre ce que les autres font, pour améliorer sa propre expérience" }
  - { cible: secondaire, liste: attentes, texte: Avoir une visibilité claire de ce qu’il a déjà pour éviter de s’arrêter pour rien }
  - { cible: secondaire, liste: frustrations, texte: Avoir trop de fonctionnalités sans la possibilité de les désactiver }
  - { cible: secondaire, liste: frustrations, texte: "Être forcé à jouer lorsqu’il n’en a pas envie (pour des défis par exemple)" }
  - { cible: secondaire, liste: frustrations, texte: Un manque de personnalisation }
  - { cible: secondaire, liste: frustrations, texte: Perdre du temps à s’arrêter pour un objectif qu’il a déjà }
# Moyens de déplacement et GPS : « groupe » vaut deplacement ou gps ; « icone » = nom d'un fichier de public/icons.
persona_outils:
  - { cible: principal, groupe: deplacement, icone: PersonSimpleWalk, texte: Marche à pied }
  - { cible: principal, groupe: deplacement, icone: Bicycle, texte: Vélo (perso + Vélib') }
  - { cible: principal, groupe: gps, icone: GoogleMaps, texte: Google Maps }
  - { cible: principal, groupe: gps, icone: Waze, texte: Waze }
  - { cible: secondaire, groupe: deplacement, icone: PersonSimpleWalk, texte: Marche à pied }
  - { cible: secondaire, groupe: deplacement, icone: Bicycle, texte: Vélo (perso + Vélib') }
  - { cible: secondaire, groupe: gps, icone: GoogleMaps, texte: Google Maps }
  - { cible: secondaire, groupe: gps, icone: Waze, texte: Waze }

# User journey (essai) : catégories des cases
user_journey_etape_label: Étape
user_journey_contexte_label: Contexte
user_journey_pensees_label: Pensées
user_journey_motivations_label: Motivations
user_journey_insight_label: Insight
user_journey_painpoint_label: Painpoint
user_journey_opportunite_label: Opportunité
# Mobile : carrousel des étapes (boutons et points de la courbe, lecteurs d'écran).
user_journey_precedente: Étape précédente
user_journey_suivante: Étape suivante
user_journey_voir_etape: Voir l'étape
# Boutons d'affichage du user journey (desktop) : normal, 3 tuiles, 2 tuiles.
user_journey_vue_normale: 4 étapes
user_journey_vue_3: 3 étapes
user_journey_vue_2: 2 étapes
# Une ligne par étape ; chaque étape a deux colonnes (_1 et _2). Laisse "" pour une case vide.
# « emotion » = icône de public/icons ; « emotion_hauteur » = centre de l'icône, en px depuis le haut de la rangée (0 à 160).
user_journey_etapes:
  - titre: "1. Regarder sa collection"
    contexte_1: "Elle regarde sa collection chaque jour et la montre à ses amis et collègues."
    contexte_2: ""
    pensees: "« J’aime voir mes Invaders et ceux qu’il me reste à découvrir. »"
    motivations: "Prendre plaisir à voir ses Invaders flashés."
    insight: "La collection occupe une place centrale."
    painpoint: ""
    opportunite_1: "Mettre en avant la collection."
    opportunite_2: ""
    emotion: "SmileyLaughFill"
    emotion_hauteur: "40"
  - titre: "2. Identifier les Invaders manquants"
    contexte_1: "La collection se trie par nom, de A à Z (ex. : PA_1450)."
    contexte_2: "Elle a le 1448 puis le 1450 : sa cible est donc le PA_1449."
    pensees: "« À quoi ressemblent ceux que je n’ai pas ? »"
    motivations: "Découvrir encore plus d’Invaders."
    insight: ""
    painpoint: "Les Invaders manquants sont peu visibles."
    opportunite_1: ""
    opportunite_2: "Montrer les Invaders manquants pour donner envie de les découvrir."
    emotion: "SmileyLaughFill"
    emotion_hauteur: "40"
  - titre: "3. Enquêter sur les réseaux sociaux"
    contexte_1: "Sur Instagram, le hashtag de l’Invader mène aux indices d’autres chasseurs."
    contexte_2: "Elle analyse les photos : de l’herbe ? Un parc ? Une boutique ?\n→ Utilisation de l'application Street View."
    pensees: "« J’aime enquêter pour trouver la solution. »"
    motivations: "Trouver l’Invader par elle-même, grâce aux indices."
    insight: ""
    painpoint: "Uniquement des outils externes pour enquêter sur la position des Invaders."
    opportunite_1: ""
    opportunite_2: "Enquêter directement dans l’application."
    emotion: "SmileyFill"
    emotion_hauteur: "56"
  - titre: "4. Placer des marqueurs sur Maps"
    contexte_1: "Elle a de nombreuses cartes Maps, partagées avec ses amis."
    contexte_2: "Une fois l’Invader localisé, elle place un point sur la carte avec le nom de l'Invader."
    pensees: ""
    motivations: "Ne pas avoir à retenir les positions de chaque Invader, et aider ses amis à les trouver."
    insight: ""
    painpoint: "Encore un outil externe, pour une tâche fastidieuse."
    opportunite_1: ""
    opportunite_2: "Placer des marqueurs directement dans l’application."
    emotion: "SmileyMehFill"
    emotion_hauteur: "88"
  - titre: "5. Créer un itinéraire"
    contexte_1: "Avec plusieurs Invaders proches, elle relie les points en itinéraire Maps."
    contexte_2: "Elle modifie à la main l’ordre de passage."
    pensees: "« Fan d’Invader, j’adore ce jeu : il me fait sortir et admirer son travail. »"
    motivations: "Se balader entre amis en profitant de Paris et d’Invader."
    insight: ""
    painpoint: "Aucun outil d’itinéraire ne permet de gérer les étapes automatiquement."
    opportunite_1: ""
    opportunite_2: "Tracer un itinéraire passant par le plus d’Invaders non flashés."
    emotion: "SmileySadFill"
    emotion_hauteur: "120"
  - titre: "6. Se rendre au point de départ"
    contexte_1: "Après le travail, elle rejoint ses amis en Vélib' au point A de leur carte commune."
    contexte_2: ""
    pensees: ""
    motivations: "Commencer la balade."
    insight: "Les joueurs se coordonnent via WhatsApp, Discord, etc."
    painpoint: "Impossible de voir la position des autres joueurs."
    opportunite_1: "Discuter et créer des groupes dans l’application."
    opportunite_2: "Localiser ses amis et les joueurs à proximité."
    emotion: "SmileyFill"
    emotion_hauteur: "56"
  - titre: "7. Chasser les Invaders en balade"
    contexte_1: "À l’affût, le groupe alterne entre regarder la carte et les hauteurs pour repérer les Invaders."
    contexte_2: "La balade du jour se fait à pied : elle dépose son Vélib'."
    pensees: ""
    motivations: "Trouver les Invaders placés en marqueurs."
    insight: ""
    painpoint: "Regarder la carte augmente la charge cognitive."
    opportunite_1: ""
    opportunite_2: "Guider sans la vue : vibrations, sons, etc."
    emotion: "SmileyLaughFill"
    emotion_hauteur: "40"
  - titre: "8. Flasher un Invader"
    contexte_1: "Devant un Invader, chacun ouvre l'application pour le flasher."
    contexte_2: "Une fois l’Invader flashé, l’application est refermée."
    pensees: "« J'aime cette compétition : qui flashera en premier ? »"
    motivations: "Ajouter l’Invader à sa collection."
    insight: "L'application n’est ouverte que le temps de flasher."
    painpoint: "Allers-retours entre les applications Maps et Flash Invaders."
    opportunite_1: "Garder la carte visible sans quitter l’application."
    opportunite_2: ""
    emotion: "SmileyLaughFill"
    emotion_hauteur: "40"
  - titre: "9. Finir la balade"
    contexte_1: "Au dernier point, chacun fait le check-in des nouveaux Invaders."
    contexte_2: ""
    pensees: ""
    motivations: "Voir la collection augmenter, ainsi que les nouvelles mosaïques."
    insight: ""
    painpoint: "Aucun moyen de voir l'avant/après ni le dernier Invader flashé, etc."
    opportunite_1: "Mettre en avant les nouveaux Invaders flashés."
    opportunite_2: "Faire un récapitulatif de la balade, avec le nombre d'Invaders et d'autres informations."
    emotion: "SmileyNervousFill"
    emotion_hauteur: "104"
  - titre: "10. Retirer les Invaders flashés de Maps"
    contexte_1: "Plusieurs Invaders ont été flashés, prévus ou non dans les marqueurs."
    contexte_2: "Il faut les retirer de toutes les cartes concernées."
    pensees: "« C’est long de tout retirer de la carte… »"
    motivations: "Ne pas repasser au même endroit lors des prochaines sorties."
    insight: ""
    painpoint: "Retirer chaque marqueur est fastidieux, voire bloquant sur une carte partagée."
    opportunite_1: "Repérer facilement les Invaders flashés grâce aux marqueurs dans l'application."
    opportunite_2: "Enrichir la collection avec la position de chaque Invader."
    emotion: "SmileySadFill"
    emotion_hauteur: "120"

# Développer (03)
phase_3_titre: Développer
phase_3_numero: (03)
phase_3_sous_titre: Imaginer des solutions
phase_3_encart: "Ma façon de traiter la phase Développer est détaillée méthode par méthode dans la démarche UX, avec des exemples tirés de mes projets."

arborescence_titre: Arborescence
arborescence_sous_titre: Clarifier et enrichir l'existant
# Légende : une ligne par page (« page » = nom utilisé par les post-it ci-dessous ; la couleur est fixée dans le code).
arborescence_legende:
  - page: flash
    nom: Flash
  - page: carte
    nom: Carte
  - page: collection
    nom: Collection
  - page: communaute
    nom: Communauté
  - page: compte
    nom: Compte
arborescence_legende_note: Chaque couleur correspond à une page.
# Post-it : ligne (1 à 6) et colonne (1 à 9) dans le tableau, page (couleur), texte, et page affichée en bas.
arborescence_postits:
  - { ligne: 1, colonne: 2, page: flash, texte: "On/Off\nLumière flash", etiquette: Flash }
  - { ligne: 1, colonne: 3, page: flash, texte: Flasher un Invader, etiquette: Flash }
  - { ligne: 1, colonne: 5, page: carte, texte: Chercher une adresse, etiquette: Carte }
  - { ligne: 1, colonne: 6, page: carte, texte: Naviguer sur la carte, etiquette: Carte }
  - { ligne: 1, colonne: 7, page: collection, texte: Regarder ses Invaders déjà flashés, etiquette: Collection }
  - { ligne: 1, colonne: 8, page: communaute, texte: Ajouter un ami, etiquette: Communauté }
  - { ligne: 1, colonne: 9, page: communaute, texte: Activer/désactiver flash, etiquette: Communauté }
  - { ligne: 1, colonne: 10, page: compte, texte: Voir ses stats joueur, etiquette: Compte }
  - { ligne: 1, colonne: 11, page: compte, texte: Accéder aux paramètres, etiquette: Compte }
  - { ligne: 2, colonne: 2, page: flash, texte: "On/Off\nPartage ami", etiquette: Flash }
  - { ligne: 2, colonne: 3, page: flash, texte: S'informer sur un Invader, etiquette: Flash }
  - { ligne: 2, colonne: 5, page: carte, texte: Paramétrer sa balade (+/- fonct.), etiquette: Carte }
  - { ligne: 2, colonne: 6, page: carte, texte: Placer des marqueurs sur l'itinéraire, etiquette: Carte }
  - { ligne: 2, colonne: 7, page: collection, texte: Voir les informations d'un Invader, etiquette: Collection }
  - { ligne: 2, colonne: 8, page: communaute, texte: Voir l'actualité de ses amis, etiquette: Communauté }
  - { ligne: 2, colonne: 9, page: communaute, texte: Activer/désactiver flash, etiquette: Communauté }
  - { ligne: 2, colonne: 10, page: compte, texte: Personnaliser son avatar, etiquette: Compte }
  - { ligne: 2, colonne: 11, page: compte, texte: Personnaliser ses couleurs d'interface, etiquette: Compte }
  - { ligne: 3, colonne: 5, page: carte, texte: Suivre l'itinéraire, etiquette: Carte }
  - { ligne: 3, colonne: 6, page: communaute, texte: Démarrer une balade commune, etiquette: Communauté }
  - { ligne: 3, colonne: 7, page: collection, texte: Comparer la collection (amis/global), etiquette: Collection }
  - { ligne: 3, colonne: 8, page: communaute, texte: Ajouter un marqueur sur la carte des amis, etiquette: Communauté }
  - { ligne: 3, colonne: 9, page: communaute, texte: Partager ce marqueur, etiquette: Communauté }
  - { ligne: 3, colonne: 10, page: compte, texte: Modifier ses adresses enregistrées, etiquette: Compte }
  - { ligne: 3, colonne: 11, page: compte, texte: Voir ses badges, etiquette: Compte }
  - { ligne: 4, colonne: 3, page: flash, texte: "Onboarding\nFlash", etiquette: Flash }
  - { ligne: 4, colonne: 4, page: carte, texte: "Onboarding\nNavigation/itinéraire", etiquette: Carte }
  - { ligne: 4, colonne: 5, page: carte, texte: Valider l'arrivée, etiquette: Carte }
  - { ligne: 4, colonne: 6, page: compte, texte: Voir l'historique des balades, etiquette: Compte }
  - { ligne: 4, colonne: 7, page: collection, texte: Voir les Invaders manquants, etiquette: Collection }
  - { ligne: 4, colonne: 8, page: communaute, texte: Rejoindre les réseaux sociaux, etiquette: Communauté }
  - { ligne: 5, colonne: 5, page: carte, texte: "Stats sur la balade (temps, km…)", etiquette: Carte }
  - { ligne: 5, colonne: 6, page: compte, texte: Voir ses stats précédentes, etiquette: Compte }
  - { ligne: 5, colonne: 7, page: collection, texte: Cliquer sur un manquant, etiquette: Collection }
  - { ligne: 6, colonne: 4, page: carte, texte: Relancer la balade, etiquette: Carte }
  - { ligne: 6, colonne: 5, page: carte, texte: Partager sa balade et ses stats, etiquette: Carte }
  - { ligne: 6, colonne: 6, page: compte, texte: Partager d'anciennes balades, etiquette: Compte }
  - { ligne: 6, colonne: 7, page: collection, texte: Placer des marqueurs sur la carte, etiquette: Collection }

wireframe_titre: Wireframe
wireframe_sous_titre: Parcours d'inscription et tutoriels
wireframe_embed: https://embed.figma.com/design/mpaucUVKo6gh4MXMAg8fQ7/Projet-Trimestriel---Nouvelle-Mobilit%C3%A9?node-id=526-2312&embed-host=share&page-selector=false

design_system_titre: Design system et charte graphique

# Livrer (04)
phase_4_titre: Livrer
phase_4_numero: (04)
phase_4_sous_titre: Finaliser la solution
phase_4_encart: "Ma façon de traiter la phase Livrer est détaillée méthode par méthode dans la démarche UX, avec des exemples tirés de mes projets."

prototype_titre: Prototype
prototype_sous_titre: "Vidéo du prototype : l'inscription, puis une balade avec itinéraire."

presentation_titre: Présentation Figma Slides
presentation_sous_titre: Support de la soutenance orale.
presentation_embed: https://embed.figma.com/deck/ri3YTgCNSn15MkbQZ9TOfP/Flash-Invaders-Pr%C3%A9sentation-18.04?node-id=1-807&viewport=-148%2C-140%2C0.75&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&embed-host=share

# Page d'essai FlashinvadersBis (/projects/flashinvaders-bis) : reprend les textes ci-dessus, plus ceux-ci.
# Écrans de l'application (audit) : fichiers dans public/projects/flashinvaders/, un par ligne,
# dans l'ordre des onglets de la barre de navigation de l'application (de gauche à droite).
audit_ecrans:
  - app-help.webp
  - app-live.webp
  - app-flash.webp
  - app-gallery.webp
  - app-account.webp
# Écran affiché en premier (un des fichiers ci-dessus) : à gauche les onglets de gauche, à droite ceux de droite.
audit_ecran_depart: app-flash.webp
audit_ecran_description: Écran de l'application Flash Invaders
audit_ecran_precedent: Écran précédent
audit_ecran_suivant: Écran suivant
curseur_audit_ecran_precedent: Précédente
curseur_audit_ecran_suivant: Suivante
# Benchmark : zoom au survol d'un écran
benchmark_zoom: "Zoomer sur l'écran"
curseur_benchmark_zoom: Zoomer
# Questionnaire intégré à la page
questionnaire_embed: https://docs.google.com/forms/d/e/1FAIpQLSdjNQkbkef8hUgJW9SN87c-1lJnpcvUEkGTFLicixz8YmABRg/viewform?embedded=true
# Développer et Livrer : textes provisoires (à remplacer)
wireframe_deroule_label: "En quelques mots"
wireframe_deroule: "Le wireframe basse fidélité est une esquisse d'interface en blocs gris. Il sert à [valider la structure]{bright} et les parcours avant de travailler l'apparence."
wireframe_methode_label: "Méthode"
wireframe_methode: "Le parcours du premier lancement est d'abord posé en [post-it]{bright}, puis traduit en écrans : inscription, tutoriel de la barre de navigation et tutoriel de la carte."
design_system_sous_titre: "Une identité pixel art, au service de la lisibilité"
design_system_label: "Charte graphique"
design_system_texte: "Le logo et les titres utilisent [Tektur](https://fonts.google.com/specimen/Tektur), une typographie qui évoque les [jeux rétro]{bright} tout en restant lisible à l'écran. La palette se limite à deux couleurs principales, un bleu nuit et un bleu lavande, pour une identité reconnaissable et une [hiérarchie claire]{bright}."
design_system_univers_label: "Un univers pixel art"
design_system_univers: "Toutes les formes sont [carrées et pointues]{bright}, comme les angles des mosaïques. Les ombres ont très peu de flou pour garder ce rendu net, et l'avatar est utilisé dans l'expérience visuelle."
design_system_composants_label: "Design system"
design_system_composants: "Typographies, couleurs, icônes, boutons, formulaires de connexion et d'inscription, choix de l'avatar : chaque élément est décliné en [composants réutilisables]{bright} sur toute l'application."
# Carrousel du design system : images design-system-1.webp à design-system-3.webp
design_system_image_description: Design system et charte graphique de l'application Flash Invaders
design_system_image_precedente: Image précédente
design_system_image_suivante: Image suivante
curseur_design_system_precedente: Précédente
curseur_design_system_suivante: Suivante
prototype_deroule_label: "Déroulé"
prototype_deroule: "Le prototype a servi à démontrer le [MVP]{bright} au jury, c'est-à-dire la version minimale de l'application. Deux parcours y sont enregistrés : l'inscription, puis une balade, de l'itinéraire jusqu'au flash d'un Invader."
presentation_label: "Soutenance"
presentation_texte: "Cette présentation retrace la [démarche]{bright}, de la recherche au design system, avant la démonstration du MVP en vidéo."
---
