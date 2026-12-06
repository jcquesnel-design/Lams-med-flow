import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function PageCta({ title, description, primary, secondary }) {
  return (
    <section className="pb-16 md:pb-20">
      <div className="container-page">
        <div className="rounded-[1.5rem] border border-border/70 bg-secondary/50 px-6 py-10 text-center md:px-12">
          <p className="font-display text-2xl leading-tight text-foreground sm:text-3xl">{title}</p>
          {description ? (
            <p className="mx-auto mt-3 max-w-xl text-[13.5px] leading-relaxed text-muted-foreground">{description}</p>
          ) : null}
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {primary ? (
              <Link to={primary.to} className="btn-primary min-h-11 w-full justify-center sm:w-auto">
                {primary.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : null}
            {secondary ? (
              <Link to={secondary.to} className="btn-ghost min-h-11 w-full justify-center sm:w-auto">
                {secondary.label}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}