export const logo =
  `${import.meta.env.BASE_URL}images/logo-lams.svg`;

export const images = {
  hero: `${import.meta.env.BASE_URL}images/hero.jpg`,
  technician: `${import.meta.env.BASE_URL}images/technician.jpg`,
  tubes: `${import.meta.env.BASE_URL}images/tubes.jpg`,
  analyzer: `${import.meta.env.BASE_URL}images/analyzer.jpg`,
  waiting: `${import.meta.env.BASE_URL}images/waiting.jpg`,
};

export const navigation = [
  { label: 'Le laboratoire', to: '/' },
  { label: 'Spécialités', to: '/specialites' },
  { label: 'Analyses', to: '/analyses' },
  { label: 'Espace patient', to: '/espace-patient' },
  { label: 'Professionnels', to: '/professionnels' },
  { label: 'Infos pratiques', to: '/informations-pratiques' },
];

export const menuGroups = [
  {
    title: 'Patients',
    links: [
      { label: 'Espace patient', to: '/espace-patient' },
      { label: 'Préparer mon analyse', to: '/preparer-mon-analyse' },
      { label: 'Prendre rendez-vous', to: '/rendez-vous' },
      { label: 'Consulter mes résultats', to: '/resultats' },
      { label: 'Questions fréquentes', to: '/faq' },
    ],
  },
  {
    title: 'Professionnels & structures',
    links: [
      { label: 'Professionnels de santé', to: '/professionnels' },
      { label: 'EHPAD & laboratoires', to: '/etablissements' },
      { label: 'Catalogue des analyses', to: '/analyses' },
    ],
  },
  {
    title: 'Le laboratoire',
    links: [
      { label: 'Accueil', to: '/' },
      { label: 'Spécialités', to: '/specialites' },
      { label: 'Plateau technique', to: '/plateau-technique' },
      { label: 'Qualité & équipe', to: '/qualite-equipe' },
      { label: 'Informations pratiques', to: '/informations-pratiques' },
      { label: 'Conseils santé', to: '/sante' },
      { label: 'Contact', to: '/contact' },
    ],
  },
];

export const labFacts = [
  { label: 'Implantation', value: 'Toulouse', detail: 'Un seul laboratoire' },
  { label: 'Spécialités', value: 'Biochimie', detail: 'et immunologie' },
  { label: 'Prise en charge', value: 'Sur place', detail: 'Du prélèvement au résultat' },
  { label: 'Partenaires', value: 'Structures', detail: 'de santé et laboratoires' },
];

export const specialities = [
  {
    number: '01',
    title: 'Biochimie',
    description:
      'Nous analysons sur place le sang et les urines pour explorer les grandes fonctions de l’organisme.',
    items: [
      'Glycémie et hémoglobine glyquée (HbA1c)',
      'Bilan lipidique et risque cardiovasculaire',
      'Fonction rénale : créatinine, urée',
      'Fonction hépatique : transaminases, gamma-GT, bilirubine',
      'Ionogramme, calcium, phosphore, magnésium',
      'Protéines, albumine, CRP, ferritine',
      'TSH (thyroïde)',
    ],
  },
  {
    number: '02',
    title: 'Immunologie',
    description:
      'Nous recherchons et suivons sur place les réponses immunitaires, infectieuses, allergiques et auto-immunes.',
    items: [
      'Sérologies infectieuses : hépatites, VIH, toxoplasmose, rubéole',
      'Auto-immunité : anticorps antinucléaires, anti-CCP, anti-transglutaminase',
      'Allergies : IgE totales et allergènes spécifiques',
      'Complément C3 / C4',
      'Électrophorèse des protéines',
    ],
  },
  {
    number: '03',
    title: 'Examens confiés à un partenaire',
    description:
      'Les examens que nous ne réalisons pas sur place, comme la microbiologie, l’hématologie ou la biologie moléculaire, sont confiés à un laboratoire partenaire.',
    items: [
      'Réception et contrôle des échantillons',
      'Conditionnement et traçabilité',
      'Transmission sécurisée au partenaire',
      'Retour et rendu des résultats',
    ],
  },
];

export const journey = [
  {
    step: '01',
    title: 'Accueil',
    text: 'Enregistrement de la demande et vérification de la prescription, en lien avec le professionnel de santé.',
  },
  {
    step: '02',
    title: 'Prélèvement',
    text: 'Réalisé sur place par nos équipes, dans le respect des bonnes pratiques préanalytiques.',
  },
  {
    step: '03',
    title: 'Préparation & analyse',
    text: 'Les échantillons sont préparés dans notre laboratoire puis analysés selon nos procédures.',
  },
  {
    step: '04',
    title: 'Rendu des résultats',
    text: 'Résultats validés et transmis au patient ainsi qu’au prescripteur, dans les délais annoncés.',
  },
];

export const partners = [
  { title: 'EHPAD', text: 'Prélèvements réguliers et suivi biologique des résidents.' },
  { title: 'Cliniques privées', text: 'Un circuit d’analyses coordonné avec les équipes soignantes.' },
  { title: 'Laboratoires partenaires', text: 'Les examens que nous ne réalisons pas sur place leur sont confiés.' },
  { title: 'Structures de santé', text: 'Accompagnement des structures et des professionnels de santé.' },
];

export const qualityPoints = [
  'Organisation documentée et procédures de travail définies',
  'Traçabilité complète des échantillons, de la réception au résultat',
  'Circuit préanalytique tracé et sécurisé, conditions de conservation contrôlées',
  'Démarche d’amélioration continue, portée par le manuel qualité',
];

export const contact = {
  addressLine1: 'Laboratoire LAMS',
  addressLine2: 'Toulouse, Haute-Garonne',
  street: '14 avenue de Toulouse',
  postalCode: '31000',
  city: 'Toulouse',
  mapEmbed:
    'https://www.openstreetmap.org/export/embed.html?bbox=1.4250%2C43.5900%2C1.4650%2C43.6150&layer=mapnik&marker=43.6028%2C1.4442',
  mapLink: 'https://www.openstreetmap.org/?mlat=43.6028&mlon=1.4442#map=15/43.6028/1.4442',
  transport:
    'En métro, en bus ou en voiture, le laboratoire est facilement accessible depuis le centre de Toulouse.',
  phone: '05 36 49 00 00',
  phoneHref: '+33536490000',
  email: 'lams.analyse31@gmail.com',
  samplingHours: [
    { day: 'Lundi — Vendredi', time: '7h30 – 18h30' },
    { day: 'Samedi', time: '8h00 – 12h00' },
    { day: 'Dimanche', time: 'Fermé' },
  ],
  hours: [
    { day: 'Lundi — Vendredi', time: '7h30 – 19h00' },
    { day: 'Samedi', time: '8h00 – 12h30' },
    { day: 'Dimanche', time: 'Fermé' },
  ],
};