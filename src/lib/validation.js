const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const phonePattern = /^[0-9+\s().-]{6,20}$/;

export function validateContact(form) {
  const errors = {};

  if (form.full_name.trim().length < 2) {
    errors.full_name = 'Indiquez votre nom (2 caractères minimum).';
  }
  if (!form.email.trim()) {
    errors.email = 'Indiquez votre adresse e-mail.';
  } else if (!emailPattern.test(form.email.trim())) {
    errors.email = 'Adresse e-mail invalide (exemple : nom@domaine.fr).';
  }
  if (form.phone.trim() && !phonePattern.test(form.phone.trim())) {
    errors.phone = 'Numéro de téléphone invalide (chiffres, espaces, + et tirets).';
  }
  if (form.message.trim().length < 10) {
    errors.message = 'Décrivez votre demande en quelques mots (10 caractères minimum).';
  }

  return errors;
}

export function validateAppointment(form) {
  const errors = {};

  if (!form.patient_type) {
    errors.patient_type = 'Indiquez si vous êtes déjà patient du laboratoire.';
  }
  if (form.full_name.trim().length < 2) {
    errors.full_name = 'Indiquez votre prénom et votre nom.';
  }
  if (!form.email.trim()) {
    errors.email = 'Indiquez votre adresse e-mail pour la confirmation.';
  } else if (!emailPattern.test(form.email.trim())) {
    errors.email = 'Adresse e-mail invalide (exemple : nom@domaine.fr).';
  }
  if (form.phone.trim() && !phonePattern.test(form.phone.trim())) {
    errors.phone = 'Numéro de téléphone invalide (chiffres, espaces, + et tirets).';
  }

  return errors;
}