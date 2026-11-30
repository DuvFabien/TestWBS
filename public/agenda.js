/*
 * Agenda WBS — seul fichier à modifier pour annoncer un rendez-vous.
 * Les événements passés disparaissent automatiquement du site.
 *
 * {
 *   type: "sortie",            // sortie | stage | rencontre | conference | projection | intervention | journee
 *   date: "2027-03-14",        // AAAA-MM-JJ (début)
 *   fin: "2027-03-16",         // optionnel, pour un stage sur plusieurs jours
 *   horaires: "8h30 – 13h",    // optionnel
 *   titre: "Boucle du Baou",
 *   lieu: "Saint-Jeannet",     // optionnel
 *   public: "Débutantes",      // optionnel
 *   niveau: "Découverte",      // optionnel
 *   distance: 12, dplus: 650,  // optionnel (km, m)
 *   tarif: "Gratuit",          // optionnel
 *   theme: "Octobre rose",     // optionnel : journée ou cause associée
 *   objectif: "Endurance",     // optionnel : ce qu'on travaille
 *   terrain: "Terrain roulant",// optionnel
 *   intervenantes: "…",        // optionnel
 *   statut: "confirme",        // confirme | preparation | complet | annule | report
 *   places: 6,                 // optionnel : places restantes si connues
 *   inscription: "https://…",  // lien d'inscription (HelloAsso, formulaire…)
 *   prive: false,              // true = réservé (ex. classe) : pas d'inscription publique
 *   compteRendu: "/journal/…"  // optionnel : lien vers le récit après l'événement
 * }
 */
window.WBS_AGENDA = [
  { type: "rencontre", date: "2027-01-10", horaires: "17h", titre: "Apéro WBS", lieu: "Nice" },
  { type: "sortie", date: "2027-01-31", titre: "Run des mimosas", lieu: "Tanneron", distance: 12, dplus: 300, niveau: "Initiation",
    objectif: "Découvrir le trail, gérer son allure et ses efforts", terrain: "Terrain roulant" },
  { type: "sortie", date: "2027-02-21", titre: "Run des équilibristes", lieu: "Parc de la Justice, Valmasque ou Brague (à confirmer)", statut: "preparation",
    objectif: "Coordination et appuis", terrain: "Terrain boisé, slalom entre les arbres, petits bonds" },
  { type: "sortie", date: "2027-03-07", titre: "Run des audacieuses", lieu: "Roc de l’Orméa ou Esterel (à confirmer)",
    theme: "Journée internationale des droits des femmes", objectif: "Descente : gagner en confiance" },
  { type: "sortie", date: "2027-04-18", titre: "Run des grimpeuses", lieu: "Gréolières ou Tourette (à confirmer)",
    objectif: "Montées et marche active", terrain: "Montagne" },
  { type: "sortie", date: "2027-05-23", titre: "Girls just wanna run", lieu: "Chalet d’Albarea (à confirmer)",
    objectif: "Endurance — 18 km ou plus" },
  { type: "sortie", date: "2027-06-06", titre: "Run for the Planet", theme: "Journée mondiale de l’environnement",
    objectif: "Collecte des déchets, préservation de l’environnement", terrain: "Un site à nettoyer (à définir)" },
  { type: "stage", date: "2027-06-16", fin: "2027-06-18", titre: "Stage trail & montagne",
    intervenantes: "une coach et une guide de montagne", statut: "preparation" },
  { type: "sortie", date: "2027-09-12", titre: "Run rythmé de la rentrée", objectif: "Séance de côtes pour gagner en vitesse" },
  { type: "sortie", date: "2027-10-24", titre: "Run des Pink Ladies", theme: "Octobre rose", objectif: "Endurance" },
  { type: "sortie", date: "2027-11-21", titre: "Run des guerrières", statut: "preparation",
    theme: "Journée pour l’élimination des violences à l’égard des femmes", objectif: "Aborder le terrain technique", terrain: "Montagne" },
  { type: "sortie", date: "2027-12-19", titre: "Run de Noël", terrain: "Terrain enneigé si possible" },
];
