export const analysisCategories = ['Biochimie', 'Immunologie', 'Analyses délocalisées'];

export const analyses = [
  // Biochimie
  { name: 'Glycémie à jeun', category: 'Biochimie', sample: 'Sang — tube fluoré', delay: 'Jour même', requirement: 'À jeun 12 h' },
  { name: 'Hémoglobine glyquée (HbA1c)', category: 'Biochimie', sample: 'Sang — EDTA', delay: '24 h', requirement: 'Sans condition' },
  { name: 'Bilan lipidique complet', category: 'Biochimie', sample: 'Sérum', delay: 'Jour même', requirement: 'À jeun 12 h' },
  { name: 'Cholestérol total', category: 'Biochimie', sample: 'Sérum', delay: 'Jour même', requirement: 'À jeun 12 h' },
  { name: 'Triglycérides', category: 'Biochimie', sample: 'Sérum', delay: 'Jour même', requirement: 'À jeun 12 h' },
  { name: 'Créatinine', category: 'Biochimie', sample: 'Sérum', delay: 'Jour même', requirement: 'Sans condition' },
  { name: 'Urée', category: 'Biochimie', sample: 'Sérum', delay: 'Jour même', requirement: 'Sans condition' },
  { name: 'Ionogramme sanguin', category: 'Biochimie', sample: 'Sérum', delay: 'Jour même', requirement: 'Sans condition' },
  { name: 'Transaminases (ASAT / ALAT)', category: 'Biochimie', sample: 'Sérum', delay: 'Jour même', requirement: 'Sans condition' },
  { name: 'Gamma-GT', category: 'Biochimie', sample: 'Sérum', delay: 'Jour même', requirement: 'Sans condition' },
  { name: 'Bilirubine totale et conjuguée', category: 'Biochimie', sample: 'Sérum', delay: 'Jour même', requirement: 'À jeun 12 h' },
  { name: 'Protéine C réactive (CRP)', category: 'Biochimie', sample: 'Sérum', delay: 'Jour même', requirement: 'Sans condition' },
  { name: 'Ferritine', category: 'Biochimie', sample: 'Sérum', delay: '24 h', requirement: 'Sans condition' },
  { name: 'Fer sérique et coefficient de saturation', category: 'Biochimie', sample: 'Sérum', delay: '24 h', requirement: 'Prélèvement le matin' },
  { name: 'Calcium, phosphore, magnésium', category: 'Biochimie', sample: 'Sérum', delay: 'Jour même', requirement: 'Sans condition' },
  { name: 'Protéines totales et albuminémie', category: 'Biochimie', sample: 'Sérum', delay: 'Jour même', requirement: 'Sans condition' },
  { name: 'TSH', category: 'Biochimie', sample: 'Sérum', delay: '24 h', requirement: 'Sans condition' },
  { name: 'Ionogramme urinaire', category: 'Biochimie', sample: 'Urines — recueil 24 h', delay: '24 h', requirement: 'Recueil sur 24 h' },

  // Immunologie
  { name: 'Sérologie hépatite B (Ag HBs, Ac anti-HBs)', category: 'Immunologie', sample: 'Sérum', delay: '48 h', requirement: 'Sans condition' },
  { name: 'Sérologie hépatite C', category: 'Immunologie', sample: 'Sérum', delay: '48 h', requirement: 'Sans condition' },
  { name: 'Sérologie VIH', category: 'Immunologie', sample: 'Sérum', delay: '48 h', requirement: 'Sans condition' },
  { name: 'Sérologie syphilis (TPHA / VDRL)', category: 'Immunologie', sample: 'Sérum', delay: '48 h', requirement: 'Sans condition' },
  { name: 'Toxoplasmose (IgG / IgM)', category: 'Immunologie', sample: 'Sérum', delay: '48 h', requirement: 'Sans condition' },
  { name: 'Rubéole (IgG / IgM)', category: 'Immunologie', sample: 'Sérum', delay: '48 h', requirement: 'Sans condition' },
  { name: 'Cytomégalovirus (IgG / IgM)', category: 'Immunologie', sample: 'Sérum', delay: '48 h', requirement: 'Sans condition' },
  { name: 'Anticorps anti-nucléaires (AAN)', category: 'Immunologie', sample: 'Sérum', delay: '48 h', requirement: 'Sans condition' },
  { name: 'Anticorps anti-CCP', category: 'Immunologie', sample: 'Sérum', delay: '48 h', requirement: 'Sans condition' },
  { name: 'Anticorps anti-transglutaminase (IgA)', category: 'Immunologie', sample: 'Sérum', delay: '48 h', requirement: 'Sans condition' },
  { name: 'IgE totales', category: 'Immunologie', sample: 'Sérum', delay: '24 h', requirement: 'Sans condition' },
  { name: 'Allergènes spécifiques (IgE)', category: 'Immunologie', sample: 'Sérum', delay: '48 h', requirement: 'Sans condition' },
  { name: 'Complément C3 / C4', category: 'Immunologie', sample: 'Sérum', delay: '48 h', requirement: 'Sans condition' },
  { name: 'Électrophorèse des protéines sériques', category: 'Immunologie', sample: 'Sérum', delay: '72 h', requirement: 'Sans condition' },

  // Analyses délocalisées
  { name: 'Vitamine D (25-OH)', category: 'Analyses délocalisées', sample: 'Sérum', delay: '3 à 5 jours', requirement: 'Sans condition' },
  { name: 'Vitamine B12 et folates', category: 'Analyses délocalisées', sample: 'Sérum', delay: '3 à 5 jours', requirement: 'À jeun 12 h' },
  { name: 'Bilan hormonal féminin (FSH, LH, œstradiol)', category: 'Analyses délocalisées', sample: 'Sérum', delay: '3 à 5 jours', requirement: 'Selon le cycle' },
  { name: 'Marqueurs tumoraux (PSA, CA 125)', category: 'Analyses délocalisées', sample: 'Sérum', delay: '3 à 5 jours', requirement: 'Sans condition' },
  { name: 'Sérologie de Lyme', category: 'Analyses délocalisées', sample: 'Sérum', delay: '3 à 5 jours', requirement: 'Sans condition' },
  { name: 'Bilan thyroïdien complet (T3, T4 libres)', category: 'Analyses délocalisées', sample: 'Sérum', delay: '3 à 5 jours', requirement: 'Sans condition' },
  { name: 'Bilan martial complet (transferrine, récepteur soluble)', category: 'Analyses délocalisées', sample: 'Sérum', delay: '3 à 5 jours', requirement: 'Prélèvement le matin' },
  { name: 'Dosage de médicaments (immunosuppresseurs)', category: 'Analyses délocalisées', sample: 'Sang — EDTA', delay: '3 à 5 jours', requirement: 'Horaire de prise précisé' },
];