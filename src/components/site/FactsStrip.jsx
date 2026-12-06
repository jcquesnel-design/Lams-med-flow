import { labFacts } from '@/data/site';

export default function FactsStrip() {
  return (
    <section className="border-y border-border/70 bg-card/60">
      <div className="container-page grid grid-cols-2 divide-border/70 py-10 md:grid-cols-4 md:divide-x">
        {labFacts.map((fact) => (
          <div key={fact.label} className="px-1 py-4 md:px-8 md:py-2 md:first:pl-0 md:last:pr-0">
            <p className="text-[9px] uppercase tracking-[0.24em] text-muted-foreground">{fact.label}</p>
            <p className="mt-2 font-display text-xl leading-tight text-foreground">{fact.value}</p>
            <p className="mt-1 text-[12px] text-muted-foreground">{fact.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}