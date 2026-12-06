import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { images } from '@/data/site';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 md:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-52 -top-52 h-[36rem] w-[36rem] rounded-full bg-accent/50 blur-3xl"
      />
      <div className="container-page relative grid items-center gap-14 pb-14 md:grid-cols-12 md:gap-10 md:pb-24">
        <div className="md:col-span-6 xl:col-span-5">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-10 bg-primary/40" aria-hidden="true" />
            Laboratoire de biologie médicale · Toulouse
          </p>
          <h1 className="mt-6 font-display text-[2.3rem] leading-[1.05] tracking-tight text-foreground sm:text-5xl xl:text-[3.6rem]">
            Vos analyses de biochimie et d’immunologie,
            <span className="block italic text-primary">réalisées à Toulouse.</span>
          </h1>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            Nous réalisons votre prélèvement et vos analyses sur place, puis nous transmettons les résultats à
            votre médecin.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link to="/rendez-vous" className="btn-primary group min-h-11 w-full justify-center sm:w-auto">
              Prendre rendez-vous
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link to="/resultats" className="btn-ghost min-h-11 w-full justify-center sm:w-auto">
              Consulter mes résultats
            </Link>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12.5px]">
            <Link
              to="/informations-pratiques"
              className="text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              Nous trouver
            </Link>
            <Link
              to="/analyses"
              className="text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              Catalogue des analyses
            </Link>
          </div>
        </div>

        <div className="md:col-span-6 xl:col-span-7">
          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-muted md:aspect-[4/3]">
              <Image
                src={images.hero}
                alt="Salle d’analyse du laboratoire LAMS"
                fittingType="fill"
                className="h-full w-full"
              />
            </div>
            <div className="absolute -bottom-7 left-6 rounded-2xl border border-border/80 bg-background/95 px-5 py-4 shadow-[0_20px_50px_-30px_rgba(12,40,36,0.6)] backdrop-blur md:left-10">
              <p className="text-[9px] uppercase tracking-[0.24em] text-muted-foreground">Spécialités</p>
              <p className="mt-1.5 font-display text-lg leading-none text-foreground sm:text-xl">
                Biochimie · Immunologie
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}