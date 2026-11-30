// Contenu du site Women Beyond Summits.
// Source : « WBS_Textes_Site_Web_Final » et « WBS_Arborescence_Detaillee_V2 ».
// Après modification : `node site/build.mjs` régénère le dossier public/.

export const INSTAGRAM = "https://www.instagram.com/womenbeyondsummits/";
// Adresse e-mail de l'association (affichée sur la page « Joindre WBS »). Laisser vide tant qu'elle n'est pas fixée.
export const CONTACT_EMAIL = "womenbeyondsummits@gmail.com";

export const FKT_URL = "https://fastestknowntime.com/fkt/gabriela-aramayo-grande-traversee-du-mercantour-2026-09-19";
export const DELPHINE_INSTA = "https://share.google/kLb6wpuAWGffZQ6hv";
export const TEASER_VIMEO = "1178825365";
export const TRA_URL = "https://www.trailrunningawards.com/candidats/women-beyond-summits-grande-traversee-mercantour-fkt";

// Revue de presse (page Mercantour + Talks & actualités)
export const PRESS = [
  { media: "ici Côte d’Azur (Radio France)", type: "Interview radio", titre: "237 km à travers le Mercantour : l’incroyable exploit d’une Cannettane", href: "https://www.radiofrance.fr/ici/podcasts/ici-ca-marche-sur-la-cote-d-azur/237-km-a-travers-le-mercantour-l-incroyable-exploit-d-une-cannettane-7277040" },
  { media: "La Bande à D+", type: "Podcast", titre: "Épisode du 12/11/2026 — séquence Wise avec Gabriela, vers 1 h 26", href: "https://podcast.ausha.co/la-bande-a-d-plus" },
  { media: "France 3 Provence-Alpes-Côte d’Azur", type: "Article", titre: "« Une première trace, avec l’envie que d’autres femmes viennent un jour écrire la suivante »", href: "https://france3-regions.franceinfo.fr/provence-alpes-cote-d-azur/alpes-maritimes/menton/une-premiere-trace-avec-l-envie-que-d-autres-femmes-viennent-un-jour-ecrire-la-suivante-elle-fait-la-grande-traversee-du-mercantour-pour-l-exemple-3423212.html" },
  { media: "Grasse Mat’", type: "Article · 03/10/2026", titre: "La Cannettane Gabriela Aramayo devient la première femme à établir un FKT", href: "https://grassemat.info/aux-dernieres-nouvelles/2026-10-03/la-cannettane-gabriela-aramayo-devient-la-premiere-femme-a-etablir-un-fkt/" },
];

// Soutiens de la Grande Traversée du Mercantour
export const GTM_REFUGES = ["Hôte-Cime (Bousieyas)", "Refuge Dahu", "Refuge de Rabuons", "Refuge de Vens", "Refuge Questa", "Refuge de la Cougourde", "Refuge de la Madone de Fenestre", "Refuge des Merveilles"];
export const GTM_BERGERS = ["Philippe, berger de Gialorgue", "Jean-Claude et son fils, bergers d’Isola"];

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
      { label: "Nos partenaires", href: "/association/partenaires/" },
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

];

export const FOOTER_LINKS = [
  { label: "Joindre WBS", href: "/contact/" },
  { label: "Presse", href: "/journal/actualites/#presse" },
  { label: "Documents associatifs", href: "/documents/" },
  { label: "Mentions légales", href: "/mentions-legales/" },
  { label: "Confidentialité", href: "/confidentialite/" },
];

// Liens fréquents
const L = {
  agenda: "/agenda/",
  rejoindre: "/contact/",
  contact: "/contact/",
  actions: "/actions/",
  equipe: "/association/histoire-equipe/",
  engagements: "/association/engagements/",
  benevole: "/contact/",
  partenaire: "/contact/",
  don: "/contact/",
  soutenir: "/contact/",
  aventures: "/actions/aventures/",
  mercantour: "/actions/mercantour-2026/",
  education: "/actions/education/",
  doc: "/journal/documentaire/",
  actus: "/journal/actualites/",
};
const c = () => "/contact/";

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
      { kind: "photo", src: "gaby-vallee", caption: "Grande Traversée du Mercantour, septembre 2026" },
      { kind: "cards", kicker: "L’esprit du groupe", title: "On part ensemble",
        lead: "Le plaisir d’avancer commence par la façon de faire groupe.",
        items: [
          { h: "On veille les unes sur les autres", p: "Sur nos sorties collectives, nous privilégions l’entraide et les regroupements. Chaque parcours annonce ses exigences pour que tu puisses choisir une sortie adaptée à ton expérience." },
          { h: "Zéro pression", p: "Tu peux avoir de l’ambition sans te comparer aux autres. Marcher dans une montée, poser une question, apprendre ou ajuster son objectif font partie de l’aventure." },
          { h: "On vise les sommets", p: "Un premier sentier, un premier sommet, une traversée : chacune peut imaginer son prochain pas. Nous voulons créer les occasions et les liens qui donnent envie de se lancer." },
        ],
        buttons: [{ label: "Trouver ma prochaine sortie", href: L.agenda }],
      },
      { kind: "photo", src: "arrivee-menton", caption: "L’équipe d’assistance et les pacers à l’arrivée, à Menton" },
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
          { h: "Solidarité", p: "Utiliser le sport comme un moyen de mobilisation et d’entraide.", href: L.engagements },
        ],
        buttons: [{ label: "Explorer nos engagements", href: L.engagements, ghost: true }] },
    ],
    cta: { title: "Et si on en parlait ?", text: "Une envie encore floue ou un projet déjà dessiné : nous serons heureuses de te lire.",
      buttons: [{ label: "Joindre WBS", href: L.contact }, { label: "Suivre @womenbeyondsummits", href: INSTAGRAM, ext: true, ghost: true }] },
  },

  // ================================================================ L'ASSOCIATION
  {
    path: "/association/", nav: "association", image: "vallon",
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
        { h: "Nos partenaires", p: "À nos côtés pour faire avancer les projets.", href: "/association/partenaires/" },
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
      { kind: "photo", src: "arrivee-menton", caption: "Celles et ceux qui ont porté la traversée, réunis à l’arrivée à Menton" },
      { kind: "team", items: [
        { name: "Gabriela Aramayo", role: "Présidente" },
        { name: "Fanny", role: "Trésorière" },
        { name: "Mathilde", role: "Secrétaire" },
        { name: "Carole", role: "Responsable communication" },
        { name: "Fabien", role: "Webmaster" },
      ] },
      { kind: "photo", src: "trio", caption: "Le bureau : Fanny (trésorière), Gabriela (présidente) et Mathilde (secrétaire)" },
      { kind: "rows", items: [
        { h: "Toutes celles et ceux qui font WBS", p: "Bénévoles, pacers, partenaires et proches : leurs contributions donnent vie aux aventures. Nous souhaitons faire grandir cette communauté et ouvrir de nouvelles possibilités à d’autres femmes." },
      ] },
    ],
    cta: { buttons: [{ label: "Joindre WBS", href: L.contact }, { label: "Nos partenaires", href: "/association/partenaires/", ghost: true }] },
  },
  {
    path: "/association/mission-vision-valeurs/", nav: "association", image: "gaby-portrait",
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
    path: "/association/engagements/", nav: "association", image: "vallon-vertical",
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
    cta: { buttons: [{ label: "Découvrir Éducation & transmission", href: L.education }, { label: "Nos partenaires", href: "/association/partenaires/", ghost: true }] },
  },
  {
    path: "/association/cap-2026-2028/", nav: "association", image: "torrent",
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
  {
    path: "/association/partenaires/", nav: "association", image: "refuge",
    crumb: ["L’association", "Nos partenaires"],
    title: "À nos côtés pour faire avancer les projets",
    lead: "Une aventure se construit avec des personnes et des structures qui choisissent d’y contribuer.",
    sections: [
      { kind: "prose", paras: [
        "Marques, refuges, professionnels et acteurs locaux : chacun apporte une ressource, une compétence ou un accueil qui compte.",
        "Cette page met à l’honneur nos partenaires et présente leur contribution aux projets de Women Beyond Summits.",
      ] },
      { kind: "partners", title: "Les partenaires qui nous accompagnent", group: "durable" },
      { kind: "names", kicker: "Mercantour 2026", title: "Les soutiens de la traversée", lead: "Refuges et bergers ont accueilli, nourri et encouragé Gabriela tout au long de la Grande Traversée du Mercantour.", groups: [
        { h: "Les refuges", items: GTM_REFUGES },
        { h: "Les bergers", items: GTM_BERGERS },
      ] },
    ],
    cta: { title: "Derrière chaque partenariat, une contribution concrète.", text: "Vous souhaitez soutenir un projet ou imaginer une action avec nous ? Parlons-en.",
      buttons: [{ label: "Joindre WBS", href: L.contact }] },
  },

  // ================================================================ NOS ACTIONS
  {
    path: "/actions/", nav: "actions", image: "cretes",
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
      ] },
    ],
    cta: { buttons: [{ label: "Voir l’Agenda", href: L.agenda }, { label: "Découvrir nos aventures", href: L.aventures, ghost: true }] },
  },
  {
    path: "/actions/sorties-mensuelles/", nav: "actions", status: "En préparation", image: "gaby-course",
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
    path: "/actions/aventures/", nav: "actions", image: "lac",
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
    path: "/actions/mercantour-2026/", nav: "actions", status: "Réalisé", image: "arrivee-cocteau",
    crumb: ["Nos actions", "Aventures & traversées", "Mercantour 2026"],
    title: "Une traversée. Le début d’une histoire.",
    lead: "Du Mercantour à WBS, une même envie : oser et donner envie d’oser.",
    sections: [
      { kind: "stats", items: [{ v: "16–19", l: "septembre 2026" }, { v: "Entraunes → Menton", l: "Grande Traversée du Mercantour" }, { v: "FKT", l: "1ʳᵉ référence féminine supported" }],
        buttons: [{ label: "Voir le FKT officiel", href: FKT_URL, ext: true, light: true }] },
      { kind: "rows", items: [
        { h: "D’Entraunes à Menton", p: "Du 16 au 19 septembre 2026, Gabriela a parcouru la Grande Traversée du Mercantour avec une équipe d’assistance et de pacers. Cette aventure a établi la première référence féminine supported, validée le 21 septembre 2026." },
        { h: "Une aventure portée ensemble", p: "Les bénévoles, les accompagnantes et accompagnants, les refuges et les partenaires ont rendu cette traversée possible. Leurs présences et leurs gestes font pleinement partie de son histoire." },
        { h: "Ce que nous voulons transmettre", p: "Une aventure peut laisser bien plus que des souvenirs : l’envie de recommencer, la confiance d’oser et le désir de transmettre. C’est cet élan que WBS souhaite partager à travers les carnets et le documentaire Mercantour, autrement." },
      ] },
      { kind: "gallery", kicker: "En images", title: "Quatre jours dans le Mercantour", items: [
        { src: "vallon" }, { src: "gaby-portrait" }, { src: "vallon-vertical" }, { src: "cretes" },
        { src: "lac" }, { src: "drapeaux" }, { src: "chamois" }, { src: "gaby-course" },
        { src: "torrent" }, { src: "refuge" }, { src: "pancarte" }, { src: "gaby-vallee" },
        { src: "arrivee-menton", caption: "L’arrivée à Menton, avec l’équipe d’assistance et les pacers" },
      ] },
      { kind: "names", kicker: "Merci", title: "Ils ont soutenu la traversée", groups: [
        { h: "Les refuges", items: GTM_REFUGES },
        { h: "Les bergers", items: GTM_BERGERS },
      ] },
      { kind: "video", dark: true, kicker: "Documentaire à venir", title: "Une traversée suivie par Delphine Danielou",
        p: "La photographe et vidéaste Delphine Danielou a suivi la traversée de bout en bout. Elle prépare un documentaire sur cette aventure. En attendant sa sortie, découvre son regard avec le teaser de « Pisse debout ! », un autre de ses documentaires, qui n’est pas consacré à la GTM.",
        vimeo: TEASER_VIMEO, videoTitle: "Teaser de « Pisse debout ! », un autre documentaire de Delphine Danielou",
        buttons: [{ label: "Delphine Danielou sur Instagram", href: DELPHINE_INSTA, ext: true, light: true }, { label: "Le documentaire", href: L.doc, ghost: true }] },
      { kind: "press", kicker: "Revue de presse", title: "Ils en parlent" },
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
    path: "/actions/proteger-la-montagne/", nav: "actions", status: "Envisagé · dès 2027", image: "chamois",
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
    path: "/actions/cooperation-alpine/", nav: "actions", status: "Envisagé · dès 2027", image: "drapeaux",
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
    path: "/actions/sport-feminin-sante/", nav: "actions", status: "En préparation", image: "gaby-vallee",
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

  // ================================================================ AGENDA
  {
    path: "/agenda/", nav: "agenda",
    crumb: ["Agenda"],
    title: "La prochaine rencontre est devant toi",
    lead: "Une sortie, un stage, une projection : trouve l’occasion de faire le premier pas.",
    sections: [
      { kind: "agenda", id: "liste", view: "list",
        empty: "Notre programme se prépare. En attendant sa publication, retrouve les nouvelles du collectif sur Instagram ou écris-nous pour nous faire part de tes envies." },
      { kind: "rows", items: [
        { h: "Un run par mois", p: "En 2027, un run thématique par mois, le dimanche, chacun avec son objectif : découvrir le trail, travailler ses appuis, gagner en confiance en descente, en montée ou en endurance. Les lieux marqués « à confirmer » seront précisés ici et sur Instagram." },
        { h: "Trouve le rendez-vous qui te ressemble", p: "L’Agenda rassemble les prochaines occasions de découvrir WBS, de pratiquer et de participer à ses actions. Chaque événement précise son public et ses conditions de participation." },
        { h: "Avant de nous rejoindre", p: "Consulte la date, le lieu, le niveau éventuel, le matériel et les modalités d’inscription. Tu as une question ? Contacte-nous avant de réserver ta place." },
      ] },
    ],
    cta: { buttons: [{ label: "Suivre @womenbeyondsummits", href: INSTAGRAM, ext: true }, { label: "Joindre WBS", href: L.contact, ghost: true }] },
  },

  // ================================================================ JOURNAL
  {
    path: "/journal/", nav: "journal", image: "pancarte",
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
    path: "/journal/documentaire/", nav: "journal", status: "En cours", image: "trio",
    crumb: ["Le journal WBS", "Documentaire"],
    title: "Mercantour, autrement",
    lead: "Oser. Se dépasser. Transmettre.",
    sections: [
      { kind: "rows", items: [
        { h: "Une aventure humaine en montagne", p: "Le documentaire de Delphine Danielou prolonge le projet Mercantour 2026. Il raconte une aventure féminine et collective dans les paysages du Mercantour et des Alpes du Sud." },
        { h: "Le regard de Delphine Danielou", p: "Photographe et vidéaste, Delphine a suivi toute la traversée. Le documentaire Mercantour, autrement est en cours de préparation. En attendant, tu peux découvrir son travail avec « Pisse debout ! », un autre de ses films." },
        { h: "Du terrain à la rencontre", p: "Nous souhaitons faire vivre le film à travers des projections et des échanges autour du sport féminin, des territoires et de notre relation à la montagne." },
        { h: "Suivre le projet", p: "Les nouvelles du documentaire, les extraits disponibles et les dates de projection seront partagés ici et dans l’Agenda. Tu souhaites accueillir une projection-débat ? Écris-nous." },
      ] },
      { kind: "video", vimeo: TEASER_VIMEO, videoTitle: "Teaser de « Pisse debout ! », un autre documentaire de Delphine Danielou",
        kicker: "Un autre film de Delphine", title: "« Pisse debout ! » — teaser",
        lead: "Attention : ce teaser n’est pas celui du documentaire sur la GTM. C’est celui de « Pisse debout ! », un autre documentaire réalisé par Delphine Danielou, la vidéaste qui a suivi la traversée.",
        buttons: [{ label: "Delphine Danielou sur Instagram", href: DELPHINE_INSTA, ext: true }] },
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
      { kind: "award", kicker: "Trail Running Awards 2026", title: "WBS est candidate au Prix de l’impact positif",
        p: [
          "Les Trail Running Awards sont une soirée annuelle, organisée par Mile & Stone, qui récompense les personnes et les structures qui font avancer le trail running : performance, innovation et engagement pour la communauté.",
          "Women Beyond Summits y est candidate dans la catégorie Prix de l’impact positif, pour la Grande Traversée du Mercantour de Gabriela : la première référence féminine supported sur l’itinéraire, portée par une équipe de pacers, d’assistance et de refuges, et le point de départ d’actions pour donner à d’autres femmes la confiance d’oser.",
        ],
        image: "trio", caption: "Fanny, Gabriela et Mathilde, le bureau de WBS",
        buttons: [{ label: "Voir notre candidature", href: TRA_URL, ext: true, light: true }] },
      { kind: "press", title: "Revue de presse" },
    ],
    cta: { buttons: [{ label: "Suivre les actualités", href: INSTAGRAM, ext: true }, { label: "Contacter WBS", href: c("presse"), ghost: true }] },
  },



  // ================================================================ CONTACT
  {
    path: "/contact/", nav: "contact",
    crumb: ["Joindre WBS"],
    metaTitle: "Joindre WBS — Women Beyond Summits",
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
  <p>Contact : <a href="/contact/">page Joindre WBS</a></p>
  <h2>Hébergement</h2>
  <p>Cloudflare, Inc. — 101 Townsend St, San Francisco, CA 94107, États-Unis — cloudflare.com</p>
  <h2>Propriété intellectuelle</h2>
  <p>Les textes, photos, logos et visuels de ce site appartiennent à Women Beyond Summits ou à leurs auteurs. Toute reproduction sans autorisation est interdite.</p>
  <h2>Crédits photos</h2>
  <p>Photographies de la Grande Traversée du Mercantour 2026 : © Delphine Danielou. Toute reproduction ou réutilisation nécessite l’accord de la photographe.</p>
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
  <p>Le site ne dépose aucun cookie de suivi ni de mesure d’audience et ne contient aucun formulaire. Si tu nous écris par e-mail, ton message sert uniquement à te répondre.</p>
  <h2>Prestataires</h2>
  <p>Hébergement : Cloudflare. Les polices de caractères sont chargées depuis Google Fonts, ce qui transmet ton adresse IP à Google lors de l’affichage des pages. La vidéo du teaser est hébergée par Vimeo et chargée en mode « ne pas suivre ».</p>
  <h2>Tes droits</h2>
  <p>Tu disposes d’un droit d’accès, de rectification, d’effacement et d’opposition sur tes données. Pour l’exercer, écris-nous via le <a href="/contact/">page Joindre WBS</a>. Tu peux aussi saisir la CNIL (cnil.fr).</p>
</div>` }],
  },
];

// ---------------------------------------------------------------- Partenaires
// Ajouter un partenaire : { nom, group: "durable" | "projet", logo: "/img/partenaires/xxx.svg", url, contribution }
// (uniquement avec logo autorisé)
export const PARTNERS = [
  { nom: "Wise", group: "durable", contribution: "Gabriela, notre présidente, est ambassadrice de la marque." },
  { nom: "Golum", group: "durable", contribution: "Gabriela, notre présidente, est ambassadrice de la marque." },
  { nom: "Maurten", group: "durable", contribution: "20 % de réduction pour les membres de WBS jusqu’en juin 2027." },
  { nom: "Refuge Dahu", group: "durable", contribution: "Beppe et Giorgia ont soutenu la Grande Traversée du Mercantour (nourriture et vêtements), Beppe en tant que pacer. Futur lieu de nos stages." },
];
