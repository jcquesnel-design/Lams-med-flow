import { Clock } from 'lucide-react';
import { samplingDuration } from '@/data/practical';

const steps = [
  ['Accueil', 'Vous présentez votre ordonnance et votre carte Vitale. Votre dossier est enregistré.'],
  ['Étiquetage', 'Les tubes sont étiquetés devant vous, à votre nom.'],
  ['Prélèvement', 'Le prélèvement dure quelques minutes, réalisé par un professionnel du laboratoire.'],
  ['Départ', 'Un pansement est posé. Vous pouvez repartir tout de suite.'],
];

export default function PreparationSteps() {
  return (
    <div className="grid gap-10 md:grid-cols-12 md:gap-16">
      <div className="md:col-span-6">
        <div className="flex items-center gap-3">
          <Clock className="h-4 w-4 text-primary" />
          <h3 className="font-display text-2xl tracking-tight text-foreground">Le déroulé du prélèvement</h3>
        </div>
        <ol className="mt-6 space-y-4">
          {steps.map(([title, text], index) => (
            <li key={title} className="flex items-start gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary/25 font-display text-sm text-primary">
                {index + 1}
              </span>
              <div>
                <p className="text-[14px] text-foreground">{title}</p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="md:col-span-6">
        <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Combien de temps prévoir ?</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {samplingDuration.map((item) => (
            <div key={item.label} className="rounded-2xl border border-border/70 bg-card px-5 py-6">
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{item.label}</p>
              <p className="mt-2 font-display text-2xl text-foreground">{item.value}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[12.5px] leading-relaxed text-muted-foreground">
          Présentez-vous quelques minutes avant l’heure de votre rendez-vous. En cas de retard, le créneau peut ne pas
          être conservé.
        </p>
      </div>
    </div>
  );
}