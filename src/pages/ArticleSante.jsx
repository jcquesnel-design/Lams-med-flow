import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import PageHero from '@/components/site/PageHero';
import PageCta from '@/components/site/PageCta';
import { articles, getArticle } from '@/data/articles';

export default function ArticleSante() {
  const { slug } = useParams();
  const article = getArticle(slug);

  useEffect(() => {
    if (article) return undefined;
    const meta = document.createElement('meta');
    meta.name = 'prerender-status-code';
    meta.content = '404';
    document.head.appendChild(meta);
    return () => document.head.removeChild(meta);
  }, [article]);

  if (!article) {
    return (
      <section className="py-32">
        <div className="container-page max-w-xl text-center">
          <h1 className="font-display text-3xl text-foreground">Article introuvable</h1>
          <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
            Cet article n’existe pas ou n’est plus disponible.
          </p>
          <Link to="/sante" className="btn-primary mt-7 min-h-11">
            Voir tous les articles
          </Link>
        </div>
      </section>
    );
  }

  const others = articles.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <>
      <PageHero
        eyebrow={`${article.theme} · ${article.reading}`}
        title={article.title}
        description={article.excerpt}
      />

      <section className="py-16 md:py-20">
        <div className="container-page max-w-3xl">
          <Link
            to="/sante"
            className="inline-flex min-h-11 items-center gap-2 text-[12.5px] text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Tous les conseils santé
          </Link>

          <div className="mt-8 space-y-8">
            {article.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="font-display text-2xl leading-tight text-foreground">{section.heading}</h2>
                <div className="mt-3 space-y-3 text-[14.5px] leading-relaxed text-muted-foreground">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-10 rounded-2xl border border-border/70 bg-secondary/40 px-5 py-4 text-[12px] leading-relaxed text-muted-foreground">
            Contenu d’information générale, ne remplaçant pas l’avis de votre médecin. Ce laboratoire est fictif et ne
            réalise aucune analyse réelle.
          </p>

          {others.length > 0 ? (
            <div className="mt-12 border-t border-border/70 pt-8">
              <h2 className="font-display text-xl text-foreground">À lire aussi</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {others.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/sante/${item.slug}`}
                    className="group rounded-2xl border border-border/70 bg-card p-5 transition-colors hover:border-primary/30"
                  >
                    <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{item.theme}</p>
                    <p className="mt-2 text-[14px] leading-snug text-foreground">{item.title}</p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] text-primary">
                      Lire <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <PageCta
        title="Prêt pour votre prélèvement ?"
        description="Réservez votre créneau et consultez les conditions de préparation avant votre venue."
        primary={{ label: 'Prendre rendez-vous', to: '/rendez-vous' }}
        secondary={{ label: 'Préparer mon analyse', to: '/preparer-mon-analyse' }}
      />
    </>
  );
}