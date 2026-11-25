// Contenu du site Women Beyond Summits.
// Source : « WBS_Textes_Site_Web_Final » et « WBS_Arborescence_Detaillee_V2 ».
// Après modification : `node site/build.mjs` régénère le dossier public/.

export const INSTAGRAM = "https://www.instagram.com/womenbeyondsummits/";

// ---------------------------------------------------------------- Navigation
export const NAV = [
  {
    label: "L’association", key: "association", href: "/association/",
    children: [
      { label: "Présentation", href: "/association/" },
      { label: "Notre histoire & équipe", href: "/association/histoire-equipe/" },
      { label: "Mission, vision & valeurs", href: "/association/mission-vision-valeurs/" },
      { label: "Nos engagements", href: "/association/engagements/" },
      { label: "Cap 2026–2028", href: "/association/cap-2026-2028/" },
    ],
  },
  {
    label: "Nos actions", key: "actions", href: "/actions/",
    children: [
      { label: "Vue d’ensemble", href: "/actions/" },
      { label: "Sorties mensuelles", href: "/actions/sorties-mensuelles/" },
      { label: "Stages & accompagnement", href: "/actions/stages/" },
      { label: "Aventures & traversées", href: "/actions/aventures/" },
      { label: "Mercantour 2026", href: "/actions/mercantour-2026/", sub: true },
      { label: "Éducation & transmission", href: "/actions/education/" },
      { label: "Actions solidaires", href: "/actions/actions-solidaires/" },
    ],
  },
  { label: "Agenda", key: "agenda", href: "/agenda/" },
  {
    label: "Le journal WBS", key: "journal", href: "/journal/",
    children: [
      { label: "Carnets d’aventure", href: "/journal/#carnets" },
      { label: "Portraits de femmes", href: "/journal/#portraits" },
      { label: "Le documentaire", href: "/journal/documentaire/" },
      { label: "Talks & actualités", href: "/journal/actualites/" },
    ],
  },
  {
    label: "Nous soutenir", key: "soutenir", href: "/soutenir/",
    children: [
      { label: "Pourquoi nous soutenir", href: "/soutenir/" },
      { label: "Devenir bénévole", href: "/soutenir/benevole/" },
      { label: "Devenir partenaire", href: "/soutenir/partenaire/" },
      { label: "Faire un don", href: "/soutenir/don/" },
      { label: "Nos partenaires", href: "/soutenir/partenaires/" },
      { label: "La collection WBS", href: "/soutenir/collection/" },
    ],
  },
];

export const FOOTER_LINKS = [
  { label: "Contact", href: "/contact/" },
  { label: "Presse", href: "/journal/actualites/#presse" },
  { label: "Documents associatifs", href: "/documents/" },
  { label: "Mentions légales", href: "/mentions-legales/" },
  { label: "Confidentialité", href: "/confidentialite/" },
];

// Liens fréquents
const L = {
  agenda: "/agenda/",
  rejoindre: "/rejoindre/",
  contact: "/contact/",
  actions: "/actions/",
  equipe: "/association/histoire-equipe/",
  engagements: "/association/engagements/",
  benevole: "/soutenir/benevole/",
  partenaire: "/soutenir/partenaire/",
  don: "/soutenir/don/",
  soutenir: "/soutenir/",
  aventures: "/actions/aventures/",
  mercantour: "/actions/mercantour-2026/",
  education: "/actions/education/",
  doc: "/journal/documentaire/",
  actus: "/journal/actualites/",
};
const c = (sujet) => `/contact/?sujet=${sujet}`;

// ---------------------------------------------------------------- Pages
// Sections disponibles :
//  rows     : { title?, lead?, items:[{h,p,id?}] }          lignes titre / texte
//  cards    : { title?, lead?, dark?, items:[{h,p,href?}] } cartes façon dossard
//  prose    : { title?, paras:[...] }
//  list     : { title?, items:[{h?,p}] }
//  timeline : { items:[{year,h,p,status}] }
//  team     : { items:[{name,role}] }
//  agenda   : { title?, types?, limit?, empty }
//  stats    : { items:[{v,l}] }
//  raw      : { html }
// status (hero) : statut affiché du projet — envisagé / en préparation / confirmé / réalisé

export const PAGES = [
  // ================================================================ ACCUEIL
  {
    path: "/", nav: null, home: true,
    metaTitle: "Women Beyond Summits — Montagne, endurance et aventure au féminin",
    description: "Association loi 1901 des Alpes-Maritimes qui promeut la pratique féminine des sports d’endurance et de la montagne. Zéro pression, mais on vise les sommets.",
    sections: [
      { kind: "rows", items: [
        { h: "Ta place est là", p: "Tu regardes les sommets avec l’envie d’y aller, sans toujours savoir par où commencer ? Ou tu cours déjà avec un nouveau projet en tête ? Chez Women Beyond Summits, nous voulons faire de cette envie un point de départ et créer les occasions d’avancer ensemble." },
        { h: "L’aventure se construit ensemble", p: "Découvrir les sentiers, apprendre, partager l’effort et se surprendre un peu. Puis transmettre cette confiance à d’autres, notamment aux plus jeunes. C’est ainsi que nous souhaitons faire grandir WBS, en prenant soin des montagnes qui nous accueillent." },
      ] },
      { kind: "cards", kicker: "L’esprit du groupe", title: "On part ensemble",
        lead: "Le plaisir d’avancer commence par la façon de faire groupe.",
        items: [
          { h: "On veille les unes sur les autres", p: "Sur nos sorties collectives, nous privilégions l’entraide et les regroupements. Chaque parcours annonce ses exigences pour que tu puisses choisir une sortie adaptée à ton expérience." },
          { h: "Zéro pression", p: "Tu peux avoir de l’ambition sans te comparer aux autres. Marcher dans une montée, poser une question, apprendre ou ajuster son objectif font partie de l’aventure." },
          { h: "On vise les sommets", p: "Un premier sentier, un premier sommet, une traversée : chacune peut imaginer son prochain pas. Nous voulons créer les occasions et les liens qui donnent envie de se lancer." },
        ],
        buttons: [{ label: "Trouver ma prochaine sortie", href: L.agenda }],
      },
      { kind: "agenda", sand: true, kicker: "Agenda", title: "Les prochains rendez-vous", limit: 3,
        empty: "Notre programme se prépare. En attendant sa publication, retrouve les nouvelles du collectif sur Instagram ou écris-nous pour nous faire part de tes envies.",
        buttons: [{ label: "Voir l’Agenda", href: L.agenda }] },
      { kind: "feature", dark: true, kicker: "Aventure fondatrice", title: "Mercantour 2026",
        lead: "Une traversée. Le début d’une histoire.",
        p: "Du 16 au 19 septembre 2026, Gabriela a parcouru la Grande Traversée du Mercantour, d’Entraunes à Menton, avec une équipe d’assistance et de pacers. Cette aventure a établi la première référence féminine supported, validée le 21 septembre 2026.",
        stats: [{ v: "16–19", l: "sept. 2026" }, { v: "Entraunes", l: "→ Menton" }, { v: "1ʳᵉ", l: "référence féminine supported" }],
        buttons: [{ label: "Découvrir Mercantour 2026", href: L.mercantour }, { label: "Le documentaire", href: L.doc, ghost: true }] },
      { kind: "cards", kicker: "Nos engagements", title: "Des aventures ancrées dans les Alpes",
        items: [
          { h: "Sport féminin & communauté", p: "Créer des occasions de pratiquer, de progresser et de préparer des aventures.", href: "/actions/sorties-mensuelles/" },
          { h: "Territoires alpins", p: "Mettre en lumière les vallées, villages, refuges et patrimoines naturels traversés.", href: "/actions/cooperation-alpine/" },
          { h: "Coopération France–Italie", p: "Tisser des liens entre les deux versants des Alpes.", href: "/actions/cooperation-alpine/" },
          { h: "Environnement", p: "Sensibiliser à la fragilité des espaces naturels et encourager une pratique responsable.", href: "/actions/proteger-la-montagne/" },
          { h: "Documentaire & éducation", p: "Raconter les aventures humaines et aller à la rencontre des jeunes.", href: L.education },
          { h: "Solidarité", p: "Utiliser le sport comme un moyen de mobilisation et d’entraide.", href: "/actions/actions-solidaires/" },
        ],
        buttons: [{ label: "Explorer nos engagements", href: L.engagements, ghost: true }] },
    ],
    cta: { title: "Et si on en parlait ?", text: "Une envie encore floue ou un projet déjà dessiné : nous serons heureuses de te lire.",
      buttons: [{ label: "Rejoindre WBS", href: L.rejoindre }, { label: "Nous soutenir", href: L.soutenir, ghost: true }] },
  },

  // ================================================================ L'ASSOCIATION
  {
    path: "/association/", nav: "association",
    crumb: ["L’association", "Présentation"],
    title: "La montagne, c’est aussi pour toi",
    lead: "Une envie de liberté. Des femmes qui se rencontrent. Des aventures à faire grandir.",
    sections: [
      { kind: "rows", items: [
        { h: "Qui sommes-nous ?", p: "Women Beyond Summits est une association loi 1901 créée en juin 2026 dans les Alpes-Maritimes. Nous promouvons la pratique féminine des sports d’endurance et des activités de montagne à travers des projets sportifs, éducatifs, culturels, environnementaux et solidaires ancrés dans les territoires alpins." },
        { h: "Ce qui nous anime", p: "Nous voulons que davantage de femmes se sentent légitimes à prendre leur place en montagne. Découvrir un territoire, préparer un défi, apprendre et partager une expérience sont autant de façons de commencer." },
        { h: "Notre ancrage", p: "Le Mercantour et les Alpes du Sud sont notre point de départ. Les vallées, les refuges et les rencontres entre la France et l’Italie nourrissent les projets que nous souhaitons développer." },
      ] },
      { kind: "cards", title: "Aller plus loin", items: [
        { h: "Notre histoire & équipe", p: "Une aventure en appelle d’autres.", href: L.equipe },
        { h: "Mission, vision & valeurs", p: "Oser sa propre aventure.", href: "/association/mission-vision-valeurs/" },
        { h: "Nos engagements", p: "Des aventures ancrées dans les Alpes.", href: L.engagements },
        { h: "Cap 2026–2028", p: "Le Mercantour était un début.", href: "/association/cap-2026-2028/" },
      ] },
    ],
    cta: { buttons: [{ label: "Rencontrer l’équipe", href: L.equipe }, { label: "Explorer nos engagements", href: L.engagements, ghost: true }] },
  },
  {
    path: "/association/histoire-equipe/", nav: "association",
    crumb: ["L’association", "Notre histoire & équipe"],
    title: "Une aventure en appelle d’autres",
    lead: "Ce qui nous a réunies sur les sentiers nous donne envie d’ouvrir la voie à d’autres.",
    sections: [
      { kind: "rows", items: [
        { h: "Notre histoire", p: "Au départ, il y a une envie de traverser le Mercantour. Puis des personnes qui répondent présentes, des mains tendues et une équipe qui se forme. Cette énergie collective a donné à WBS son premier élan et l’envie de poursuivre l’histoire avec d’autres femmes." },
        { h: "Le bureau", p: "Gabriela Aramayo, présidente, porte le développement de l’association. Fanny, trésorière, et Mathilde, secrétaire, contribuent à faire vivre le projet et à organiser sa suite." },
      ] },
      { kind: "team", items: [
        { name: "Gabriela Aramayo", role: "Présidente" },
        { name: "Fanny", role: "Trésorière" },
        { name: "Mathilde", role: "Secrétaire" },
      ] },
      { kind: "rows", items: [
        { h: "Toutes celles et ceux qui font WBS", p: "Bénévoles, pacers, partenaires et proches : leurs contributions donnent vie aux aventures. Nous souhaitons faire grandir cette communauté et ouvrir de nouvelles possibilités à d’autres femmes." },
      ] },
    ],
    cta: { buttons: [{ label: "Proposer mon aide", href: L.benevole }, { label: "Nous contacter", href: L.contact, ghost: true }] },
  },
  {
    path: "/association/mission-vision-valeurs/", nav: "association",
    crumb: ["L’association", "Mission, vision & valeurs"],
    title: "Oser sa propre aventure",
    lead: "Un premier pas peut changer le regard que l’on porte sur soi.",
    sections: [
      { kind: "rows", items: [
        { h: "Notre mission", p: "Promouvoir l’endurance, la montagne et l’aventure au féminin à travers des projets à impact sportif, territorial, environnemental et humain." },
        { h: "Notre vision", p: "Faire de la montagne un espace de liberté, d’émancipation, de dépassement de soi et de transmission, où davantage de femmes osent explorer leur potentiel et vivre leurs propres aventures." },
        { h: "Notre façon d’avancer", p: "Des rencontres et des expériences concrètes, ancrées dans les territoires alpins. Une progression attentive à chacune, au groupe et au milieu naturel." },
      ] },
      { kind: "cards", kicker: "Nos valeurs", title: "Ce qui nous guide, même loin du sommet",
        lead: "Nos valeurs prennent vie dans la façon d’avancer et de prendre soin les unes des autres.",
        items: [
          { h: "Choisir et oser", tags: ["Liberté", "Audace", "Aventure"], p: "La liberté, c’est laisser de la place aux envies et aux rythmes de chacune. L’audace, c’est tenter un premier pas, même quand tout n’est pas encore familier. L’aventure commence souvent là." },
          { h: "Partager et s’entraider", tags: ["Transmission", "Solidarité", "Résilience"], p: "La transmission fait circuler les expériences et les savoirs. La solidarité nous invite à soutenir les autres. La résilience aide à nous adapter lorsque le chemin change." },
          { h: "Rester proches de l’essentiel", tags: ["Simplicité", "Respect du vivant"], p: "La simplicité donne de la place aux rencontres et au plaisir d’être dehors. Le respect du vivant nous engage à mieux connaître la montagne et à limiter notre impact." },
        ] },
    ],
    cta: { buttons: [{ label: "Découvrir nos actions", href: L.actions }, { label: "Explorer nos engagements", href: L.engagements, ghost: true }] },
  },
  {
    path: "/association/engagements/", nav: "association",
    crumb: ["L’association", "Nos engagements"],
    title: "Des aventures ancrées dans les Alpes",
    lead: "Nos engagements pour les femmes et les territoires.",
    sections: [
      { kind: "rows", items: [
        { h: "Sport féminin & communauté", p: "Créer des occasions de pratiquer, de progresser et de préparer des aventures. Faire grandir une communauté où les femmes peuvent se rencontrer, s’encourager et transmettre leur expérience." },
        { h: "Territoires alpins", p: "Mettre en lumière les vallées, villages, refuges et patrimoines naturels traversés. Donner une place aux personnes qui vivent et travaillent en montagne." },
        { h: "Coopération France–Italie", p: "Tisser des liens entre les deux versants des Alpes à travers les refuges, les rencontres et de futurs projets sportifs ou culturels communs." },
      ], buttons: [{ label: "Découvrir les aventures", href: L.aventures, ghost: true }] },
      { kind: "rows", kicker: "Transmettre et prendre soin", title: "L’aventure continue dans ce qu’elle permet de partager.", items: [
        { h: "Environnement", p: "Sensibiliser à la fragilité des espaces naturels et encourager une pratique responsable. Apprendre à observer, comprendre et respecter le vivant fait partie de notre projet." },
        { h: "Documentaire & éducation", p: "Raconter les aventures humaines et les territoires par le film, les carnets et les portraits. Aller à la rencontre des jeunes pour leur ouvrir de nouvelles perspectives." },
        { h: "Solidarité", p: "Utiliser le sport comme un moyen de mobilisation et d’entraide. Construire des actions avec des partenaires et rendre visibles les causes auxquelles elles contribuent." },
      ] },
    ],
    cta: { buttons: [{ label: "Découvrir Éducation & transmission", href: L.education }, { label: "Soutenir WBS", href: L.soutenir, ghost: true }] },
  },
  {
    path: "/association/cap-2026-2028/", nav: "association",
    crumb: ["L’association", "Cap 2026–2028"],
    title: "Le Mercantour était un début",
    lead: "Notre ambition : que cette première aventure en fasse naître beaucoup d’autres.",
    sections: [
      { kind: "timeline", items: [
        { year: "2026", h: "Poser les fondations", status: "Réalisé", p: "Création de WBS, aventure fondatrice du Mercantour et lancement du projet documentaire. Une première expérience collective pour préparer la suite." },
        { year: "2027", h: "Multiplier les occasions de participer", status: "En préparation", p: "Nous préparons des sorties collectives, un accompagnement annuel et 4 à 6 stages de trail et de montagne. Le programme prévoit aussi des rencontres, des interventions éducatives et des actions environnementales et solidaires." },
        { year: "2028", h: "Faire grandir les projets", status: "Envisagé", p: "Notre ambition est de développer des aventures collectives, un mentorat féminin, un réseau d’ambassadrices et des coopérations durables entre les acteurs des Alpes." },
      ] },
    ],
    cta: { buttons: [{ label: "Suivre les prochains rendez-vous", href: L.agenda }] },
  },

  // ================================================================ NOS ACTIONS
  {
    path: "/actions/", nav: "actions",
    crumb: ["Nos actions", "Vue d’ensemble"],
    title: "Et toi, quelle sera ta prochaine aventure ?",
    lead: "Un premier sentier, une rencontre ou un projet qui te fait vibrer.",
    sections: [
      { kind: "rows", items: [
        { h: "Pratiquer et progresser", p: "Les sorties mensuelles et les stages ont vocation à créer des occasions régulières de découvrir la montagne et de développer ses repères." },
        { h: "Oser une aventure", p: "Traversées et projets féminins donnent une forme concrète aux envies de montagne. Mercantour 2026 en est le premier chapitre." },
        { h: "Transmettre et s’engager", p: "Interventions éducatives, conférences, actions environnementales et solidarité : nous souhaitons faire circuler les expériences et agir avec les territoires." },
      ] },
      { kind: "cards", title: "Toutes nos actions", items: [
        { h: "Sorties mensuelles", p: "Un premier pas. Et déjà une rencontre.", href: "/actions/sorties-mensuelles/" },
        { h: "Stages & accompagnement", p: "Donne de l’espace à tes ambitions.", href: "/actions/stages/" },
        { h: "Aventures & traversées", p: "Et si ton idée devenait une aventure ?", href: L.aventures },
        { h: "Mercantour 2026", p: "Une traversée. Le début d’une histoire.", href: L.mercantour },
        { h: "Éducation & transmission", p: "Pour qu’elles osent, elles aussi.", href: L.education },
        { h: "Protéger la montagne", p: "Ce qui nous émerveille mérite notre attention.", href: "/actions/proteger-la-montagne/" },
        { h: "Conférences & rencontres", p: "Partager une aventure, ouvrir des possibles.", href: "/actions/conferences/" },
        { h: "Coopération alpine", p: "Les Alpes nous relient.", href: "/actions/cooperation-alpine/" },
        { h: "Sport féminin & santé", p: "Trouver sa place, écouter son corps.", href: "/actions/sport-feminin-sante/" },
        { h: "Actions solidaires", p: "Faire de nos pas un élan pour les autres.", href: "/actions/actions-solidaires/" },
      ] },
    ],
    cta: { buttons: [{ label: "Voir l’Agenda", href: L.agenda }, { label: "Découvrir nos aventures", href: L.aventures, ghost: true }] },
  },
  {
    path: "/actions/sorties-mensuelles/", nav: "actions", status: "En préparation",
    crumb: ["Nos actions", "Sorties mensuelles"],
    title: "Un premier pas. Et déjà une rencontre.",
    lead: "Viens pour les sentiers. Découvre aussi la force du groupe.",
    sections: [
      { kind: "rows", items: [
        { h: "L’esprit des sorties", p: "Nous préparons des sorties mensuelles pour pratiquer ensemble dans un esprit convivial. Certains formats permettront de découvrir le trail et la montagne, d’autres s’adresseront à des pratiquantes plus expérimentées." },
        { h: "Choisir la bonne sortie", p: "Chaque fiche précisera le parcours, la durée estimée, la distance, le dénivelé et les prérequis. Nous indiquerons également le matériel, le rendez-vous et les modalités de participation." },
        { h: "Ton premier pas", p: "Tu hésites sur le niveau ou tu viens pour la première fois ? Écris-nous pour en parler. Les prochaines dates confirmées seront publiées dans l’Agenda." },
      ] },
      { kind: "agenda", title: "Les prochaines sorties", types: ["sortie"], limit: 3,
        empty: "Les prochaines dates confirmées seront publiées ici et dans l’Agenda." },
    ],
    cta: { buttons: [{ label: "Voir les prochaines sorties", href: L.agenda }, { label: "Poser une question", href: c("activite"), ghost: true }] },
  },
  {
    path: "/actions/stages/", nav: "actions", status: "En préparation · dès 2027",
    crumb: ["Nos actions", "Stages & accompagnement"],
    title: "Donne de l’espace à tes ambitions",
    lead: "Du temps pour apprendre, prendre confiance et voir un peu plus loin.",
    sections: [
      { kind: "rows", items: [
        { h: "Les stages en préparation", p: "À partir de 2027, WBS prévoit 4 à 6 stages de trail et de montagne par an. Ces rendez-vous permettront d’associer pratique, découverte des territoires et échanges entre participantes." },
        { h: "Un accompagnement dans la durée", p: "Nous souhaitons également développer un accompagnement annuel avec des entraîneurs spécialisés, pour aider des femmes à avancer vers leurs objectifs." },
        { h: "Un programme clair avant de s’inscrire", p: "Objectifs, niveau requis, encadrement, programme, hébergement et tarif seront détaillés pour chaque stage confirmé. Les modalités de l’accompagnement annuel seront communiquées dès qu’elles seront définies." },
      ] },
      { kind: "agenda", title: "Les prochains stages", types: ["stage"], limit: 3,
        empty: "Les stages confirmés seront publiés ici dès l’ouverture des inscriptions." },
    ],
    cta: { buttons: [{ label: "Être informée du programme", href: c("activite") }, { label: "Consulter l’Agenda", href: L.agenda, ghost: true }] },
  },
  {
    path: "/actions/aventures/", nav: "actions",
    crumb: ["Nos actions", "Aventures & traversées"],
    title: "Et si ton idée devenait une aventure ?",
    lead: "Les grands projets commencent parfois par une envie que l’on ose partager.",
    sections: [
      { kind: "rows", items: [
        { h: "Le goût d’explorer", p: "WBS souhaite accompagner des projets féminins d’ultra-trail, de traversée et d’itinérance. Chaque aventure est aussi une occasion de rencontrer un territoire et les personnes qui le font vivre." },
        { h: "Le premier chapitre : le Mercantour", status: "Réalisé", p: "La Grande Traversée du Mercantour a posé les bases de notre engagement : une aventure sportive féminine, une équipe mobilisée et des liens entre les vallées françaises et italiennes." },
        { h: "Les prochains chapitres", status: "En préparation", p: "Nous préparons la suite avec l’envie de développer des aventures collectives. Tu portes une idée ou tu souhaites contribuer à un projet ? Parlons-en." },
      ] },
    ],
    cta: { buttons: [{ label: "Découvrir Mercantour 2026", href: L.mercantour }, { label: "Proposer une idée", href: c("autre"), ghost: true }] },
  },
  {
    path: "/actions/mercantour-2026/", nav: "actions", status: "Réalisé",
    crumb: ["Nos actions", "Aventures & traversées", "Mercantour 2026"],
    title: "Une traversée. Le début d’une histoire.",
    lead: "Du Mercantour à WBS, une même envie : oser et donner envie d’oser.",
    sections: [
      { kind: "stats", items: [{ v: "16–19", l: "septembre 2026" }, { v: "Entraunes → Menton", l: "Grande Traversée du Mercantour" }, { v: "21.09.2026", l: "1ʳᵉ référence féminine supported validée" }] },
      { kind: "rows", items: [
        { h: "D’Entraunes à Menton", p: "Du 16 au 19 septembre 2026, Gabriela a parcouru la Grande Traversée du Mercantour avec une équipe d’assistance et de pacers. Cette aventure a établi la première référence féminine supported, validée le 21 septembre 2026." },
        { h: "Une aventure portée ensemble", p: "Les bénévoles, les accompagnantes et accompagnants, les refuges et les partenaires ont rendu cette traversée possible. Leurs présences et leurs gestes font pleinement partie de son histoire." },
        { h: "Ce que nous voulons transmettre", p: "Une aventure peut laisser bien plus que des souvenirs : l’envie de recommencer, la confiance d’oser et le désir de transmettre. C’est cet élan que WBS souhaite partager à travers les carnets et le documentaire Mercantour, autrement." },
      ] },
      { kind: "agenda", title: "Assister à une projection", types: ["projection"], limit: 3,
        empty: "Les dates de projection du documentaire seront annoncées ici et dans l’Agenda." },
    ],
    cta: { buttons: [{ label: "Lire les carnets", href: "/journal/#carnets" }, { label: "Découvrir le documentaire", href: L.doc, ghost: true }] },
  },
  {
    path: "/actions/education/", nav: "actions", status: "En préparation · dès 2027",
    crumb: ["Nos actions", "Éducation & transmission"],
    title: "Pour qu’elles osent, elles aussi",
    lead: "Une rencontre peut faire naître une envie. Un récit peut ouvrir un horizon.",
    sections: [
      { kind: "rows", items: [
        { h: "Inspirer les filles", p: "Voir une femme partir à l’aventure peut aider une fille à se dire : « Pourquoi pas moi ? » Nous voulons multiplier ces rencontres pour parler de confiance, d’égalité et de liberté de choisir son chemin, sur les sentiers comme ailleurs." },
        { h: "Transmettre aux jeunes générations", p: "WBS prépare des interventions éducatives, des rencontres et des projections-débats. Écoles, associations et structures jeunesse pourront construire avec nous un format adapté à leur public." },
        { h: "Apprendre ensemble", p: "Nos projets relient sport féminin, égalité femmes-hommes, découverte des territoires et respect de l’environnement. Notre programme prévoit une intervention par trimestre à partir de 2027." },
      ] },
      { kind: "cards", title: "Pour aller plus loin", items: [
        { h: "Protéger la montagne", p: "Ce qui nous émerveille mérite notre attention.", href: "/actions/proteger-la-montagne/" },
        { h: "Conférences & rencontres", p: "Partager une aventure, ouvrir des possibles.", href: "/actions/conferences/" },
        { h: "Sport féminin & santé", p: "Trouver sa place, écouter son corps.", href: "/actions/sport-feminin-sante/" },
        { h: "Coopération alpine", p: "Les Alpes nous relient.", href: "/actions/cooperation-alpine/" },
      ] },
    ],
    cta: { buttons: [{ label: "Organiser une intervention", href: c("intervention") }] },
  },
  {
    path: "/actions/proteger-la-montagne/", nav: "actions", status: "Envisagé · dès 2027",
    crumb: ["Nos actions", "Protéger la montagne"],
    title: "Ce qui nous émerveille mérite notre attention",
    lead: "Apprendre à regarder la montagne, c’est déjà commencer à en prendre soin.",
    sections: [
      { kind: "rows", items: [
        { h: "Observer et comprendre", p: "Les espaces alpins accueillent une biodiversité et des milieux fragiles. Nous souhaitons sensibiliser les participantes et les jeunes publics à leur richesse et aux effets de nos pratiques." },
        { h: "Des gestes dans la pratique", p: "Rester sur les itinéraires autorisés, rapporter ses déchets, respecter la faune et les consignes locales : les bons réflexes se partagent aussi pendant les sorties." },
        { h: "Des actions avec les territoires", p: "Nous envisageons des journées environnementales dès 2027, puis des projets éducatifs avec des partenaires locaux. Ces actions se construiront avec les personnes qui connaissent et protègent les milieux alpins." },
      ] },
    ],
    cta: { buttons: [{ label: "Proposer une action", href: c("autre") }, { label: "Découvrir nos engagements", href: L.engagements, ghost: true }] },
  },
  {
    path: "/actions/conferences/", nav: "actions", status: "En préparation",
    crumb: ["Nos actions", "Conférences & rencontres"],
    title: "Partager une aventure, ouvrir des possibles",
    lead: "Des histoires vécues pour nourrir les questions et donner envie de se lancer.",
    sections: [
      { kind: "rows", items: [
        { h: "Des sujets qui nous rassemblent", p: "Confiance, place des femmes, santé, sécurité et cycles menstruels dans la pratique sportive : ces sujets ont leur place dans nos rencontres, aux côtés de la préservation des espaces naturels." },
        { h: "Des formats à construire ensemble", p: "Témoignage, table ronde, rencontre scolaire ou projection-débat : nous échangeons avec chaque structure pour adapter le sujet et le format à son public." },
        { h: "Inviter WBS", p: "Tu représentes une école, une association, une collectivité ou une entreprise ? Présente-nous ton idée, le public concerné et la période souhaitée pour étudier les possibilités." },
      ] },
      { kind: "agenda", title: "Les prochaines dates", types: ["conference", "projection"], limit: 3,
        empty: "Les prochaines conférences et projections seront annoncées ici et dans l’Agenda." },
    ],
    cta: { buttons: [{ label: "Proposer une rencontre", href: c("intervention") }, { label: "Voir les prochaines dates", href: L.agenda, ghost: true }] },
  },
  {
    path: "/actions/cooperation-alpine/", nav: "actions", status: "Envisagé · dès 2027",
    crumb: ["Nos actions", "Coopération alpine"],
    title: "Les Alpes nous relient",
    lead: "D’une vallée à l’autre, des rencontres qui donnent une autre dimension à l’aventure.",
    sections: [
      { kind: "rows", items: [
        { h: "Des liens au-delà de la frontière", p: "Les montagnes relient des vallées, des cultures et des façons de vivre. WBS souhaite développer des projets entre la France et l’Italie en s’appuyant sur les rencontres et les coopérations nouées autour du Mercantour." },
        { h: "Avec les acteurs de la montagne", p: "Refuges, offices de tourisme et structures locales peuvent contribuer à l’accueil des stages et à la découverte du territoire. Nous voulons construire ces expériences avec eux et favoriser l’économie locale de montagne." },
        { h: "Une coopération dans la durée", p: "Notre programme prévoit des activités transfrontalières à partir de 2027, puis des projets sportifs et culturels communs. Solidarité, inclusion et citoyenneté nourrissent cette ambition européenne." },
      ] },
    ],
    cta: { buttons: [{ label: "Échanger sur un projet commun", href: c("partenariat") }] },
  },
  {
    path: "/actions/sport-feminin-sante/", nav: "actions", status: "En préparation",
    crumb: ["Nos actions", "Sport féminin & santé"],
    title: "Trouver sa place, écouter son corps",
    lead: "Avancer avec ses questions, partager ses expériences et prendre confiance.",
    sections: [
      { kind: "rows", items: [
        { h: "Le mouvement au quotidien", p: "Nous souhaitons encourager les femmes à découvrir ou poursuivre une activité physique en pleine nature. Le plaisir d’être dehors, les liens du groupe et la confiance peuvent donner envie de continuer." },
        { h: "Des échanges sans tabou", p: "Santé des femmes, sécurité et cycles menstruels figurent parmi les thèmes prévus pour nos interventions. Nous voulons créer des espaces d’échange et inviter des personnes compétentes selon les sujets abordés." },
        { h: "Un programme à construire", p: "Les rencontres seront annoncées avec leur thème, leur public et leurs intervenantes ou intervenants. Tu as une question ou une expérience que tu aimerais voir abordée ? Fais-nous-en part." },
      ] },
    ],
    cta: { buttons: [{ label: "Proposer un thème", href: c("autre") }, { label: "Consulter l’Agenda", href: L.agenda, ghost: true }] },
  },
  {
    path: "/actions/actions-solidaires/", nav: "actions", status: "Envisagé · 2027",
    crumb: ["Nos actions", "Actions solidaires"],
    title: "Faire de nos pas un élan pour les autres",
    lead: "Quand une aventure rassemble, elle peut aussi devenir une façon d’agir.",
    sections: [
      { kind: "rows", items: [
        { h: "Notre intention", p: "Nous souhaitons construire des défis et des événements qui permettent de sensibiliser, de mobiliser et de soutenir des actions utiles avec des partenaires." },
        { h: "Les projets à venir", p: "Un événement sportif solidaire figure dans notre programme prévisionnel 2027. Chaque initiative précisera la cause soutenue, les partenaires et les moyens de participer." },
        { h: "Contribuer à sa façon", p: "Donner du temps, partager une compétence ou rejoindre un événement : plusieurs formes d’engagement pourront faire vivre ces projets. Nous partagerons leurs résultats et leurs enseignements." },
      ] },
    ],
    cta: { buttons: [{ label: "Proposer mon aide", href: L.benevole }, { label: "Suivre les actualités", href: L.actus, ghost: true }] },
  },

  // ================================================================ AGENDA
  {
    path: "/agenda/", nav: "agenda",
    crumb: ["Agenda"],
    title: "La prochaine rencontre est devant toi",
    lead: "Une sortie, un stage, une projection : trouve l’occasion de faire le premier pas.",
    sections: [
      { kind: "agenda", id: "liste", filters: true,
        empty: "Notre programme se prépare. En attendant sa publication, retrouve les nouvelles du collectif sur Instagram ou écris-nous pour nous faire part de tes envies." },
      { kind: "rows", items: [
        { h: "Trouve le rendez-vous qui te ressemble", p: "L’Agenda rassemble les prochaines occasions de découvrir WBS, de pratiquer et de participer à ses actions. Chaque événement précise son public et ses conditions de participation." },
        { h: "Avant de nous rejoindre", p: "Consulte la date, le lieu, le niveau éventuel, le matériel et les modalités d’inscription. Tu as une question ? Contacte-nous avant de réserver ta place." },
      ] },
    ],
    cta: { buttons: [{ label: "Suivre @womenbeyondsummits", href: INSTAGRAM, ext: true }, { label: "Poser une question", href: c("activite"), ghost: true }] },
  },

  // ================================================================ JOURNAL
  {
    path: "/journal/", nav: "journal",
    crumb: ["Le journal WBS"],
    title: "Des histoires qui donnent envie d’oser",
    lead: "Les sommets se racontent. Les doutes, les rencontres et les petits pas aussi.",
    sections: [
      { kind: "rows", items: [
        { id: "carnets", h: "Carnets d’aventure", p: "Les chemins parcourus, les moments de doute, les apprentissages et les joies du collectif. Nos carnets prolongent les aventures au-delà de l’arrivée." },
        { id: "portraits", h: "Portraits de femmes", p: "Celles qui découvrent, celles qui pratiquent depuis longtemps, celles qui accompagnent et celles qui transmettent. Nous souhaitons donner une place à des parcours différents." },
        { id: "vie", h: "La vie de WBS", p: "Retrouve ici les nouvelles de l’association, les rencontres, les bilans des actions et les retombées presse." },
      ] },
      { kind: "cards", items: [
        { h: "Le documentaire", p: "Mercantour, autrement.", href: L.doc },
        { h: "Talks & actualités", p: "La conversation continue.", href: L.actus },
      ] },
    ],
    cta: { buttons: [{ label: "Suivre le journal sur Instagram", href: INSTAGRAM, ext: true }] },
  },
  {
    path: "/journal/documentaire/", nav: "journal", status: "En cours",
    crumb: ["Le journal WBS", "Documentaire"],
    title: "Mercantour, autrement",
    lead: "Oser. Se dépasser. Transmettre.",
    sections: [
      { kind: "rows", items: [
        { h: "Une aventure humaine en montagne", p: "Le documentaire de Delphine Danielou prolonge le projet Mercantour 2026. Il raconte une aventure féminine et collective dans les paysages du Mercantour et des Alpes du Sud." },
        { h: "Du terrain à la rencontre", p: "Nous souhaitons faire vivre le film à travers des projections et des échanges autour du sport féminin, des territoires et de notre relation à la montagne." },
        { h: "Suivre le projet", p: "Les nouvelles du documentaire, les extraits disponibles et les dates de projection seront partagés ici et dans l’Agenda. Tu souhaites accueillir une projection-débat ? Écris-nous." },
      ] },
      { kind: "agenda", title: "Prochaines projections", types: ["projection"], limit: 3,
        empty: "Les dates de projection seront annoncées ici dès qu’elles seront confirmées." },
    ],
    cta: { buttons: [{ label: "Suivre le documentaire", href: INSTAGRAM, ext: true }, { label: "Proposer une projection", href: c("projection"), ghost: true }] },
  },
  {
    path: "/journal/actualites/", nav: "journal",
    crumb: ["Le journal WBS", "Talks & actualités"],
    title: "La conversation continue",
    lead: "Après les rencontres, une trace à retrouver et à partager.",
    sections: [
      { kind: "rows", items: [
        { id: "talks", h: "Talks & rencontres", p: "Retrouve les récits de nos conférences, les questions qui ont nourri les échanges et, lorsqu’ils sont disponibles, les replays et ressources associés." },
        { id: "actualites", h: "Actualités de l’association", p: "Nouveaux projets, rencontres et bilans : nous partageons ici ce qui fait avancer WBS et les prochaines occasions de participer." },
        { id: "presse", h: "On parle de nous", p: "Articles, interviews et reportages donnent d’autres regards sur nos aventures. Tu es journaliste ou tu prépares un sujet ? Contacte-nous pour échanger." },
      ] },
    ],
    cta: { buttons: [{ label: "Suivre les actualités", href: INSTAGRAM, ext: true }, { label: "Contacter WBS", href: c("presse"), ghost: true }] },
  },

  // ================================================================ NOUS SOUTENIR
  {
    path: "/soutenir/", nav: "soutenir",
    crumb: ["Nous soutenir"],
    title: "Ensemble, ouvrons de nouveaux chemins aux femmes.",
    lead: "Une première sortie en montagne. Une rencontre qui donne confiance. Une aventure que l’on n’aurait jamais imaginé entreprendre.",
    sections: [
      { kind: "prose", paras: [
        "Chez Women Beyond Summits, nous croyons que ces premiers pas peuvent ouvrir de nouveaux horizons. Nous voulons permettre à davantage de femmes de découvrir la montagne, de progresser et d’oser leurs propres projets, entourées d’un collectif qui les encourage.",
        "Notre aventure fondatrice dans le Mercantour nous l’a montré : derrière une traversée, il y a bien plus qu’une personne qui avance. Il y a celles et ceux qui préparent, accompagnent, accueillent, rassurent et transmettent.",
        "Aujourd’hui, nous souhaitons prolonger cet élan. Votre temps, vos compétences, votre matériel ou votre soutien financier peuvent nous aider à le faire grandir.",
      ], buttons: [{ label: "Devenir bénévole", href: L.benevole }, { label: "Devenir partenaire", href: L.partenaire, ghost: true }, { label: "Faire un don", href: L.don, ghost: true }] },
      { kind: "list", title: "Ce que votre soutien rend possible", items: [
        { h: "Encourager la pratique féminine", p: "à travers des sorties, des stages et des rencontres pour découvrir, apprendre et prendre confiance." },
        { h: "Faire émerger de nouvelles aventures", p: "en aidant les femmes à passer de l’envie à la réalisation de leurs projets." },
        { h: "Partager des récits qui ouvrent les possibles", p: "avec le documentaire Mercantour, des conférences et des rencontres." },
        { h: "Transmettre aux jeunes générations", p: "en développant des interventions autour du sport, du dépassement de soi, de l’entraide et des traces que nous laissons en montagne." },
        { h: "Faire vivre les liens avec les territoires", p: "les refuges et les acteurs des vallées françaises et italiennes." },
      ], outro: "Notre ambition : que chaque aventure vécue donne à d’autres l’envie d’oser à leur tour." },
      { kind: "cards", title: "Choisir sa façon de contribuer", items: [
        { h: "Devenir bénévole", p: "Votre place dans l’aventure peut commencer ici.", href: L.benevole },
        { h: "Devenir partenaire", p: "Des engagements qui prennent vie sur le terrain.", href: L.partenaire },
        { h: "Faire un don", p: "Aidez une envie à devenir un premier pas.", href: L.don },
        { h: "Nos partenaires", p: "À nos côtés pour faire avancer les projets.", href: "/soutenir/partenaires/" },
        { h: "La collection WBS", p: "Porter WBS, faire grandir l’aventure.", href: "/soutenir/collection/" },
      ] },
    ],
    cta: { title: "Et si nous ouvrions la suite ensemble ?", text: "Vous avez du temps, une idée, une compétence ou l’envie de soutenir un projet ? Faisons connaissance.",
      buttons: [{ label: "Rejoindre WBS", href: L.rejoindre }, { label: "Proposer mon aide", href: L.benevole, ghost: true }, { label: "Devenir partenaire", href: L.partenaire, ghost: true }] },
  },
  {
    path: "/soutenir/benevole/", nav: "soutenir",
    crumb: ["Nous soutenir", "Devenir bénévole"],
    title: "Votre place dans l’aventure peut commencer ici.",
    lead: "Vous aimez la montagne, vous avez envie de rencontrer des personnes engagées ou de contribuer à un projet qui a du sens ?",
    sections: [
      { kind: "prose", paras: ["Vous pouvez nous rejoindre avec ce que vous savez faire, ce que vous aimez et le temps dont vous disposez. Une aide ponctuelle compte autant qu’un engagement régulier."] },
      { kind: "cards", title: "Comment nous aider ?", items: [
        { h: "Donner vie aux événements", p: "Préparer une rencontre, accueillir le public, aider à l’installation ou contribuer à l’organisation d’une conférence ou d’une projection." },
        { h: "Soutenir les projets sur le terrain", p: "Participer à la préparation et à la logistique d’une aventure, en fonction des besoins et des compétences nécessaires." },
        { h: "Faire connaître WBS", p: "Photographier, filmer, écrire, traduire, créer des supports ou nous aider à partager les actualités de l’association." },
        { h: "Partager votre expérience", p: "Proposer un témoignage, une compétence ou une idée d’atelier autour de la montagne, de la pratique féminine ou de l’environnement." },
        { h: "Aider l’association à grandir", p: "Contribuer à la recherche de partenaires, aux demandes de financement ou au suivi administratif." },
      ] },
      { kind: "prose", title: "Un engagement à votre mesure", paras: [
        "Nous échangeons avec vous pour trouver une mission adaptée à vos envies, à vos disponibilités et aux besoins de l’association. Les missions nécessitant des compétences particulières sont définies avec les personnes concernées.",
        "Femmes et hommes, vous êtes les bienvenus pour contribuer à une montagne où les femmes se sentent légitimes, soutenues et libres d’entreprendre.",
      ] },
    ],
    cta: { title: "Proposer mon aide", text: "Dites-nous ce qui vous motive, ce que vous aimeriez apporter et vos disponibilités. Construisons la suite ensemble.",
      buttons: [{ label: "Proposer mon aide", href: c("benevole") }],
      note: { text: "Vous souhaitez surtout participer aux sorties et rencontrer d’autres femmes ?", label: "Rejoindre WBS", href: L.rejoindre } },
  },
  {
    path: "/soutenir/partenaire/", nav: "soutenir",
    crumb: ["Nous soutenir", "Devenir partenaire"],
    title: "Des engagements qui prennent vie sur le terrain.",
    lead: "Vous êtes une marque, une entreprise, un refuge ou un acteur du territoire ? Vous souhaitez encourager la pratique sportive féminine, soutenir la transmission ou contribuer à une relation plus attentive à la montagne ?",
    sections: [
      { kind: "prose", paras: [
        "Women Beyond Summits vous propose de construire une collaboration autour de projets concrets, avec des objectifs partagés et une contribution clairement définie.",
        "Notre association est née d’une aventure sportive dans le Mercantour et de la force du collectif qui l’a rendue possible. Nous voulons désormais faire de cette expérience un point de départ pour d’autres femmes.",
      ] },
      { kind: "rows", title: "Pourquoi nous rejoindre ?", items: [
        { h: "Accompagner les femmes dans leur pratique", p: "Contribuez à des occasions de découvrir, d’apprendre et de prendre confiance, en tenant compte des besoins exprimés par les participantes." },
        { h: "Rencontrer les pratiquantes et leurs réalités", p: "Lors de sorties, de stages ou de rencontres convenus ensemble, créez un dialogue autour de leurs usages, de leurs attentes et de leurs expériences." },
        { h: "Soutenir des récits incarnés", p: "Associez votre engagement à des histoires de femmes, d’entraide et de montagne, racontées à travers nos aventures, nos portraits, nos rencontres et le projet documentaire." },
        { h: "Vous engager auprès des territoires", p: "Participez à des projets qui valorisent les vallées, les refuges, les savoir-faire locaux et les liens entre les versants français et italiens." },
        { h: "Suivre les résultats de votre contribution", p: "Nous définissons ensemble ce que votre soutien doit permettre et les éléments qui serviront à en rendre compte : actions réalisées, participation, retours d’expérience ou contenus produits." },
      ] },
      { kind: "cards", dark: true, title: "Construisons un partenariat qui vous ressemble", items: [
        { h: "Soutenir un projet", p: "Contribuez au financement d’un stage, d’une aventure, du documentaire ou d’une action de transmission, selon les besoins et le calendrier du projet." },
        { h: "Apporter du matériel ou des services", p: "Équipement, transport, hébergement, accueil, impression ou moyens techniques : votre contribution peut lever un obstacle concret à la réalisation d’une action." },
        { h: "Partager une expertise", p: "Mobilisez vos compétences en communication, production audiovisuelle, organisation ou dans un autre domaine utile à l’association." },
        { h: "Imaginer une action commune", p: "Construisons une rencontre, un atelier ou une initiative autour de la pratique féminine, de la confiance en soi ou du respect des milieux montagnards." },
      ] },
      { kind: "prose", title: "Une collaboration claire, dès le départ", paras: [
        "Chaque partenariat précise le projet soutenu, les contributions de chacun, le calendrier et les modalités de valorisation.",
        "Selon l’accord et les moyens disponibles, cette valorisation peut comprendre une présentation sur notre site, des contenus dédiés, une présence lors d’un événement ou des échanges avec les participantes volontaires.",
        "Nous privilégions des collaborations cohérentes avec nos valeurs : Liberté · Joie · Audace · Justesse, dans le respect des personnes et des lieux qui nous accueillent.",
      ] },
    ],
    cta: { title: "Parlons-en", text: "Vous avez une idée ou souhaitez découvrir nos besoins ? Parlons-en.",
      buttons: [{ label: "Échanger sur un partenariat", href: c("partenariat") }] },
  },
  {
    path: "/soutenir/don/", nav: "soutenir", status: "Bientôt disponible",
    crumb: ["Nous soutenir", "Faire un don"],
    title: "Aidez une envie à devenir un premier pas.",
    lead: "Votre don soutient le développement de Women Beyond Summits et des projets qui donnent aux femmes davantage d’occasions de pratiquer, de se rencontrer et d’oser.",
    sections: [
      { kind: "prose", paras: ["Il peut contribuer à l’organisation de nos actions, à la préparation d’aventures collectives, à la transmission auprès des jeunes ou au projet documentaire Mercantour et à sa diffusion."] },
      { kind: "rows", items: [
        { h: "Pourquoi donner ?", p: "Parce qu’une rencontre peut faire naître un projet. Parce qu’un récit peut aider à se sentir capable. Parce que l’entraide peut permettre de franchir un cap. Quel que soit son montant, votre contribution nous aide à construire la suite." },
        { h: "Savoir ce que votre soutien permet", p: "Pour chaque collecte dédiée à un projet, nous présentons son objectif, les besoins à financer et l’utilisation prévue des fonds. Nous partageons ensuite les avancées et le bilan de l’action. Les dons sans affectation particulière contribuent aux missions et au fonctionnement de l’association, selon les priorités définies par son bureau." },
      ] },
      { kind: "raw", html: `<div class="wrap don-box"><a class="btn btn--primary" data-helloasso="don" href="/contact/?sujet=autre">Faire un don via HelloAsso</a><p class="don-box__soon" data-helloasso-soon>Le dispositif de don en ligne arrive bientôt.</p><p>Vous préférez contribuer par virement ? <a href="/contact/?sujet=autre">Contactez-nous</a> pour obtenir les coordonnées bancaires de l’association.</p></div>` },
      { kind: "prose", title: "Vous pouvez aussi nous aider en parlant de WBS", paras: ["Partager une action, faire découvrir nos récits ou nous mettre en relation avec un futur partenaire peut ouvrir de nouvelles portes."] },
    ],
    cta: { buttons: [{ label: "Devenir bénévole", href: L.benevole }, { label: "Devenir partenaire", href: L.partenaire, ghost: true }] },
  },
  {
    path: "/soutenir/partenaires/", nav: "soutenir",
    crumb: ["Nous soutenir", "Nos partenaires"],
    title: "À nos côtés pour faire avancer les projets.",
    lead: "Une aventure se construit avec des personnes et des structures qui choisissent d’y contribuer.",
    sections: [
      { kind: "prose", paras: [
        "Marques, refuges, professionnels et acteurs locaux : chacun apporte une ressource, une compétence ou un accueil qui compte.",
        "Cette page met à l’honneur nos partenaires et présente leur contribution aux projets de Women Beyond Summits.",
      ] },
      { kind: "partners", title: "Les partenaires qui nous accompagnent dans la durée", lead: "Découvrez les structures engagées à nos côtés pour développer les actions de l’association.", group: "durable" },
      { kind: "partners", title: "Les soutiens de nos projets", lead: "Retrouvez celles et ceux qui contribuent à une aventure, à un événement ou à une action particulière.", group: "projet" },
    ],
    cta: { title: "Derrière chaque partenariat, une contribution concrète.", text: "Et une histoire à partager.",
      buttons: [{ label: "Devenir partenaire à votre tour", href: L.partenaire }] },
  },
  {
    path: "/soutenir/collection/", nav: "soutenir", status: "En préparation",
    crumb: ["Nous soutenir", "La collection WBS"],
    title: "Porter WBS, faire grandir l’aventure",
    lead: "Des objets et, demain, des vêtements pour prolonger l’esprit du collectif.",
    sections: [
      { kind: "rows", items: [
        { h: "Un signe de ralliement", p: "Sur les sentiers ou dans la vie de tous les jours, nous imaginons une collection aux couleurs de WBS. Une façon de garder l’aventure près de soi et de faire connaître l’association." },
        { h: "Une collection qui se prépare", p: "Nous souhaitons commencer par des goodies et des accessoires, puis développer à terme des vêtements de sport et lifestyle. Les premières pièces, leur disponibilité et leurs prix seront annoncés au lancement." },
        { h: "Un achat qui contribue", p: "Les fonds dégagés par les ventes, après les coûts de production et de fonctionnement, contribueront à financer les actions de l’association : pratique féminine, transmission et projets en montagne." },
      ] },
      { kind: "cards", kicker: "Notre intention", title: "Des pièces qui ont du sens",
        lead: "Une collection à construire avec la même attention que nos aventures.", items: [
        { h: "Choisir ce qui sera utile", p: "Nous voulons imaginer des pièces que l’on ait envie d’utiliser et de porter. Les premiers formats et les quantités restent à définir, avec la possibilité d’avancer par petites séries ou précommandes." },
        { h: "Expliquer nos choix", p: "Avant chaque lancement, nous souhaitons partager les informations disponibles sur les matières, la fabrication et l’entretien. Ces choix accompagneront le développement de la collection." },
        { h: "Soutenir le projet collectif", p: "La collection a vocation à créer une ressource pour WBS. Nous partagerons la contribution des ventes à la vie de l’association et aux actions qu’elles permettent de soutenir." },
      ] },
    ],
    cta: { buttons: [{ label: "Être informée du lancement", href: c("autre") }, { label: "Partager mes envies", href: c("autre"), ghost: true }] },
  },

  // ================================================================ REJOINDRE
  {
    path: "/rejoindre/", nav: "rejoindre",
    crumb: ["Rejoindre WBS"],
    title: "Ton prochain pas peut commencer avec nous",
    lead: "Pas besoin d’avoir un sommet en tête. Une envie suffit pour engager la conversation.",
    sections: [
      { kind: "cards", kicker: "Pour qui ?", title: "Où que tu en sois, il y a un chemin",
        lead: "Tu n’as pas besoin d’avoir déjà tout osé pour commencer.", items: [
        { h: "Tu débutes ?", p: "Le premier sentier peut impressionner. Tu as le droit de poser des questions, de commencer petit et de chercher tes repères. Nos formats découverte ont vocation à t’accompagner dans ce premier pas, avec des exigences clairement annoncées." },
        { h: "Tu pratiques déjà ?", p: "Tu cherches des partenaires, plus de dénivelé ou une nouvelle aventure ? Viens partager ton expérience et découvrir les projets du collectif." },
        { h: "Tu veux transmettre ou contribuer ?", p: "Tu peux aussi participer à WBS en donnant du temps, en partageant une compétence ou en proposant une intervention. L’aventure rassemble bien au-delà des kilomètres." },
      ], buttons: [{ label: "Échanger avec nous", href: L.contact }, { label: "Découvrir nos actions", href: L.actions, ghost: true }] },
      { kind: "steps", sand: true, kicker: "Comment participer ?", title: "Trois étapes pour commencer", items: [
        { h: "Dis-nous où tu en es", p: "Tu débutes, tu pratiques déjà ou tu prépares une aventure ? Partage tes envies et tes questions pour que nous puissions t’orienter vers un rendez-vous adapté.", link: { label: "Écrire à WBS", href: c("activite") } },
        { h: "Découvre le collectif", p: "Consulte les événements confirmés et leurs conditions de participation. Une sortie ou une rencontre peut être l’occasion de faire connaissance avec WBS.", link: { label: "Voir l’Agenda", href: L.agenda } },
        { h: "L’adhésion se prépare", p: "Les modalités d’adhésion seront communiquées ici dès leur ouverture. En attendant, tu peux suivre nos actualités et nous contacter pour participer à la vie du projet.", link: { label: "Suivre Instagram", href: INSTAGRAM, ext: true } },
      ] },
    ],
    cta: { buttons: [{ label: "Écrire à WBS", href: c("activite") }, { label: "Voir l’Agenda", href: L.agenda, ghost: true }, { label: "Suivre Instagram", href: INSTAGRAM, ext: true, ghost: true }] },
  },

  // ================================================================ CONTACT
  {
    path: "/contact/", nav: null,
    crumb: ["Contact"],
    title: "Et si on en parlait ?",
    lead: "Une envie encore floue ou un projet déjà dessiné : nous serons heureuses de te lire.",
    sections: [{ kind: "contact" }],
  },

  // ================================================================ PIED DE PAGE
  {
    path: "/documents/", nav: null,
    crumb: ["Documents associatifs"],
    title: "Documents associatifs",
    lead: "Les documents officiels de l’association seront mis à disposition ici.",
    sections: [
      { kind: "rows", items: [
        { h: "Statuts", p: "Les statuts de Women Beyond Summits, association loi 1901, seront publiés prochainement." },
        { h: "Dossier presse", p: "Journaliste ou partenaire ? Contacte-nous pour échanger." },
      ] },
    ],
    cta: { buttons: [{ label: "Demander un document", href: c("presse") }] },
  },
  {
    path: "/mentions-legales/", nav: null, legal: true,
    crumb: ["Mentions légales"],
    title: "Mentions légales",
    sections: [{ kind: "raw", html: `
<div class="wrap legal">
  <h2>Éditeur du site</h2>
  <p>Women Beyond Summits, association loi 1901 créée en juin 2026 dans les Alpes-Maritimes.</p>
  <p>Siège social : <span class="todo">adresse à compléter</span></p>
  <p>N° RNA : <span class="todo">à compléter</span></p>
  <p>Directrice de la publication : Gabriela Aramayo, présidente.</p>
  <p>Contact : <a href="/contact/">formulaire de contact</a></p>
  <h2>Hébergement</h2>
  <p>Cloudflare, Inc. — 101 Townsend St, San Francisco, CA 94107, États-Unis — cloudflare.com</p>
  <h2>Propriété intellectuelle</h2>
  <p>Les textes, photos, logos et visuels de ce site appartiennent à Women Beyond Summits ou à leurs auteurs. Toute reproduction sans autorisation est interdite.</p>
  <h2>Données personnelles</h2>
  <p>Voir la <a href="/confidentialite/">politique de confidentialité</a>.</p>
</div>` }],
  },
  {
    path: "/confidentialite/", nav: null, legal: true,
    crumb: ["Confidentialité"],
    title: "Politique de confidentialité",
    sections: [{ kind: "raw", html: `
<div class="wrap legal">
  <h2>Responsable du traitement</h2>
  <p>Women Beyond Summits, association loi 1901, représentée par sa présidente. Siège : <span class="todo">adresse à compléter</span>.</p>
  <h2>Données collectées</h2>
  <p>Le site ne dépose aucun cookie de suivi ni de mesure d’audience. Seules les informations que tu saisis dans le formulaire de contact sont collectées : prénom et nom, adresse e-mail, sujet et message.</p>
  <h2>Finalités</h2>
  <p>Ces données servent uniquement à répondre à ta demande. Si tu as coché l’option correspondante, ton adresse e-mail est aussi utilisée pour t’envoyer les actualités de l’association ; tu peux te désinscrire à tout moment.</p>
  <h2>Durée de conservation</h2>
  <p><span class="todo">À valider par le bureau</span> — proposition : 3 ans après le dernier échange.</p>
  <h2>Prestataires</h2>
  <p>Hébergement : Cloudflare. Traitement du formulaire : <span class="todo">service à préciser</span>. Les polices de caractères sont chargées depuis Google Fonts, ce qui transmet ton adresse IP à Google lors de l’affichage des pages.</p>
  <h2>Tes droits</h2>
  <p>Tu disposes d’un droit d’accès, de rectification, d’effacement et d’opposition sur tes données. Pour l’exercer, écris-nous via le <a href="/contact/">formulaire de contact</a>. Tu peux aussi saisir la CNIL (cnil.fr).</p>
</div>` }],
  },
];

// ---------------------------------------------------------------- Partenaires
// Ajouter un partenaire : { nom, group: "durable" | "projet", logo: "/img/partenaires/xxx.svg", url, contribution }
// (uniquement avec logo autorisé)
export const PARTNERS = [];
