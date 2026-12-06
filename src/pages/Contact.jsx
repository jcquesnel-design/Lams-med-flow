import { Mail, MapPin, Phone } from 'lucide-react';
import PageHero from '@/components/site/PageHero';
import ContactForm from '@/components/site/ContactForm';
import OpeningHours from '@/components/site/OpeningHours';
import { contact } from '@/data/site';

export default function Contact() {
  const params = new URLSearchParams(window.location.search);
  const defaultProfile =
    params.get('profil') === 'etablissement' ? 'etablissement' : params.get('pro') === '1' ? 'professionnel' : 'patient';

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Une question ? Écrivez-nous."
        description="Le secrétariat du laboratoire répond aux demandes pratiques, aux questions sur les examens et aux demandes de partenariat."
      />

      <section className="py-16 md:py-20">
        <div className="container-page grid gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <div className="space-y-4">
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
          </div>

          <div className="md:col-span-7">
            <div className="rounded-[1.75rem] border border-border/70 bg-card p-6 sm:p-8">
              <p className="eyebrow">Nous écrire</p>
              <h2 className="mt-4 font-display text-2xl leading-tight text-foreground">
                Un message, une question, une demande de partenariat.
              </h2>
              <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
                N’indiquez pas de données de santé sensibles dans ce formulaire. Pour un résultat ou une interprétation,
                contactez directement votre médecin prescripteur.
              </p>
              <ContactForm defaultProfile={defaultProfile} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}