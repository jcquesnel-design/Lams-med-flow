import { MapPin, Phone, Mail } from 'lucide-react';
import SectionHeading from '@/components/site/SectionHeading';
import ContactForm from '@/components/site/ContactForm';
import OpeningHours from '@/components/site/OpeningHours';
import { contact } from '@/data/site';

export default function AccessSection() {
  return (
    <section id="acces" className="scroll-mt-24 border-t border-border/70 bg-secondary/40 py-20 md:py-28">
      <div className="container-page grid gap-14 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-6">
          <SectionHeading
            eyebrow="Accès"
            title="Un laboratoire facilement accessible, au cœur de Toulouse."
            description={contact.transport}
          />

          <div className="mt-9 space-y-4">
            <div className="flex items-start gap-4 rounded-2xl border border-border/70 bg-card px-5 py-4">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div>
                <p className="text-sm text-foreground">{contact.addressLine1}</p>
                <p className="mt-0.5 text-[13px] text-muted-foreground">{contact.addressLine2}</p>
              </div>
            </div>

            <OpeningHours title="Horaires de prélèvement" hours={contact.samplingHours} />
            <OpeningHours title="Horaires du laboratoire" hours={contact.hours} />
          </div>
        </div>

        <div id="contact" className="scroll-mt-24 md:col-span-6">
          <div className="rounded-[1.75rem] border border-border/70 bg-card p-6 sm:p-8 md:p-10">
            <p className="eyebrow">Nous écrire</p>
            <h3 className="mt-4 font-display text-2xl leading-tight text-foreground">
              Une question sur un examen ou un partenariat ?
            </h3>
            <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">
              Notre secrétariat vous répond du lundi au vendredi. Pour toute demande urgente, privilégiez l’appel
              téléphonique.
            </p>

            <ContactForm />

            <div className="mt-6 flex flex-col gap-2 border-t border-border/60 pt-5 text-[13px] sm:flex-row sm:items-center sm:gap-6">
              <a
                href={`tel:${contact.phoneHref}`}
                className="inline-flex items-center gap-2 text-foreground/80 transition-colors hover:text-foreground"
              >
                <Phone className="h-3.5 w-3.5 text-primary" />
                {contact.phone}
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 text-foreground/80 transition-colors hover:text-foreground"
              >
                <Mail className="h-3.5 w-3.5 text-primary" />
                {contact.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}