import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/site/SectionHeading';
import { specialities } from '@/data/site';

export default function Specialities() {
  return (
    <section id="examens" className="scroll-mt-24 bg-secondary/40 py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Examens & spécialités"
          title="Deux disciplines de référence, un circuit d’analyses complet."
          description="Nos examens de biochimie et d’immunologie sont réalisés sur place. Les autres examens sont confiés à un laboratoire partenaire, de façon tracée et sécurisée."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {specialities.map((item) => (
            <article
              key={item.number}
              className="group flex flex-col rounded-[1.5rem] border border-border/70 bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_28px_60px_-40px_rgba(12,40,36,0.7)]"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-lg text-primary/70">{item.number}</span>
                <span className="h-px flex-1 bg-border/80 mx-4" aria-hidden="true" />
              </div>
              <h3 className="mt-6 font-display text-2xl leading-tight text-foreground">{item.title}</h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">{item.description}</p>
              <ul className="mt-6 space-y-2.5 border-t border-border/70 pt-5">
                {item.items.map((entry) => (
                  <li key={entry} className="flex items-start gap-2.5 text-[13px] text-foreground/80">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary/50" aria-hidden="true" />
                    {entry}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-2xl rounded-xl border border-border/70 bg-card px-5 py-4 text-center text-[12.5px] leading-relaxed text-muted-foreground">
          En cas de douleur dans la poitrine, appelez le 15 ou rendez-vous aux urgences.
        </p>

        <div className="mt-10 flex justify-center">
          <Link to="/analyses" className="btn-ghost group">
            Voir le catalogue complet des analyses
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}