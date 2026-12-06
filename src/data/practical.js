export const accessOptions = [
  {
    id: 'metro',
    title: 'Métro',
    text: 'Ligne B, station Compans-Caffarelli, à quelques minutes à pied.',
  },
  {
    id: 'bus',
    title: 'Bus',
    text: 'Lignes 14 et 45, arrêt à proximité du laboratoire.',
  },
  {
    id: 'voiture',
    title: 'En voiture',
    text: 'Un parking public se trouve à proximité. Stationnement payant dans la rue.',
  },
];

export const resultDelays = [
  {
    label: 'Biochimie courante',
    delay: 'Jour même',
    detail: 'Pour les prélèvements réalisés le matin : résultats validés en fin de journée.',
  },
  {
    label: 'Analyses spécialisées',
    delay: '24 h',
    detail: 'HbA1c, TSH, ferritine, IgE totales, électrophorèse des protéines.',
  },
  {
    label: 'Immunologie',
    delay: '48 h',
    detail: 'Sérologies, auto-anticorps, allergènes spécifiques, complément C3 / C4.',
  },
  {
    label: 'Analyses confiées à un partenaire',
    delay: '3 à 5 jours',
    detail: 'Vitamines, bilan hormonal complet, marqueurs tumoraux, sérologie de Lyme.',
  },
];

export const documents = [
  {
    title: 'Ordonnance',
    text: 'La prescription de votre médecin, en original, pour les analyses prises en charge par l’Assurance Maladie.',
  },
  {
    title: 'Carte Vitale',
    text: 'À jour, pour l’enregistrement de votre dossier et la prise en charge de l’examen.',
  },
  {
    title: 'Carte de mutuelle',
    text: 'Utile si vous souhaitez le tiers payant sur la part complémentaire de la prise en charge.',
  },
];

export const fastingCases = [
  {
    title: 'À jeun 12 heures',
    detail: 'Ni aliment ni boisson sucrée pendant 12 heures. L’eau reste autorisée, ainsi que les traitements habituels sauf indication contraire du médecin.',
    examples: 'Glycémie, bilan lipidique, triglycérides, bilirubine, vitamine B12 et folates.',
  },
  {
    title: 'Prélèvement le matin',
    detail: 'Aucun jeûne imposé, mais le prélèvement doit être réalisé en matinée pour respecter les variations biologiques de la journée.',
    examples: 'Fer sérique, coefficient de saturation, bilan martial complet.',
  },
  {
    title: 'Sans condition particulière',
    detail: 'Vous pouvez venir à tout moment de l’ouverture, sans préparation spécifique.',
    examples: 'CRP, créatinine, ionogramme, transaminases, TSH, sérologies.',
  },
  {
    title: 'Recueil particulier',
    detail: 'Certains examens demandent un recueil d’urines sur une durée définie. Les consignes vous sont remises au laboratoire.',
    examples: 'Ionogramme urinaire avec recueil sur 24 heures.',
  },
];

export const samplingDuration = [
  { label: 'Prélèvement sanguin', value: '5 à 10 minutes' },
  { label: 'Passage complet sur place', value: '20 à 30 minutes' },
];