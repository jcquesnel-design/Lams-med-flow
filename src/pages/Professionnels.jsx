import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardList, FileText, Phone, Stethoscope } from 'lucide-react';
import PageHero from '@/components/site/PageHero';
import PageCta from '@/components/site/PageCta';
import PrescriptionButton from '@/components/pro/PrescriptionButton';
import { contact } from '@/data/site';
import { resultDelays } from '@/data/practical';

export default function Professionnels() {
  return (
    <>
      <PageHero
        eyebrow="Professionnels de santé de ville"
        title="Un laboratoire de proximité pour vos prescriptions."
        description="Catalogue des examens, conditions de prélèvement, fiche de prescription et contact direct avec le biologiste : tout ce dont votre cabinet / structure a besoin."
      />

      <section className="py-16 md:py-20">
        <div className="container-page grid gap-5 md:grid-cols-3">
          <div className="rounded-[1.5rem] border border-border/70 bg-card p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 text-primary">
              <ClipboardList className="h-5 w-5" />
            </span>
            <h2 className="mt-6 font-display text-xl leading-tight text-foreground">Catalogue des examens</h2>
            <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
              Délais de rendu, type de tube (sang total, sérum) et conditions (jeûne, horaire, recueil) pour chaque
              analyse.
            </p>
            <Link
              to="/analyses?pro=1"
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-[12.5px] font-medium text-primary"
            >
              Ouvrir le catalogue <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-[1.5rem] border border-border/70 bg-card p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 text-primary">
              <FileText className="h-5 w-5" />
            </span>
            <h2 className="mt-6 font-display text-xl leading-tight text-foreground">Fiche de prescription</h2>
            <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
              Une fiche à compléter et à remettre avec l’ordonnance pour faciliter l’enregistrement du dossier.
            </p>
            <div className="mt-5">
              <PrescriptionButton />
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-border/70 bg-card p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 text-primary">
              <Stethoscope className="h-5 w-5" />
            </span>
            <h2 className="mt-6 font-display text-xl leading-tight text-foreground">Contact avec le biologiste</h2>
            <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
              Pour une question sur un résultat, une analyse particulière ou un protocole de prélèvement.
            </p>
            <a
              href={`tel:${contact.phoneHref}`}
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-[12.5px] font-medium text-primary"
            >
              <Phone className="h-3.5 w-3.5" /> {contact.phone}
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-border/70 bg-secondary/30 py-16 md:py-20">
        <div className="container-page grid gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <h2 className="font-display text-2xl tracking-tight text-foreground sm:text-3xl">Délais de rendu</h2>
            <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
              Les délais indiqués courent à partir de la réception du prélèvement au laboratoire. Ils sont donnés à
              titre indicatif et peuvent varier selon les contrôles qualité.
            </p>
            <a
              href={`mailto:${contact.email}?subject=Question%20d%27un%20professionnel%20de%20sant%C3%A9`}
              className="btn-ghost mt-7 min-h-11"
            >
              Écrire au biologiste
            </a>
          </div>

          <div className="md:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-border/70 bg-card">
              {resultDelays.map((item, index) => (
                <div
                  key={item.label}
                  className={`flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 ${
                    index > 0 ? 'border-t border-border/60' : ''
                  }`}
                >
                  <div>
                    <p className="text-[14px] text-foreground">{item.label}</p>
                    <p className="mt-0.5 text-[12px] text-muted-foreground">{item.detail}</p>
                  </div>
                  <span className="text-[12px] text-primary sm:whitespace-nowrap">{item.delay}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="pt-16 md:pt-20">
        <PageCta
          title="Une demande pour votre cabinet / structure ?"
          description="Écrivez-nous en précisant votre structure : nous revenons vers vous avec les modalités de collaboration."
          primary={{ label: 'Nous contacter', to: '/contact?pro=1' }}
          secondary={{ label: 'EHPAD & laboratoires', to: '/etablissements' }}
        />
      </div>
    </>
  );
}