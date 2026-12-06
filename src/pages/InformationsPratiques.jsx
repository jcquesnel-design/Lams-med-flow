import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import PageHero from '@/components/site/PageHero';
import MapCard from '@/components/site/MapCard';
import PageCta from '@/components/site/PageCta';
import OpeningHours from '@/components/site/OpeningHours';
import PreparationFasting from '@/components/site/PreparationFasting';
import PreparationDocuments from '@/components/site/PreparationDocuments';
import PreparationSteps from '@/components/site/PreparationSteps';
import { accessOptions, resultDelays } from '@/data/practical';
import { contact } from '@/data/site';

export default function InformationsPratiques() {
  return (
    <>
      <PageHero
        eyebrow="Informations pratiques"
        title="Adresse, horaires et accès au laboratoire."
        description="Le laboratoire LAMS est installé à Toulouse. Voici comment venir, quand venir et comment préparer votre prélèvement."
      />

      <section className="py-16 md:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-border/70 bg-card px-5 py-4">
              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="text-sm text-foreground">{contact.addressLine1}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                    {contact.street}
                    <br />
                    {contact.postalCode} {contact.city}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border/70 bg-card px-5 py-4">
              <div className="flex items-start gap-4">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="text-sm text-foreground">Téléphone</p>
                  <a
                    href={`tel:${contact.phoneHref}`}
                    className="mt-1 inline-flex min-h-11 items-center text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>
              <div className="mt-3 flex items-start gap-4 border-t border-border/60 pt-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="text-sm text-foreground">E-mail</p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1 inline-flex min-h-11 items-center break-all text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>
            </div>

            <OpeningHours title="Horaires de prélèvement" hours={contact.samplingHours} />
            <OpeningHours title="Horaires du laboratoire" hours={contact.hours} />
          </div>

          <div className="lg:col-span-7">
            <MapCard />

            <h2 className="mt-10 font-display text-2xl tracking-tight text-foreground">Comment venir</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {accessOptions.map((option) => (
                <div key={option.id} className="rounded-2xl border border-border/70 bg-card px-5 py-4">
                  <p className="text-[13.5px] text-foreground">{option.title}</p>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">{option.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="preparation" className="scroll-mt-24 border-t border-border/70 bg-secondary/30 py-16 md:py-20">
        <div className="container-page space-y-14">
          <h2 className="font-display text-3xl tracking-tight text-foreground">Préparer votre prélèvement</h2>
          <PreparationFasting />
          <PreparationDocuments />
          <PreparationSteps />
        </div>
      </section>

      <section className="border-t border-border/70 py-16 md:py-20">
        <div className="container-page">
          <div className="flex flex-col gap-5 rounded-[1.5rem] bg-primary px-6 py-8 text-primary-foreground sm:flex-row sm:items-center sm:justify-between md:px-10">
            <div>
              <p className="font-display text-2xl">Consulter vos résultats</p>
              <p className="mt-1 text-[13px] text-primary-foreground/75">
                Retrouvez la procédure de remise et de consultation de vos résultats.
              </p>
            </div>
            <Link
              to="/resultats"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary-foreground px-5 py-2.5 text-[13px] font-medium text-primary"
            >
              Voir mes résultats
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <h2 className="mt-14 font-display text-2xl tracking-tight text-foreground sm:text-3xl">
            Délais de rendu des résultats
          </h2>
          <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
            Les délais ci-dessous sont indicatifs et courent à partir de la réception du prélèvement. Chaque résultat
            est validé par un biologiste avant sa transmission au prescripteur.
          </p>

          <div className="mt-8 overflow-hidden rounded-2xl border border-border/70 bg-card">
            {resultDelays.map((item, index) => (
              <div
                key={item.label}
                className={`grid gap-2 px-5 py-4 sm:grid-cols-12 sm:items-center sm:gap-4 ${
                  index > 0 ? 'border-t border-border/60' : ''
                }`}
              >
                <div className="sm:col-span-5">
                  <p className="text-[14px] text-foreground">{item.label}</p>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">{item.detail}</p>
                </div>
                <div className="sm:col-span-7 sm:text-right">
                  <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-[12px] text-secondary-foreground">
                    <Clock className="h-3.5 w-3.5" /> {item.delay}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-16 md:pt-20">
        <PageCta
          title="Préparez votre venue en quelques minutes."
          description="Vérifiez les conditions de préparation, puis réservez le créneau qui vous convient."
          primary={{ label: 'Prendre rendez-vous', to: '/rendez-vous' }}
          secondary={{ label: 'Voir le catalogue', to: '/analyses' }}
        />
      </div>
    </>
  );
}