---
# TEXTES DE LA PAGE PROJET GRAINE (/projects/graine)
# Modifie seulement le texte après « : ». Ne change pas le nom avant « : ».
# Les textes sont entre guillemets : garde-les. Pour un retour à la ligne, écris \n.
# Mise en forme dans un texte : **gras**, *italique*, [lien](https://…), [texte]{bright} (couleur).
# Les images sont dans public/projects/graine/.

# Contexte
contexte_titre: Contexte
contexte_paragraphes:
  - "graine est une application mobile pour apprendre à s'occuper de ses plantes en s'amusant : acheter des graines, les planter, s'en occuper, gagner des points, recommencer."
  - "C'est mon **projet de fin d'études** du Mastère UX Design (ICAN, 2024–2026), réalisé en duo avec Lenny Brugier. Il est en lien avec mon mémoire sur la **gamification des outils professionnels** : rendre accessible une activité perçue comme difficile, avec une gamification personnalisable qui motive sans jamais punir."
roles:
  - UX researcher
  - DA
  - Design system manager
  - Documentation

# Encart en bas de chaque phase : texte à gauche, deux boutons à droite
encart_methode: Voir ma démarche UX
encart_suite: Voir l’étape suivante
# Bouton de l'encart de la dernière phase : ramène à la première
encart_debut: Retourner au début

# Découvrir (01)
phase_1_titre: Découvrir
phase_1_numero: (01)
phase_1_sous_titre: Explorer les besoins
phase_1_encart: "Ma façon de traiter la phase Découvrir est détaillée méthode par méthode dans la démarche UX, avec des exemples tirés de mes projets."
# Définir (02)
phase_2_titre: Définir
phase_2_numero: (02)
phase_2_sous_titre: Préciser le problème à résoudre
phase_2_encart: "Ma façon de traiter la phase Définir est détaillée méthode par méthode dans la démarche UX, avec des exemples tirés de mes projets."
# Développer (03)
phase_3_titre: Développer
phase_3_numero: (03)
phase_3_sous_titre: Imaginer des solutions
phase_3_encart: "Ma façon de traiter la phase Développer est détaillée méthode par méthode dans la démarche UX, avec des exemples tirés de mes projets."
# Livrer (04)
phase_4_titre: Livrer
phase_4_numero: (04)
phase_4_sous_titre: Finaliser la solution
phase_4_encart: "Ma façon de traiter la phase Livrer est détaillée méthode par méthode dans la démarche UX, avec des exemples tirés de mes projets."

# Mindmapping et brainstorming
idees_titre: Mindmapping et brainstorming
mindmapping_label: "Mindmapping :"
mindmapping_texte: "Nous sommes partis de trois mots clés liés à nos deux mémoires, gamification, jeu vidéo et sérieux. La carte mentale construite autour d'eux a fait émerger une intention : rendre accessible un sujet sérieux grâce aux codes du jeu vidéo."
brainstorming_label: "Brainstorming :"
brainstorming_texte: "Cette intention a servi de point de départ à un atelier de brainstorming, avec une seule règle : tout dire, sans limite. Nous en avons retenu trois idées, puis pesé le pour et le contre de chacune :"
brainstorming_idees:
  - Une application pour apprendre à jardiner en s'amusant.
  - Une application de géocaching de randonnée, façon course d'orientation.
  - Une application pour suivre l'éducation de son animal de compagnie.
brainstorming_finale: "[Idée finale]{bright} : nous avons mélangé les deux premières. Le joueur s'occupe de ses plantes chez lui, puis l'application l'incite à sortir pour retrouver ces mêmes plantes dehors."
mindmapping_image_description: Carte mentale autour de la gamification, du jeu vidéo et du sérieux
brainstorming_image_description: Idées retenues du brainstorming, avec leurs avantages et leurs inconvénients

# Recherche documentaire
recherche_titre: Recherche documentaire
recherche_image_description: Recherche documentaire
chiffres_label: "Chiffres clés :"
# Chiffres clés : chiffre, légende, source (texte du lien) et lien de la source
chiffres:
  - chiffre: "+1 609"
    legende: pas par jour en moyenne avec un programme gamifié
    source: Méta-analyse de 16 essais, Journal of Medical Internet Research
    lien: https://www.jmir.org/2022/1/e26779
  - chiffre: "89 % vs 74 %"
    legende: de bonnes réponses avec une évaluation gamifiée (Quizizz) contre une évaluation classique
    source: Zhang et Crawford, 2023
    lien: https://link.springer.com/article/10.1007/s10639-023-12034-7#Sec1
  - chiffre: "35 %"
    legende: des Français voient l'entretien du jardin comme une contrainte, dont la moitié ont entre 18 et 34 ans
    source: UNEP – Ifop, 2025
    lien: https://documents.lesentreprisesdupaysage.fr/pub/documents/DP-Unep-x-Ifop-2025.pdf
  - chiffre: "89,5 %"
    legende: des 18–34 ans jouent aux jeux vidéo
    source: SELL, 2024
    lien: https://www.sell.fr/sites/default/files/essentiel-jeu-video/ejv_octobre_2024_0.pdf
freins: "[Les freins identifiés]{bright} : le manque de confiance en ses capacités, la durée de vie jugée faible des plantes, et des graines perçues comme économiques mais « réservées aux connaisseurs » (Kantar pour Valhor, 2025)."

# Questionnaire
questionnaire_titre: Questionnaire
questionnaire_deroule_label: "Déroulé :"
questionnaire_deroule:
  - "Réalisé avec l’outil Google Forms, le questionnaire a d'abord été envoyé aux utilisateurs de notre entourage, puis publié dans un post Reddit."
  - 18 questions (dont 3 facultatives)
  - "Temps estimé : Entre 10 et 15 minutes"
  - 47 répondants. Les réponses ont été collectées dans Google Sheets
questionnaire_resultats_label: "Résultats :"
questionnaire_resultats:
  - chiffre: "47"
    legende: répondants
  - chiffre: "30"
    legende: réponses aux questions ouvertes
  - chiffre: "8"
    legende: infographies de synthèse
questionnaire_embed: https://docs.google.com/forms/d/e/1FAIpQLSe9H74pOK6WpJji0ijYhWf8pGuoAt3hegETkokjRDJdrTUHvQ/viewform?embedded=true

# Benchmark concurrentiel : une application par bloc, ses écrans dans le carrousel (public/projects/graine/)
benchmark_titre: Benchmark concurrentiel
benchmark_applications:
  - nom: PictureThis
    description: Identification et diagnostic des plantes par photo.
    retenir: "À retenir : une aide pas à pas pour bien cadrer la photo, et de vraies photos de joueurs sur les fiches plantes."
    eviter: "À éviter : le rappel d'arrosage demande un intervalle à un novice qui ne le connaît pas. Une proposition par défaut est plus adaptée."
    ecrans: benchmark-picturethis-1.webp, benchmark-picturethis-2.webp, benchmark-picturethis-3.webp, benchmark-picturethis-4.webp, benchmark-picturethis-5.webp, benchmark-picturethis-6.webp
  - nom: Groww
    description: Aide au jardinage selon la saison, la météo et la géolocalisation.
    retenir: "À retenir : un planning qui regroupe les tâches de toutes ses plantes. L'identification par pourcentage de correspondance nous a inspiré les quiz de reconnaissance."
    eviter: "À éviter : des conseils en texte dense, des boutons trop petits et une accessibilité faible."
    ecrans: benchmark-groww-1.webp, benchmark-groww-2.webp, benchmark-groww-3.webp, benchmark-groww-4.webp, benchmark-groww-5.webp, benchmark-groww-6.webp
  - nom: Komoot
    description: Planification d'itinéraires de randonnée et de vélo.
    retenir: "À retenir : une carte des points d'intérêt avec une bottom-sheet de détails, et des événements créés par la communauté."
    eviter: "À éviter : un classement par niveau peu adapté aux joueurs occasionnels."
    ecrans: benchmark-komoot-1.webp, benchmark-komoot-2.webp, benchmark-komoot-3.webp, benchmark-komoot-4.webp, benchmark-komoot-5.webp, benchmark-komoot-6.webp
# Texte alternatif d'un écran (suivi du nom de l'application)
benchmark_ecran_description: Écran de l'application
benchmark_ecran_precedent: Écran précédent
benchmark_ecran_suivant: Écran suivant

# ---------- Définir ----------

# Persona : boutons, libellés
persona_titre: Persona
persona_principal: Principal
persona_secondaire: Secondaire
persona_age_label: Âge
persona_metier_label: Métier
persona_habite_label: Habite à
persona_statut_label: Statut
persona_plantes_label: Plantes
persona_biographie_label: Biographie
persona_attentes_label: Attentes
persona_frustrations_label: Frustrations
persona_motivations_label: Motivations
persona_appareils_label: Appareil (utilisé en jardinant)
persona_applications_label: Applications
# Mobile : titre de la ligne qui regroupe appareils et applications
persona_outils_label: Appareils et applications
# Une fiche par cible (« cible » : principal ou secondaire) ; photo dans public/projects/graine/.
persona_fiches:
  - cible: principal
    nom: Sara H.
    photo: persona-sara.webp
    age: "24"
    metier: Ingénieure agro-alimentaire
    habite: Paris, France
    statut: Célibataire
    plantes: 4 en intérieur
    citation: "Le bonheur est une graine qui, lorsqu'on la cultive avec amour et patience, fleurit en un jardin intérieur qui embaume chaque instant de vie."
    auteur: "- Taha-Hassine Ferhat."
    biographie: "Sara s’intéresse aux plantes principalement pour l’aspect décoratif et apaisant. Elle a peu de connaissances sur le sujet, et ne maitrise pas bien l’entretien de ses plantes. En plus, l’aspect contraignant du jardinage ne l’aide pas à en prendre soin correctement. Elle pourrait être motivée par une expérience amusante, agrémentée de rappels pour arroser, couper etc."
  - cible: secondaire
    nom: Jules, Victor et Jade
    photo: persona-famille.webp
    age: 39 ans, 38 ans et 11 ans.
    metier: Variés
    habite: Bordeaux, France
    statut: Mariés et enfant
    plantes: 15 au total
    citation: "Quelqu'un peut s'asseoir à l'ombre aujourd'hui parce que, quelqu'un d'autre a planté un arbre il y a longtemps."
    auteur: "- Warren Buffett."
    biographie: "Couple amateur de plantes. Jules maîtrise leur entretien, alors que Victor aime jardiner sans avoir la main verte. Ils souhaitent transmettre cette passion à leur fille, Jade, à travers des activités manuelles en famille et la découverte de plantes en balade, tout en continuant d'apprendre."
# Listes des fiches : « liste » vaut traits, attentes, frustrations, motivations_1 (colonne de gauche) ou motivations_2 (droite).
persona_listes:
  - { cible: principal, liste: traits, texte: Passionnée }
  - { cible: principal, liste: traits, texte: Rigoureuse }
  - { cible: principal, liste: traits, texte: Curieuse }
  - { cible: principal, liste: traits, texte: Sociable }
  - { cible: principal, liste: attentes, texte: Apprendre à s’occuper de ses plantes en s’amusant }
  - { cible: principal, liste: attentes, texte: "Un suivi, comme un carnet de notes personnalisable" }
  - { cible: principal, liste: attentes, texte: "Des rappels “arroser”, “ajouter de l’engrais”, etc. dans son calendrier" }
  - { cible: principal, liste: attentes, texte: Trouver des plantes adaptées à son mode de vie }
  - { cible: principal, liste: frustrations, texte: "Ne pas pouvoir partager ce qu’elle apprend (photos, badges etc.)" }
  - { cible: principal, liste: frustrations, texte: "Passer plus de temps à regarder des tutos, plutôt qu’à pratiquer" }
  - { cible: principal, liste: frustrations, texte: "Les récompenses liées au hasard, sans façon alternative de les obtenir" }
  - { cible: principal, liste: frustrations, texte: Des points inutilisables }
  - { cible: principal, liste: motivations_1, texte: Être plus assidue sur l’entretien }
  - { cible: principal, liste: motivations_1, texte: Outil photo/scanner }
  - { cible: principal, liste: motivations_2, texte: Mieux connaître ses plantes }
  - { cible: principal, liste: motivations_2, texte: Participer à des activités }
  - { cible: secondaire, liste: traits, texte: Méticuleux }
  - { cible: secondaire, liste: traits, texte: Créatifs }
  - { cible: secondaire, liste: traits, texte: Débrouillards }
  - { cible: secondaire, liste: traits, texte: Altruistes }
  - { cible: secondaire, liste: attentes, texte: Des interactions en groupe rapproché }
  - { cible: secondaire, liste: attentes, texte: "Passer du temps dehors, l’écran en support" }
  - { cible: secondaire, liste: attentes, texte: Avoir une raison pour s’occuper du jardin et des plantes d’intérieur }
  - { cible: secondaire, liste: attentes, texte: Être guidés pour s’occuper de plantes depuis la plantation }
  - { cible: secondaire, liste: frustrations, texte: "Ne pas s’amuser, par manque de défis de découverte ou de sorties" }
  - { cible: secondaire, liste: frustrations, texte: Des termes trop compliqués pour un novice ou un enfant }
  - { cible: secondaire, liste: frustrations, texte: Ne rien apprendre en cas de bon niveau déjà acquis }
  - { cible: secondaire, liste: frustrations, texte: Une communauté trop peu présente }
  - { cible: secondaire, liste: motivations_1, texte: Découvrir de nouveaux usages }
  - { cible: secondaire, liste: motivations_1, texte: Mieux connaître leurs plantes }
  - { cible: secondaire, liste: motivations_2, texte: Participer à des activités }
  - { cible: secondaire, liste: motivations_2, texte: Être plus assidus sur l’entretien }
# Appareils et applications : « groupe » vaut appareils ou applications ; « icone » = nom d'un fichier de public/icons.
persona_outils:
  - { cible: principal, groupe: appareils, icone: DeviceMobileCamera, texte: Mobile (90%) }
  - { cible: principal, groupe: appareils, icone: Desktop, texte: Ordinateur (10%) }
  - { cible: principal, groupe: applications, icone: Duolingo, texte: Duolingo }
  - { cible: principal, groupe: applications, icone: InstagramLogoFill, texte: Instagram }
  - { cible: principal, groupe: applications, icone: GoogleLogoFill, texte: Google }
  - { cible: secondaire, groupe: appareils, icone: DeviceTabletCamera, texte: Tablette (55%) }
  - { cible: secondaire, groupe: appareils, icone: DeviceMobileCamera, texte: Mobile (45%) }
  - { cible: secondaire, groupe: applications, icone: Babbel, texte: Babbel }
  - { cible: secondaire, groupe: applications, icone: FacebookLogoFill, texte: Facebook }
  - { cible: secondaire, groupe: applications, icone: RedditLogoFill, texte: Reddit }

# User journey (comme Flash Invaders) : titre, catégories des cases, boutons du mobile
user_journey_titre: User journey
user_journey_sous_titre: "Basé sur la cible principale : Sara"
user_journey_etape_label: Étape
user_journey_contexte_label: Contexte
user_journey_motivations_label: Motivations
user_journey_pensees_label: Pensées
user_journey_insight_label: Insight
user_journey_painpoint_label: Painpoint
user_journey_precedente: Étape précédente
user_journey_suivante: Étape suivante
user_journey_voir_etape: Voir l'étape
# Une étape par bloc ; case vide : "" (la catégorie seule s'affiche).
# emotion : nom d'une icône de public/icons ; emotion_hauteur : position de l'émotion, de 0 (haut) à 160 (bas).
user_journey_etapes:
  - titre: "Petit-déjeuner dans le salon"
    contexte: "Toutes ses plantes sont dans le salon."
    motivations: "Profiter des plantes et de leur côté apaisant."
    pensees: ""
    insight: "Les plantes peuvent être un facteur apaisant pour l’utilisateur."
    painpoint: ""
    emotion: "SmileyLaughFill"
    emotion_hauteur: "33"
  - titre: "Voir l’état de sa plante"
    contexte: "Elle a peu de temps, elle doit partir, mais elle voit qu’une plante va mal."
    motivations: ""
    pensees: "“Mince, on dirait qu’il y a un problème.”"
    insight: "Sans expérience, il est compliqué de savoir quoi faire dans ce cas présent."
    painpoint: ""
    emotion: "SmileySadFill"
    emotion_hauteur: "126"
  - titre: "Prendre une photo de sa plante"
    contexte: "Elle prend une photo dans le but de demander à ses collègues."
    motivations: "Pouvoir garder une trace."
    pensees: "“Peut-être que quelqu’un pourra m’aider.”"
    insight: ""
    painpoint: "Le parcours impose beaucoup d’interruptions entre les étapes, et de changements d’applications."
    emotion: "SmileyMehFill"
    emotion_hauteur: "101"
  - titre: "Discuter avec ses collègues"
    contexte: "Au travail, elle montre la photo à ses collègues, qui lui conseillent la recherche par image de Google."
    motivations: "Profiter des connaissances d’autrui. Avoir des conseils d’expérimentés."
    pensees: ""
    insight: "Son premier réflexe est de demander à des proches au lieu de regarder directement sur Internet."
    painpoint: ""
    emotion: "SmileyMehFill"
    emotion_hauteur: "110"
  - titre: "Effectuer une recherche par image"
    contexte: "Elle envoie la photo sur la recherche par image de Google, qui propose des % de chance pour chaque maladie possible."
    motivations: "Accéder à un grand nombre de données."
    pensees: "“Internet n’est pas pratique pour les cas précis.”"
    insight: ""
    painpoint: "Devoir passer par plein d’applications différentes pour un seul but."
    emotion: "SmileyBlankFill"
    emotion_hauteur: "122"
  - titre: "Analyser les solutions"
    contexte: "Parmi les propositions, elle en choisit une d’après les photos, mais cela reste subjectif."
    motivations: "Pouvoir se rendre compte de tout ce qui existe."
    pensees: "“Il n’y a pas de point noir sur la mienne…”"
    insight: ""
    painpoint: "Beaucoup d’informations qui ne sont pas forcément pertinentes."
    emotion: "SmileyNervousFill"
    emotion_hauteur: "92"
  - titre: "Essayer une solution"
    contexte: "En mélangeant des produits non spécialisés, tels que du bicarbonate, etc."
    motivations: ""
    pensees: "“En espérant que ça marche.”"
    insight: "En cas de certitude : achat de produits spécifiques."
    painpoint: "Trop d’incertitude."
    emotion: "SmileyFill"
    emotion_hauteur: "50"
  - titre: "Vérifier l’état de la plante"
    contexte: "La plante reprend sa forme initiale ou tend vers une amélioration."
    motivations: ""
    pensees: "“J’espère que je ne vais pas aggraver la situation.”"
    insight: ""
    painpoint: "Si la solution ne fonctionne pas, elle ne saura pas pourquoi."
    emotion: "SmileyLaughFill"
    emotion_hauteur: "33"
  - titre: "Reprendre sa routine d’arrosage"
    contexte: "Par manque de connaissances, elle pense à arroser quand elle voit que la plante commence à tomber."
    motivations: ""
    pensees: "“Je ne sais jamais quand arroser.”"
    insight: "Elle est susceptible de mieux s’occuper de sa plante avec des rappels journaliers."
    painpoint: ""
    emotion: "SmileyMehFill"
    emotion_hauteur: "72"

# Problématique (texte provisoire)
problematique_titre: Problématique
problematique_label: "Déroulé :"
problematique_texte: Expliquer comment est venue la problématique.
# Image : nom d'un fichier de public/projects/graine/ (vide : pas d'image)
problematique_image: problematique.webp
problematique_image_description: Problématique

# ---------- Développer ----------

# Benchmark des jeux : une application par bloc, ses écrans dans le carrousel
jeux_titre: Benchmark
jeux_sous_titre: Jeux et applications gamifiées
jeux_texte: "La gamification reprend les codes du jeu : nous avons donc analysé des jeux mobiles et une application gamifiée, pour leur gestion de l'espace et leurs leviers de motivation."
jeux_applications:
  - nom: Pokémon GO
    texte: "Un inventaire qui affiche beaucoup d'informations dans peu d'espace, des quêtes claires et des récompenses rares, donc engageantes."
    ecrans: benchmark-pokemongo-1.webp, benchmark-pokemongo-2.webp, benchmark-pokemongo-3.webp, benchmark-pokemongo-4.webp, benchmark-pokemongo-5.webp, benchmark-pokemongo-6.webp
  - nom: Clash Royale
    texte: "La gestion d'un inventaire dense, un profil qui met en avant les trophées, et des animations qui motivent discrètement."
    ecrans: benchmark-clashroyale-1.webp, benchmark-clashroyale-2.webp, benchmark-clashroyale-3.webp, benchmark-clashroyale-4.webp, benchmark-clashroyale-5.webp, benchmark-clashroyale-6.webp
  - nom: Duolingo
    texte: "Des barres de progression, une mascotte qui personnifie l'application, et des badges mensuels uniques qui donnent envie de tous les collectionner."
    ecrans: benchmark-duolingo-1.webp, benchmark-duolingo-2.webp, benchmark-duolingo-3.webp, benchmark-duolingo-4.webp, benchmark-duolingo-5.webp, benchmark-duolingo-6.webp

# Atelier d'idéation
atelier_titre: Atelier d'idéation
atelier_organisation_label: "Organisation :"
atelier_organisation: "Dix participants, répartis en deux groupes de cinq. L'atelier a permis de faire la transition entre la recherche et le maquettage."
atelier_deroule_label: "Déroulé :"
atelier_deroule:
  - "Ice-breaker : chaque groupe dessine une plante, puis dessine le fruit de la plante de l'autre groupe."
  - "Visualisation des plantes : chacun dessine l'écran qui affiche toutes les plantes, puis le groupe garde les deux meilleures propositions."
  - "Ma plante et son entretien : à partir de ces deux propositions, les groupes dessinent la suite sur des écrans plus longs, puis présentent leurs choix."
atelier_ecrans: atelier-1.webp, atelier-2.webp, atelier-3.webp
atelier_image_description: Écrans dessinés pendant l'atelier d'idéation
atelier_precedente: Photo précédente
atelier_suivante: Photo suivante

# Arborescence
arborescence_titre: Arborescence
arborescence_methode_label: "Méthode :"
arborescence_methode:
  - Les pages principales sont réparties en deux groupes.
  - Les pop-ups ne sont pas considérées comme des pages, car elles se superposent au contenu.
arborescence_groupes:
  - "Depuis l'en-tête : Profil, Boutique, Social."
  - "Depuis la barre de navigation : Accueil, Herbier, Photo, Missions, Sorties."
# Schéma : deux groupes de boutons ; au clic, la tuile de la page s'ouvre (croix : retour au schéma)
arborescence_entete_label: "Entête :"
arborescence_navigation_label: "Barre de navigation :"
arborescence_fonctionnalites_label: "Fonctionnalités :"
arborescence_liens_label: "Lien vers les pages :"
arborescence_fermer: Revenir au schéma
# Une page par bloc : groupe (entete ou navigation), nom du bouton, titre de la tuile,
# fonctionnalités et liens (séparés par « | »).
arborescence_pages:
  - groupe: entete
    nom: Profil
    titre: "Profil :"
    fonctionnalites: Changer sa photo de profil | Changer son nom/pseudo | Mettre en avant ses badges | Mettre en avant un titre
    liens: → Paramètres | → Modification du profil | •• Liste de tous les badges/titres (pop-up)
  - groupe: entete
    nom: Boutique
    titre: "Boutique :"
    fonctionnalites: Faire des achats physiques (en points et/ou en monnaie réelle) | Faire des achats numériques | S’abonner
    liens: → Paiement | → Informations de facturation / livraison | •• Abonnement (pop-up) | •• Validation d’achat (pop-up)
  - groupe: entete
    nom: Social
    titre: "Social :"
    fonctionnalites: Visualiser les classements | Visualiser ses groupes | Créer un groupe | Mettre en avant un titre | Gérer ses amis | Ajouter rapidement un ami | Accéder aux forums
    liens: → Tous les classements | → Tous les groupes | → Tous les amis | → Forums | •• Ajout rapide d’ami (pop-up)
  - groupe: navigation
    nom: Accueil
    titre: "Accueil :"
    fonctionnalites: Avoir des informations sur la plante du jour | Rappel des tâches d’entretien | Accéder au jeu du jour | Voir les missions enregistrées | Visualiser le prochain évènement
    liens: → Encyclopédie | → Ma plante | → Jeu du jour | •• Tâche d’entretien (pop-up) | •• Évènement
  - groupe: navigation
    nom: Herbier
    titre: "Herbier :"
    fonctionnalites: Voir toutes “mes plantes enregistrées” | Rappel des tâches d’entretien | Accéder à l’encyclopédie | Trier les plantes par catégories | Action rapide ma plante | Ajouter une plante
    liens: → Encyclopédie | → Ma plante | → Ajouter une plante | → Boutique | •• Action rapide (pop-up)
  - groupe: navigation
    nom: Photo
    titre: "Photo :"
    fonctionnalites: Zoomer / dézoomer | Activer / désactiver le flash | Retourner l’écran | Prendre la photo | Accéder à la pellicule | Historique des scans | Accéder à l’aide photo
    liens: → Photo (prise ou importée) | → Historique des photos | •• Aide photo (pop-up)
  - groupe: navigation
    nom: Missions
    titre: "Missions :"
    fonctionnalites: Accéder au jeu du jour | Visualiser les missions en cours | Visualiser la liste de toutes les missions | Visualiser tous les jeux disponibles | Action rapide ma plante | Ajouter une plante
    liens: → Liste des missions | → Liste des jeux
  - groupe: navigation
    nom: Sorties (carte)
    titre: "Sorties (carte) :"
    fonctionnalites: Visualiser les points d’intérêt (parcs, forêts etc.) | Rechercher une plante par localisation | Recentrer la carte sur soi-même | Activer / désactiver la localisation | Suivre une navigation | Chercher une plante (abonnement)
    liens: → Bottom-sheet (évènements) | •• Chercher une plante (pop-up) | •• Informations point d’intérêt (pop-up) | •• Informations évènements (pop-up)

# Scénarios d'usage
scenario_titre: Scénarios d'usage
scenario_sous_titre: "“La sortie du week-end” avec Jules, Victor et Jade"
scenario_mission: "Mission : trouver une fleur de lotus"
# Étapes du scénario ; une ligne qui commence par « - » est une sous-liste de l'étape d'avant.
scenario_etapes:
  - Jules et Victor ont tous les deux l’application sur leur téléphone, ils utilisent l’application avec leur fille Jade.
  - Jules reçoit une notification pour lui rappeler que les missions liées à un événement se passant ce week-end sont disponibles.
  - Il clique sur la notification et est redirigé vers la page de l’événement, montrant un parc botanique qui ouvre le jardin aquatique, tout près de chez eux.
  - L’événement indique 1h pour compléter le jardin où se trouvent les missions, et 1h de plus pour faire le tour du deuxième jardin.
  - "Les missions associées à l’événement sont :"
  - "- “Photographier : 0/1 Lotus en fleur”"
  - "- “Photographier : 0/5 Familles différentes de plantes aquatiques”"
  - Ils décident d’y aller, un sticker exclusif est en jeu.
  - Sur place, ils passent par le jardin botanique, ils prennent des photos pour faire progresser les missions autres que l’événement.
  - Une fois entrés dans la partie aquatique, c’est Jade qui est missionnée pour aller trouver le lotus en fleur.
  - Après avoir pris la dernière photo pour finir les missions, la page de l’événement s’ouvre.
  - La mission se débloque avec une animation spécifique aux événements montrant le sticker de lotus éclore d’un nénuphar, permettant de l’afficher sur le profil.
# Visuels (public/projects/graine/), séparés par des virgules ; vide : pas de visuel
scenario_visuels: scenario-1.webp
scenario_visuel_description: Visuel du scénario d'usage

# Wireframes : un niveau par bloc, ses écrans dans le carrousel
wireframes_titre: Wireframes
wireframes_texte: "La gamification reprend les codes du jeu : nous avons donc analysé des jeux mobiles et une application gamifiée, pour leur gestion de l'espace et leurs leviers de motivation."
wireframes_niveaux:
  - nom: Papier
    texte: "Rendre le projet tangible rapidement, itérer en quelques secondes et faire tester sans prototype."
    ecrans: wireframes-papier-1.webp, wireframes-papier-2.webp, wireframes-papier-3.webp, wireframes-papier-4.webp, wireframes-papier-5.webp, wireframes-papier-6.webp
  - nom: Manifeste
    texte: "Un premier écran assez abouti pour fixer le style et la hiérarchie de l'information."
    ecrans: wireframes-manifeste-1.webp, wireframes-manifeste-2.webp
  - nom: Mid-fi / hi-fi
    texte: "Le plus d'écrans possible en moyenne fidélité, puis des écrans finis en niveaux de gris. Il ne reste plus qu'à appliquer la direction artistique."
    ecrans: wireframes-fidelite-1.webp, wireframes-fidelite-2.webp, wireframes-fidelite-3.webp, wireframes-fidelite-4.webp
wireframes_ecran_description: Wireframe
wireframes_ecran_precedent: Écran précédent
wireframes_ecran_suivant: Écran suivant

# Concept art
concept_titre: Concept art
concept_sous_titre: Augmenté par IA
concept_texte: "Nos premiers essais sur Nano Banana n'étaient pas concluants. Nous avons alors travaillé avec une artiste IA ([CreativMaryam](https://www.linkedin.com/in/mariammouzoul/)) sur un concept art."
concept_apport_label: "Tapisserie de stickers"
concept_apport: "La tapisserie verticale sur le côté droit nous a inspirés pour créer la nôtre, mais avec des stickers. Ce que nous avons fait dans le premier test : la photo d'une capucine transformée en sticker, à la fois concret comme le jardinage et amusant à collectionner."
# Visuels (public/projects/graine/), séparés par des virgules ; vide : pas de visuel
concept_visuels: concept-art-2.webp, concept-art-1.webp
concept_visuel_description: Concept art
concept_precedent: Visuel précédent
concept_suivant: Visuel suivant
# ---------- Livrer ----------

# Direction artistique
da_titre: Direction artistique
da_sous_titre: Des stickers et des fleurs
da_ton_label: "Sérieux mais amical :"
da_ton: "Une base sobre, qui rappelle le côté scientifique des plantes, adoucie par l'UX writing (tutoiement, jeux de mots), les micro-interactions et des titres en bas de casse."
da_stickers_label: "Les stickers :"
da_stickers: "chaque plante est photographiée telle qu'elle est dans la nature, puis déclinée en deux stickers :"
da_stickers_liste:
  - "un sticker uni (la fleur ou une feuille, avec un liseré blanc) pour les badges et les rappels ;"
  - un sticker pattern, créé avec Figma Pattern, pour les en-têtes de fiches et les articles.
da_couleurs_label: "Des couleurs tirées des plantes :"
da_couleurs: "Une couleur (par mode, clair et sombre) sélectionnée depuis la photo de chaque plante, vérifiée au niveau minimum de AA (d’après WCAG), puis déclinée en palette."
da_couleurs_note: "Elle s'appliquera automatiquement selon la plante affichée à l’écran (grâce notamment à dynamic colors de Material 3)."
da_signaux_label: "Couleurs de signaux :"
da_signaux: "Les plantes étant souvent vertes et les fleurs souvent rouges, ces deux couleurs ne peuvent pas signaler le succès et l'échec."
da_signaux_iteration: "Nous avons donc itéré jusqu’à trouver une solution adaptée :"
da_signaux_liste:
  - "succès : la couleur principale sur fond blanc ;"
  - "échec : le blanc sur fond noir, et les actions à risque en bouton outline noir."
da_signaux_note: Nous avons choisi le quatrième design.
da_typographies_label: "Typographies :"
da_typographies: Alan Sans pour les titres et les boutons, Albert Sans pour le texte courant.
da_stickers_image_description: "Photo d'une fleur d'hibiscus, puis son sticker uni et son sticker pattern"
da_palette_image_description: "Sticker pattern de capucine et palette tirée de sa photo, en mode clair et sombre"
da_coolors_image_description: Palette de la capucine testée sur une interface dans Coolors
da_signaux_image_description: "Quatre designs de messages de succès et d'échec"
da_typographies_image_description: "Typographies Alan Sans (semibold, bold et black) et Albert Sans (light, regular, semibold et italique)"

# Logo
logo_titre: Logo
logo_nom_label: "Trouver un nom :"
logo_nom: « Zenith », « Sol », « Root », « Pétales »… puis « graine ».
logo_logotype_label: "Logotype :"
logo_logotype: "La typographie Berry (Andrei Robu et Cristi Bordeianu), choisie pour son côté arrondi et organique. Le point du « i » devient une petite graine avec trois pousses, qui sert aussi de logo secondaire."
logo_adaptation_label: "Adaptation :"
logo_adaptation: Le logo prend un liseré blanc pour devenir un sticker, comme le reste de la direction artistique.
logo_noms_image_description: "Quatre essais du logotype graine, le point du « i » remplacé par une graine"
logo_sticker_image_description: "Logo graine en sticker, avec un liseré blanc"

# Design system et UI kit
ds_titre: Design system et UI kit
ds_variables_label: "Tout en variables :"
ds_variables: "Des primitives (couleurs par fleur, mode et niveau de lumière, par exemple capucine/light/400), puis des tokens par usage, par état et par fonction. Aucune valeur n'est fixée en dur."
ds_composants_label: "Tout en composants :"
ds_composants: "Chaque composant part d'un .[BASE] qui contient les éléments et les tailles, puis d'un [USE] qui gère les couleurs et les états. Modifier la base met à jour toutes les variantes."
ds_composants_image_description: "Base du composant bouton : tailles, éléments et espacements"
ds_boutons_image_description: Variantes et états du bouton

# Documentation design
documentation_titre: Documentation design
documentation_label: "PDF augmenté avec Heyzine :"
documentation_texte: Le dossier de recherche complet de graine, à feuilleter directement.
documentation_bouton: Voir le e-book
documentation_lien: https://heyzine.com/flip-book/c3e6f0745c.html
documentation_embed_description: Dossier de recherche du projet graine, en livre numérique (Heyzine)

---
