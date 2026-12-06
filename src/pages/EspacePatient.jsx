import { Link } from 'react-router-dom';
import { CalendarCheck, FlaskConical, FileText, ArrowRight } from 'lucide-react';
import PageHero from '@/components/site/PageHero';
import PageCta from '@/components/site/PageCta';

const entries = [
  {
    icon: FileText,
    title: 'Préparer mon prélèvement',
    text: 'Jeûne, documents à apporter et déroulé de votre visite.',
    to: '/informations-pratiques#preparation',
    action: 'Voir les conseils',
  },
  {
    icon: CalendarCheck,
    title: 'Réserver un créneau',
    text: 'Choisissez le jour et l’heure de votre prélèvement.',
    to: '/rendez-vous',
    action: 'Prendre rendez-vous',
  },
  {
    icon: FlaskConical,
    title: 'Consulter mes résultats',
    text: 'Délais de rendu et procédure de remise de vos résultats.',
    to: '/resultats',
    action: 'Voir la procédure',
  },
];

const collection = [
  {
    title: 'Recueil des urines sur 24 h',
    steps: [
      'Démarrez le recueil en éliminant la première urine du matin.',
      'Recueillez ensuite toutes les urines pendant 24 heures, jour et nuit.',
      'Terminez par la première urine du matin suivant.',
      'Conservez le bocal au réfrigérateur et notez le volume total.',
    ],
  },
  {
    title: 'Recueil des selles',
    steps: [
      'Recueillez une petite quantité de selles dans le flacon prévu.',
      'Évitez tout contact avec l’eau des toilettes ou du papier.',
      'Remplissez l’étiquette avec votre nom et la date.',
      'Déposez le flacon au laboratoire le jour même.',
    ],
  },
];

export default function EspacePatient() {
  return (
    <>
      <PageHero
        eyebrow="Espace patient"
        title="Tout ce qu’il faut savoir avant votre prélèvement."
        description="Préparer votre venue, réserver un créneau et comprendre le rendu de vos résultats : l’essentiel est ici."
      />

      <section className="py-16 md:py-20">
        <div className="container-page grid gap-5 md:grid-cols-3">
          {entries.map((entry) => {
            const Icon = entry.icon;
            return (
              <article key={entry.title} className="flex flex-col rounded-[1.25rem] border border-border/70 bg-card p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-primary">
                  <Icon className="h-4 w-4" />
                </span>
                <h2 className="mt-4 font-display text-xl leading-tight text-foreground">{entry.title}</h2>
                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-muted-foreground">{entry.text}</p>
                <Link
                  to={entry.to}
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-[12.5px] font-medium text-primary"
                >
                  {entry.action}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-t border-border/70 bg-secondary/30 py-16 md:py-20">
        <div className="container-page">
          <div className="flex items-center gap-4">
            <FlaskConical className="h-5 w-5 text-primary" />
            <h2 className="font-display text-3xl tracking-tight text-foreground">Recueil à domicile</h2>
          </div>
          <p className="mt-4 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
            Certains examens demandent un recueil réalisé chez vous. Respectez les instructions ci-dessous et rapportez
            l’échantillon au laboratoire dans les délais indiqués. Les flacons vous sont remis gratuitement au
            laboratoire.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {collection.map((item) => (
              <article key={item.title} className="rounded-[1.25rem] border border-border/70 bg-card p-6">
                <h3 className="font-display text-xl leading-tight text-foreground">{item.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {item.steps.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary/50" aria-hidden="true" />
                      {step}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <p className="mt-6 text-[12.5px] leading-relaxed text-muted-foreground">
            Avant de remettre un flacon apporté de chez vous, inscrivez votre nom, votre prénom et votre date de
            naissance sur l’étiquette.
          </p>
        </div>
      </section>

      <div className="pt-16 md:pt-20">
        <PageCta
          title="Une question sur votre préparation ?"
          description="Le secrétariat vous répond du lundi au samedi matin."
          primary={{ label: 'Prendre rendez-vous', to: '/rendez-vous' }}
          secondary={{ label: 'Nous contacter', to: '/contact' }}
        />
      </div>
    </>
  );
}