import { useEffect, useState } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import { appointmentReasons } from '@/data/schedule';
import { validateAppointment } from '@/lib/validation';
import DocumentsConfirmDialog from './DocumentsConfirmDialog';

const emptyForm = {
  full_name: '',
  email: '',
  phone: '',
  patient_type: '',
  reason: 'prise-de-sang',
  analyses: '',
  notes: '',
};

function FieldError({ message }) {
  if (!message) return null;
  return <p className="mt-1.5 text-[12px] text-destructive">{message}</p>;
}

export default function BookingForm({ onSubmit, submitting, selectedDate, selectedTime, resetSignal = 0 }) {
  const [form, setForm] = useState(emptyForm);
  const [touched, setTouched] = useState({});
  const [pending, setPending] = useState(null);

  const errors = validateAppointment(form);
  const shownError = (key) => (touched[key] ? errors[key] : '');
  const fieldClass = (key) => `field mt-1.5${shownError(key) ? ' border-destructive' : ''}`;

  const update = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));
  const markTouched = (key) => () => setTouched((prev) => ({ ...prev, [key]: true }));

  useEffect(() => {
    if (resetSignal > 0) {
      setForm(emptyForm);
      setTouched({});
      setPending(null);
    }
  }, [resetSignal]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setTouched({ full_name: true, email: true, phone: true, patient_type: true });
    if (Object.keys(errors).length > 0) return;
    setPending(form);
  };

  const confirmDocuments = () => {
    const values = pending;
    setPending(null);
    if (values) onSubmit(values);
  };

  const ready = Boolean(selectedDate && selectedTime);

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <div>
        <label htmlFor="full_name" className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          Nom complet
        </label>
        <input
          id="full_name"
          value={form.full_name}
          onChange={update('full_name')}
          onBlur={markTouched('full_name')}
          aria-invalid={Boolean(shownError('full_name'))}
          placeholder="Prénom et nom"
          className={fieldClass('full_name')}
        />
        <FieldError message={shownError('full_name')} />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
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
      </div>

      <div>
        <p id="patient_type-label" className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          Êtes-vous déjà patient du laboratoire ?
        </p>
        <div role="radiogroup" aria-labelledby="patient_type-label" className="mt-1.5 grid grid-cols-2 gap-2">
          {[
            { value: 'connu', label: 'Oui' },
            { value: 'nouveau', label: 'Non' },
          ].map((option) => (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={form.patient_type === option.value}
              onClick={() => {
                setForm((prev) => ({ ...prev, patient_type: option.value }));
                setTouched((prev) => ({ ...prev, patient_type: true }));
              }}
              className={`min-h-11 rounded-xl border text-[13px] transition-colors ${
                form.patient_type === option.value
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-foreground hover:border-primary/40 hover:bg-secondary/60'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        <FieldError message={shownError('patient_type')} />
      </div>

      <div>
        <label htmlFor="reason" className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          Motif
        </label>
        <select id="reason" value={form.reason} onChange={update('reason')} className="field mt-1.5">
          {appointmentReasons.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="analyses" className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          Analyses à réaliser
        </label>
        <input
          id="analyses"
          value={form.analyses}
          onChange={update('analyses')}
          placeholder="Ex. bilan lipidique, TSH, fer… (facultatif)"
          className="field mt-1.5"
        />
      </div>

      <div>
        <label htmlFor="notes" className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          Précisions
        </label>
        <textarea
          id="notes"
          rows={3}
          value={form.notes}
          onChange={update('notes')}
          placeholder="Analyse concernée, mobilité, information utile…"
          className="field mt-1.5 resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={!ready || submitting}
        className="btn-primary min-h-11 w-full justify-center disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Enregistrement
          </>
        ) : (
          <>
            Confirmer le rendez-vous <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
      {!ready ? (
        <p className="text-center text-[11.5px] text-muted-foreground">Sélectionnez d’abord un jour et un créneau.</p>
      ) : null}

      <DocumentsConfirmDialog
        open={Boolean(pending)}
        onClose={() => setPending(null)}
        onConfirm={confirmDocuments}
      />
    </form>
  );
}