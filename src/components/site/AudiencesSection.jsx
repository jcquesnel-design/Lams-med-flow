import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Stethoscope, Users } from 'lucide-react';
import SectionHeading from '@/components/site/SectionHeading';

const entries = [
  {
    icon: Users,
    title: 'Patients',
    text: 'Préparer votre analyse, réserver un créneau de prélèvement et comprendre le rendu des résultats.',
    to: '/espace-patient',
    action: 'Espace patient',
  },
  {
    icon: Stethoscope,
    title: 'Professionnels de santé de ville',
    text: 'Catalogue des examens avec délais et conditions de prélèvement, fiche de prescription et contact avec le biologiste.',
    to: '/professionnels',
    action: 'Espace professionnels',
  },
  {
    icon: Building2,
    title: 'EHPAD et autres laboratoires',
    text: 'Prélèvements des résidents, réception des échantillons et informations pratiques pour les structures.',
    to: '/etablissements',
    action: 'Voir les informations',
    contact: true,
  },
];

export default function AudiencesSection() {
  return (
    <section className="border-t border-border/70 py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Trois espaces"
          title="Un interlocuteur adapté à chaque situation."
          description="Patients, professionnels de santé de ville, EHPAD et laboratoires : chaque parcours a son espace."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {entries.map((entry) => {
            const Icon = entry.icon;
            return (
              <article
                key={entry.title}
                className="flex flex-col rounded-[1.5rem] border border-border/70 bg-card p-7"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 font-display text-2xl leading-tight text-foreground">
                  <Link to={entry.to} className="transition-colors hover:text-primary">
                    {entry.title}
                  </Link>
                </h3>
                <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">{entry.text}</p>
                <div className="mt-6 flex flex-col gap-3 border-t border-border/70 pt-5 sm:flex-row sm:items-center">
                  <Link
                    to={entry.to}
                    className="inline-flex min-h-11 items-center gap-2 text-[12.5px] font-medium text-primary"
                  >
                    {entry.action}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  {entry.contact ? (
                    <Link
                      to="/contact?profil=etablissement"
                      className="btn-ghost min-h-11 justify-center px-5 text-[12.5px] sm:ml-auto"
                    >
                      Nous contacter
                    </Link>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}