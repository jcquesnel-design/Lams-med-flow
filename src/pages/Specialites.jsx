import { Link } from 'react-router-dom';
import { ArrowRight, Building2 } from 'lucide-react';
import PageHero from '@/components/site/PageHero';
import PageCta from '@/components/site/PageCta';
import { specialities } from '@/data/site';

const [biochimie, immunologie] = specialities;

const transferred = ['Hématologie', 'Microbiologie', 'Biologie moléculaire'];

function SpecialityBlock({ item }) {
  return (
    <article className="rounded-[1.5rem] border border-border/70 bg-card p-7 md:p-8">
      <span className="font-display text-lg text-primary/70">{item.number}</span>
      <h2 className="mt-4 font-display text-2xl leading-tight text-foreground sm:text-3xl">{item.title}</h2>
      <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{item.description}</p>
      <ul className="mt-6 space-y-2.5 border-t border-border/70 pt-5">
        {item.items.map((entry) => (
          <li key={entry} className="flex items-start gap-2.5 text-[13px] text-foreground/80">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary/50" aria-hidden="true" />
            {entry}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Specialites() {
  return (
    <>
      <PageHero
        eyebrow="Nos spécialités"
        title="Biochimie et immunologie, réalisées sur place."
        description="Le laboratoire concentre son activité sur deux disciplines. Les examens qui en relèvent sont analysés dans nos locaux, à Toulouse, par nos équipes."
      />

      <section className="py-16 md:py-20">
        <div className="container-page grid gap-5 md:grid-cols-2">
          <SpecialityBlock item={biochimie} />
          <SpecialityBlock item={immunologie} />
        </div>

        <div className="container-page mt-10">
          <div className="rounded-[1.5rem] border border-border/70 bg-secondary/40 p-7 md:p-9">
            <div className="flex items-start gap-4">
              <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <h2 className="font-display text-2xl leading-tight text-foreground">
                  Les disciplines transmises à un laboratoire partenaire
                </h2>
                <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
                  Les examens que nous ne réalisons pas sur place sont confiés à un laboratoire partenaire. Nous ne
                  les annonçons donc jamais comme réalisés par LAMS.
                </p>
              </div>
            </div>

            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {transferred.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-border/70 bg-card px-4 py-3 text-[13px] text-foreground/85"
                >
                  {item}
                  <span className="mt-1 block text-[11.5px] text-muted-foreground">Laboratoire partenaire</span>
                </li>
              ))}
            </ul>

            <Link
              to="/analyses"
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-[12.5px] font-medium text-primary hover:underline"
            >
              Voir les analyses disponibles et leurs délais
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <PageCta
        title="Une question sur une analyse précise ?"
        description="Le catalogue précise les conditions et le délai de rendu de chaque examen."
        primary={{ label: 'Consulter le catalogue', to: '/analyses' }}
        secondary={{ label: 'Prendre rendez-vous', to: '/rendez-vous' }}
      />
    </>
  );
}