import { Image } from '@/components/ui/image';
import SectionHeading from '@/components/site/SectionHeading';
import { images, qualityPoints } from '@/data/site';

export default function QualitySection() {
  return (
    <section id="qualite" className="scroll-mt-24 py-20 md:py-28">
      <div className="container-page grid items-center gap-14 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-6">
          <SectionHeading
            eyebrow="Qualité"
            title="Une démarche qualité documentée et suivie."
            description="Notre organisation s’appuie sur un manuel qualité (MQ-01) qui formalise les responsabilités, les procédures et le suivi des échantillons."
          />
          <ul className="mt-8 space-y-3.5">
            {qualityPoints.map((point) => (
              <li key={point} className="flex items-start gap-3 text-[14px] leading-relaxed text-foreground/85">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-2xl border border-border/70 bg-card px-6 py-5">
            <div>
              <p className="text-[9px] uppercase tracking-[0.24em] text-muted-foreground">Document</p>
              <p className="mt-1 text-sm text-foreground">Manuel qualité MQ-01</p>
            </div>
            <div>
              <p className="text-[9px] uppercase tracking-[0.24em] text-muted-foreground">Version</p>
              <p className="mt-1 text-sm text-foreground">02</p>
            </div>
            <div>
              <p className="text-[9px] uppercase tracking-[0.24em] text-muted-foreground">Périmètre</p>
              <p className="mt-1 text-sm text-foreground">Un seul laboratoire</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-muted">
            <Image
              src={images.tubes}
              alt="Tubes de prélèvement préparés au laboratoire"
              fittingType="fill"
              className="h-full w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}