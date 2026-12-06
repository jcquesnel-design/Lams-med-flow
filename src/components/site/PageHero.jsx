import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PageHero({ eyebrow, title, description, children }) {
  return (
    <section className="relative overflow-hidden border-b border-border/70 bg-secondary/30 pb-14 pt-32 md:pb-20 md:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-48 h-[30rem] w-[30rem] rounded-full bg-accent/40 blur-3xl"
      />
      <div className="container-page relative">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[12px] text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Accueil
        </Link>
        <p className="eyebrow mt-9 flex items-center gap-3">
          <span className="h-px w-8 bg-primary/40" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-3xl font-display text-[2.4rem] leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-[3.6rem]">
          {title}
        </h1>
        {description ? (
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">{description}</p>
        ) : null}
        {children}
      </div>
    </section>
  );
}