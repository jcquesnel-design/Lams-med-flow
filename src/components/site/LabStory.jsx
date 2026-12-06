import { Image } from '@/components/ui/image';
import SectionHeading from '@/components/site/SectionHeading';
import { images } from '@/data/site';

const highlights = [
  'Accueil, prélèvement et analyse au même endroit',
  'Une équipe en lien direct avec les professionnels de santé',
  'Des examens confiés à des partenaires, avec un suivi tracé et sécurisé',
];

export default function LabStory() {
  return (
    <section id="laboratoire" className="scroll-mt-24 py-20 md:py-28">
      <div className="container-page grid items-center gap-14 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-5">
          <div className="relative">
            <div className="absolute -left-4 -top-4 hidden h-full w-full rounded-[2rem] border border-primary/15 md:block" aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-muted">
              <Image
                src={images.technician}
                alt="Prélèvement réalisé au laboratoire"
                fittingType="fill"
                className="h-full w-full"
              />
            </div>
          </div>
        </div>

        <div className="md:col-span-7">
          <SectionHeading
            eyebrow="Le laboratoire"
            title="Un laboratoire à taille humaine, au cœur de Toulouse."
          />
          <div className="mt-7 space-y-4 text-[15px] leading-relaxed text-muted-foreground">
            <p>
              Nous accueillons les patients avec l’ordonnance de leur médecin, ou venant de leur propre initiative pour
              certains examens, ainsi que les professionnels de santé de ville et les structures partenaires.
            </p>
            <p>
              Nous réalisons la biochimie et l’immunologie sur place et nous confions les autres examens à des
              laboratoires partenaires.
            </p>
          </div>
          <ul className="mt-8 space-y-3 border-t border-border/70 pt-7">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[14px] text-foreground/85">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}