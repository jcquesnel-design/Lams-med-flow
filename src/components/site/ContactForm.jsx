import { useState } from 'react';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { validateContact } from '@/lib/validation';

const profiles = [
  { value: 'patient', label: 'Patient' },
  { value: 'professionnel', label: 'Professionnel de santé' },
  { value: 'etablissement', label: 'Structure (EHPAD, clinique…)' },
];

const emptyForm = { full_name: '', email: '', phone: '', profile: 'patient', subject: '', message: '' };

function FieldError({ message }) {
  if (!message) return null;
  return <p className="mt-1.5 text-[12px] text-destructive">{message}</p>;
}

export default function ContactForm({ defaultProfile = 'patient' }) {
  const initialForm = { ...emptyForm, profile: defaultProfile };
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [touched, setTouched] = useState({});

  const errors = validateContact(form);
  const shownError = (key) => (touched[key] ? errors[key] : '');

  const update = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));
  const markTouched = (key) => () => setTouched((prev) => ({ ...prev, [key]: true }));

  const fieldClass = (key) => `field mt-1.5${shownError(key) ? ' border-destructive' : ''}`;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setTouched({ full_name: true, email: true, phone: true, message: true });
    setError('');

    if (Object.keys(errors).length > 0) {
      setError('Merci de corriger les champs indiqués avant l’envoi.');
      return;
    }

    setStatus('sending');
    try {
      await base44.entities.ContactMessage.create(form);
      setForm(initialForm);
      setTouched({});
      setStatus('sent');
    } catch (err) {
      setStatus('idle');
      setError('L’envoi n’a pas abouti. Merci de réessayer ou de nous appeler.');
    }
  };

  if (status === 'sent') {
    return (
      <div className="mt-7 rounded-2xl border border-primary/20 bg-secondary/60 px-6 py-8 text-center">
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="h-5 w-5" />
        </span>
        <p className="mt-4 font-display text-xl text-foreground">Message envoyé</p>
        <p className="mx-auto mt-2 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
          Merci, notre secrétariat vous répond dans les meilleurs délais.
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="btn-ghost mt-6 px-5 py-3 text-[13px]">
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="full_name" className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Nom
          </label>
          <input
            id="full_name"
            value={form.full_name}
            onChange={update('full_name')}
            onBlur={markTouched('full_name')}
            aria-invalid={Boolean(shownError('full_name'))}
            placeholder="Votre nom"
            className={fieldClass('full_name')}
          />
          <FieldError message={shownError('full_name')} />
        </div>
        <div>
          <label htmlFor="email" className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            E-mail
          </label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={update('email')}
            onBlur={markTouched('email')}
            aria-invalid={Boolean(shownError('email'))}
            placeholder="vous@exemple.fr"
            className={fieldClass('email')}
          />
          <FieldError message={shownError('email')} />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Téléphone
          </label>
          <input
            id="phone"
            value={form.phone}
            onChange={update('phone')}
            onBlur={markTouched('phone')}
            aria-invalid={Boolean(shownError('phone'))}
            placeholder="Facultatif"
            className={fieldClass('phone')}
          />
          <FieldError message={shownError('phone')} />
        </div>
        <div>
          <label htmlFor="profile" className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Vous êtes
          </label>
          <select id="profile" value={form.profile} onChange={update('profile')} className="field mt-1.5">
            {profiles.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          Objet
        </label>
        <input
          id="subject"
          value={form.subject}
          onChange={update('subject')}
          placeholder="Renseignement, partenariat…"
          className="field mt-1.5"
        />
      </div>

      <div>
        <label htmlFor="message" className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          value={form.message}
          onChange={update('message')}
          onBlur={markTouched('message')}
          aria-invalid={Boolean(shownError('message'))}
          placeholder="Votre demande"
          className={`${fieldClass('message')} resize-none`}
        />
        <FieldError message={shownError('message')} />
      </div>

      {error ? <p className="text-[12.5px] text-destructive">{error}</p> : null}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="btn-primary min-h-11 w-full justify-center disabled:opacity-70"
      >
        {status === 'sending' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Envoi en cours
          </>
        ) : (
          <>
            Envoyer le message <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}