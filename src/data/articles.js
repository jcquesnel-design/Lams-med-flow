export const articles = [
  {
    slug: 'bilan-lipidique',
    theme: 'Biochimie',
    reading: '3 min',
    title: 'À quoi sert un bilan lipidique ?',
    excerpt:
      'Cholestérol total, HDL, LDL et triglycérides : ce que mesure cet examen courant et pourquoi il est prescrit.',
    sections: [
      {
        heading: 'Ce que mesure le bilan',
        paragraphs: [
          'Le bilan lipidique dose le cholestérol total, le cholestérol HDL, le cholestérol LDL et les triglycérides présents dans le sang. Ces paramètres sont analysés ensemble, jamais isolément.',
          'Le médecin les interprète avec d’autres éléments : âge, tabac, tension artérielle, diabète, antécédents familiaux. Un même chiffre peut donc avoir une signification différente d’une personne à l’autre.',
        ],
      },
      {
        heading: 'Faut-il être à jeun ?',
        paragraphs: [
          'Un jeûne de 12 heures est demandé pour un bilan lipidique complet, l’eau restant autorisée. Les triglycérides sont particulièrement sensibles au contenu du dernier repas.',
          'Si le prélèvement est réalisé sans jeûne, le laboratoire le signale au prescripteur afin que l’interprétation en tienne compte.',
        ],
      },
      {
        heading: 'Et après le résultat ?',
        paragraphs: [
          'Un résultat situé hors des valeurs de référence ne signifie pas à lui seul une maladie : il oriente la discussion avec votre médecin, qui décide d’un suivi ou d’examens complémentaires.',
        ],
      },
    ],
  },
  {
    slug: 'immunologie',
    theme: 'Immunologie',
    reading: '3 min',
    title: 'Que mesure l’immunologie ?',
    excerpt:
      'Sérologies, auto-anticorps, immunoglobulines : comment le laboratoire explore le système immunitaire.',
    sections: [
      {
        heading: 'Explorer les défenses de l’organisme',
        paragraphs: [
          'L’immunologie étudie la réponse du système immunitaire. Elle regroupe notamment les sérologies, qui recherchent des anticorps dirigés contre un agent infectieux, les auto-anticorps, les immunoglobulines et les marqueurs d’allergie.',
          'Ces examens permettent de documenter un contact avec un virus ou une bactérie, de suivre une immunité ou d’explorer une réaction inflammatoire.',
        ],
      },
      {
        heading: 'Une simple prise de sang',
        paragraphs: [
          'La majorité des examens d’immunologie sont réalisés à partir d’un prélèvement sanguin, sans préparation particulière. Certains dosages demandent un prélèvement le matin ou un délai précis après une infection.',
        ],
      },
      {
        heading: 'Interpréter avec prudence',
        paragraphs: [
          'La présence d’IgG traduit souvent un contact ancien avec un agent infectieux, tandis que les IgM sont plutôt associées à une réponse récente. Un résultat isolé ne suffit pas : il se lit avec le contexte clinique et le médecin prescripteur.',
        ],
      },
    ],
  },
  {
    slug: 'preparer-prise-de-sang',
    theme: 'Parcours patient',
    reading: '3 min',
    title: 'Comment se préparer à une prise de sang',
    excerpt:
      'Jeûne, hydratation, documents à apporter : les bons réflexes avant un prélèvement sanguin.',
    sections: [
      {
        heading: 'Avant le prélèvement',
        paragraphs: [
          'Respectez le jeûne indiqué sur votre ordonnance, buvez de l’eau normalement et évitez l’alcool ainsi qu’un effort physique intense dans les heures qui précèdent.',
          'Signalez au laboratoire vos traitements en cours, notamment les anticoagulants, ainsi qu’une éventuelle difficulté de prélèvement connue.',
        ],
      },
      {
        heading: 'Les documents à apporter',
        paragraphs: [
          'Prévoyez votre ordonnance, votre carte Vitale, votre carte de mutuelle si vous souhaitez le tiers payant et une pièce d’identité. Ces documents permettent d’enregistrer votre dossier sans erreur.',
        ],
      },
      {
        heading: 'Pendant et après',
        paragraphs: [
          'Le prélèvement dure en général quelques minutes. Après la ponction, comprimez le point de prélèvement quelques instants : un petit hématome peut apparaître, sans gravité dans la majorité des cas.',
        ],
      },
    ],
  },
  {
    slug: 'delais-resultats',
    theme: 'Parcours patient',
    reading: '2 min',
    title: 'Pourquoi les résultats n’arrivent pas tous en même temps',
    excerpt:
      'Toutes les analyses ne suivent pas le même circuit. Explication des délais annoncés au laboratoire.',
    sections: [
      {
        heading: 'Des circuits différents',
        paragraphs: [
          'La biochimie courante est réalisée sur place et rendue le jour même pour les prélèvements du matin. L’immunologie demande souvent 48 heures, car les techniques nécessitent plusieurs étapes.',
          'Les analyses qui ne relèvent pas de nos spécialités sont transmises à un laboratoire partenaire : le délai est alors de 3 à 5 jours ouvrés.',
        ],
      },
      {
        heading: 'Le rôle de la validation',
        paragraphs: [
          'Avant diffusion, chaque résultat est contrôlé et validé par un biologiste. Cette étape garantit la cohérence du résultat avec les autres paramètres du dossier.',
        ],
      },
      {
        heading: 'Le délai annoncé reste indicatif',
        paragraphs: [
          'Un contrôle de qualité, un prélèvement à refaire ou un afflux d’activité peuvent allonger le délai. En cas de doute, le secrétariat peut vous indiquer où en est votre dossier.',
        ],
      },
    ],
  },
];

export function getArticle(slug) {
  return articles.find((article) => article.slug === slug);
}