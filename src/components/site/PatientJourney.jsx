import SectionHeading from '@/components/site/SectionHeading';
import { journey } from '@/data/site';

export default function PatientJourney() {
  return (
    <section id="parcours" className="scroll-mt-24 py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Parcours patient"
          title="Une prise en charge complète, de l’accueil au résultat."
          description="Quatre étapes simples, dans un seul laboratoire."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-[1.5rem] border border-border/70 bg-border/70 sm:grid-cols-2 lg:grid-cols-4">
          {journey.map((step) => (
            <div key={step.step} className="group bg-card p-7 transition-colors duration-500 hover:bg-card/60">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/20 font-display text-sm text-primary">
                {step.step}
              </span>
              <h3 className="mt-6 font-display text-xl leading-tight text-foreground">{step.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}