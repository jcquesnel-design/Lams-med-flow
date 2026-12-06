import { CreditCard, ShieldCheck, FileText } from 'lucide-react';

export const appointmentDocuments = [
  { label: 'Votre carte Vitale', short: 'Carte Vitale', icon: CreditCard },
  { label: 'Votre carte de mutuelle', short: 'Carte de mutuelle', icon: ShieldCheck },
  { label: 'Votre ordonnance', short: 'Ordonnance', icon: FileText },
];

export default function DocumentsReminder() {
  return (
    <div className="mt-8 rounded-2xl border border-primary/20 bg-accent/60 px-5 py-5 shadow-sm md:px-7">
      <p className="font-display text-xl leading-tight text-foreground md:text-2xl">
        À apporter le jour du rendez-vous
      </p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {appointmentDocuments.map(({ label, icon: Icon }) => (
          <li key={label} className="flex items-center gap-2.5 text-[16px] leading-snug text-foreground">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-card text-primary">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            {label}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
        Sans ces documents, nous ne pourrons pas toujours prendre en charge votre dossier.
      </p>
    </div>
  );
}