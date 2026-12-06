import { BadgeCheck, Check } from 'lucide-react';
import PageHero from '@/components/site/PageHero';
import PageCta from '@/components/site/PageCta';
import { isoApproach, qualityCharter, team } from '@/data/team';

export default function QualiteEquipe() {
  return (
    <>
      <PageHero
        eyebrow="Qualité & équipe"
        title="Une démarche qualité portée par une équipe identifiée."
        description="Charte qualité, démarche d’accréditation ISO 15189 et organisation de l’équipe : ce qui structure notre travail au quotidien."
      />

      <section className="py-16 md:py-20">
        <div className="container-page grid gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <h2 className="font-display text-2xl tracking-tight text-foreground sm:text-3xl">Notre charte qualité</h2>
            <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
              Six engagements guident la prise en charge de chaque patient et la relation avec les prescripteurs.
            </p>
          </div>

          <div className="md:col-span-7">
            <ul className="space-y-3">
              {qualityCharter.map((point) => (
                <li key={point} className="flex items-start gap-3 rounded-2xl border border-border/70 bg-card px-5 py-4">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="text-[13.5px] leading-relaxed text-foreground/85">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-border/70 bg-secondary/30 py-16 md:py-20">
        <div className="container-page">
          <div className="rounded-[1.5rem] border border-border/70 bg-card p-7 md:p-9">
            <div className="flex items-start gap-4">
              <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <h2 className="font-display text-2xl leading-tight text-foreground sm:text-3xl">{isoApproach.title}</h2>
                <p className="mt-3 max-w-3xl text-[14px] leading-relaxed text-muted-foreground">{isoApproach.text}</p>
              </div>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {isoApproach.steps.map((step, index) => (
                <div key={step} className="rounded-xl border border-border/70 bg-secondary/40 px-4 py-3">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{`Étape 0${index + 1}`}</span>
                  <p className="mt-1 text-[13px] leading-relaxed text-foreground/85">{step}</p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-[12px] leading-relaxed text-muted-foreground">{isoApproach.note}</p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-page">
          <h2 className="font-display text-2xl tracking-tight text-foreground sm:text-3xl">L’équipe du laboratoire</h2>
          <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
            Quatre métiers complémentaires interviennent sur le parcours de votre prélèvement, de l’accueil à la
            validation du résultat.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {team.map((member) => (
              <div key={member.role} className="rounded-2xl border border-border/70 bg-card p-6">
                <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{member.detail}</p>
                <h3 className="mt-2 font-display text-xl leading-tight text-foreground">{member.role}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{member.text}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-[12px] leading-relaxed text-muted-foreground">
            Les noms et effectifs de l’équipe ne sont pas publiés : ce laboratoire est fictif et sert uniquement de
            support à un projet pédagogique.
          </p>
        </div>
      </section>

      <PageCta
        title="Une question sur notre organisation ?"
        description="Le secrétariat du laboratoire peut vous orienter vers le biologiste ou le responsable qualité."
        primary={{ label: 'Nous contacter', to: '/contact' }}
        secondary={{ label: 'Informations pratiques', to: '/informations-pratiques' }}
      />
    </>
  );
}