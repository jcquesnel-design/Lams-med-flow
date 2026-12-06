import { Info } from 'lucide-react';
import { fastingCases } from '@/data/practical';

export default function PreparationFasting() {
  return (
    <div>
      <div className="flex items-center gap-3">
        <Info className="h-4 w-4 text-primary" />
        <h3 className="font-display text-2xl tracking-tight text-foreground">Faut-il être à jeun ?</h3>
      </div>
      <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
        Tout dépend des analyses prescrites. Les conditions figurent sur votre ordonnance et sont rappelées dans le
        catalogue des analyses. En cas de doute, appelez le secrétariat avant votre venue.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {fastingCases.map((item) => (
          <div key={item.title} className="rounded-2xl border border-border/70 bg-card p-5">
            <p className="text-[14px] text-foreground">{item.title}</p>
            <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">{item.detail}</p>
            <p className="mt-3 border-t border-border/60 pt-3 text-[12px] leading-relaxed text-muted-foreground">
              <span className="text-foreground/80">Exemples : </span>
              {item.examples}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-6 rounded-2xl border border-border/70 bg-card px-5 py-4 text-[12.5px] leading-relaxed text-muted-foreground">
        L’eau reste autorisée pendant un jeûne. Ne suspendez pas un traitement sans l’avis de votre médecin. Signalez à
        l’accueil tout traitement anticoagulant en cours.
      </p>
    </div>
  );
}