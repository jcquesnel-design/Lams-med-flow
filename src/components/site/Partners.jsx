import SectionHeading from '@/components/site/SectionHeading';
import { partners } from '@/data/site';

export default function Partners() {
  return (
    <section id="professionnels" className="scroll-mt-24 bg-primary py-20 text-primary-foreground md:py-28">
      <div className="container-page grid gap-14 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.28em] text-primary-foreground/60">
            Professionnels & structures
          </p>
          <h2 className="mt-5 font-display text-3xl leading-[1.1] tracking-tight sm:text-4xl md:text-[2.7rem]">
            Un partenaire de proximité pour les professionnels de santé.
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-primary-foreground/70">
            Nous accompagnons les structures médicales dans l’organisation de leurs prélèvements et de leurs analyses,
            avec un interlocuteur unique et un circuit traçable.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary-foreground px-6 py-3 text-sm font-medium text-primary transition-transform duration-300 hover:-translate-y-0.5"
          >
            Devenir partenaire
          </a>
        </div>

        <div className="md:col-span-7">
          <div className="grid gap-px overflow-hidden rounded-[1.5rem] bg-primary-foreground/15 sm:grid-cols-2">
            {partners.map((partner) => (
              <div key={partner.title} className="bg-primary p-7">
                <h3 className="font-display text-xl leading-tight">{partner.title}</h3>
                <p className="mt-2.5 text-[13px] leading-relaxed text-primary-foreground/65">{partner.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}