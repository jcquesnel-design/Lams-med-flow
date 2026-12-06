import { appointmentDocuments } from './DocumentsReminder';

export default function DocumentsConfirmDialog({ open, onClose, onConfirm }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 px-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="documents-confirm-title"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 text-center shadow-xl"
      >
        <p id="documents-confirm-title" className="font-display text-xl text-foreground">
          Avant de confirmer
        </p>
        <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
          Pensez à apporter le jour du rendez-vous :
        </p>
        <ul className="mt-4 space-y-2 rounded-xl bg-accent/50 px-4 py-3 text-left">
          {appointmentDocuments.map(({ short, icon: Icon }) => (
            <li key={short} className="flex items-center gap-2.5 text-[16px] text-foreground">
              <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              {short}
            </li>
          ))}
        </ul>
        <button type="button" onClick={onConfirm} className="btn-primary mt-5 min-h-11 w-full justify-center">
          J’ai compris
        </button>
      </div>
    </div>
  );
}