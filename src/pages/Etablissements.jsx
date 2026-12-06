import { Building2, Check, FlaskConical, PackageCheck } from 'lucide-react';
import PageHero from '@/components/site/PageHero';
import PageCta from '@/components/site/PageCta';
import { contact } from '@/data/site';

const audiences = [
  {
    icon: Building2,
    title: 'EHPAD et structures médico-sociales',
    text: 'Organisation des prélèvements des résidents avec les équipes soignantes, circuits dédiés et transmission des résultats aux médecins coordonnateurs.',
    points: [
      'Créneaux réservés pour les prélèvements groupés',
      'Documents et étiquetage fournis par le laboratoire',
      'Résultats transmis au médecin référent de la structure',
    ],
  },
  {
    icon: FlaskConical,
    title: 'Laboratoires partenaires',
    text: 'Réception et conditionnement des échantillons confiés par nos laboratoires partenaires, avec une traçabilité complète jusqu’au rendu du résultat.',
    points: [
      'Contrôle à la réception et vérification des conditions de transport',
      'Conditionnement et transmission sécurisée',
      'Retour des résultats au laboratoire demandeur',
    ],
  },
];

const steps = [
  'Prise de contact et définition du besoin (volumes, types de prélèvements, fréquences).',
  'Validation des modalités pratiques et des circuits de transmission des résultats.',
  'Mise en place et suivi régulier avec un interlocuteur unique au laboratoire.',
];

export default function Etablissements() {
  return (
    <>
      <PageHero
        eyebrow="EHPAD & laboratoires"
        title="Un partenaire pour les structures et les laboratoires."
        description="Nous accompagnons les structures médico-sociales et les laboratoires partenaires dans l’organisation de leurs prélèvements et de leurs analyses."
      />

      <section className="py-16 md:py-20">
        <div className="container-page grid gap-5 md:grid-cols-2">
          {audiences.map((audience) => {
            const Icon = audience.icon;
            return (
              <div key={audience.title} className="rounded-[1.5rem] border border-border/70 bg-card p-7 md:p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-6 font-display text-2xl leading-tight text-foreground">{audience.title}</h2>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">{audience.text}</p>
                <ul className="mt-6 space-y-2.5 border-t border-border/70 pt-5">
                  {audience.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-[13px] text-foreground/80">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-border/70 bg-secondary/30 py-16 md:py-20">
        <div className="container-page grid gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <h2 className="font-display text-2xl tracking-tight text-foreground sm:text-3xl">Comment travaillons-nous ?</h2>
            <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
              Chaque collaboration commence par un échange avec le biologiste et le responsable qualité, afin de définir
              un circuit adapté à votre organisation.
            </p>
            <div className="mt-7 rounded-2xl border border-border/70 bg-card px-5 py-4">
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Interlocuteur</p>
              <p className="mt-1.5 text-sm text-foreground">Secrétariat du laboratoire</p>
              <a
                href={`tel:${contact.phoneHref}`}
                className="mt-1 inline-flex min-h-11 items-center text-[13px] text-muted-foreground transition-colors hover:text-foreground"
              >
                {contact.phone}
              </a>
            </div>
          </div>

          <div className="md:col-span-7">
            <ol className="space-y-4">
              {steps.map((step, index) => (
                <li key={step} className="flex items-start gap-4 rounded-2xl border border-border/70 bg-card p-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary/20 font-display text-sm text-primary">
                    {index + 1}
                  </span>
                  <p className="text-[13px] leading-relaxed text-muted-foreground">{step}</p>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex items-start gap-3 rounded-xl bg-card px-5 py-4">
              <PackageCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <p className="text-[12.5px] leading-relaxed text-muted-foreground">
                Les examens qui ne relèvent pas de nos spécialités (hématologie, microbiologie, biologie moléculaire)
                sont transmis à un laboratoire partenaire, avec une traçabilité complète.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="pt-16 md:pt-20">
        <PageCta
          title="Étudions votre organisation."
          description="Décrivez votre structure et vos besoins : nous vous proposons un circuit de prélèvement adapté."
          primary={{ label: 'Nous contacter', to: '/contact?profil=etablissement' }}
          secondary={{ label: 'Professionnels de santé', to: '/professionnels' }}
        />
      </div>
    </>
  );
}