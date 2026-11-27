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
  { type: "sortie", date: "2027-01-31", titre: "Run Mimosa", lieu: "Tanneron" },
  { type: "sortie", date: "2027-02-21", titre: "Run des équilibristes" },
  { type: "sortie", date: "2027-06-06", titre: "Run for the Planet" },
  { type: "stage", date: "2027-06-16", fin: "2027-06-18", titre: "Stage trail & montagne",
    intervenantes: "une coach et une guide de montagne", statut: "preparation" },
];
