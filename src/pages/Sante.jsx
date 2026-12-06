import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHero from '@/components/site/PageHero';
import PageCta from '@/components/site/PageCta';
import { articles } from '@/data/articles';

export default function Sante() {
  return (
    <>
      <PageHero
        eyebrow="Conseils santé"
        title="Comprendre vos analyses, simplement."
        description="Quatre articles courts pour mieux comprendre le rôle de vos examens et préparer votre venue au laboratoire."
      />

      <section className="py-16 md:py-20">
        <div className="container-page">
          <div className="grid gap-5 md:grid-cols-2">
            {articles.map((article) => (
              <Link
                key={article.slug}
                to={`/sante/${article.slug}`}
                className="group flex flex-col rounded-[1.5rem] border border-border/70 bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_28px_60px_-40px_rgba(12,40,36,0.7)]"
              >
                <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  <span>{article.theme}</span>
                  <span className="h-px w-5 bg-border" aria-hidden="true" />
                  <span>{article.reading}</span>
                </div>
                <h2 className="mt-4 font-display text-2xl leading-tight text-foreground">{article.title}</h2>
                <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">{article.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[12.5px] font-medium text-primary">
                  Lire l’article
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>

          <p className="mt-8 text-[12px] leading-relaxed text-muted-foreground">
            Ces contenus sont généraux et pédagogiques. Ils ne remplacent pas l’avis d’un professionnel de santé.
          </p>
        </div>
      </section>

      <PageCta
        title="Une question sur votre examen ?"
        description="Consultez les conditions de préparation ou contactez le secrétariat du laboratoire."
        primary={{ label: 'Préparer mon analyse', to: '/preparer-mon-analyse' }}
        secondary={{ label: 'Nous contacter', to: '/contact' }}
      />
    </>
  );
}