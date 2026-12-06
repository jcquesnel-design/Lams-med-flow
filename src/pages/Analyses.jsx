import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Clock, TestTube, Info, CalendarCheck } from 'lucide-react';
import PageHero from '@/components/site/PageHero';
import { analyses, analysisCategories } from '@/data/analyses';

const filters = ['Toutes', ...analysisCategories];

export default function Analyses() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Toutes');
  const isPro = new URLSearchParams(window.location.search).get('pro') === '1';

  const groups = useMemo(() => {
    const term = query.trim().toLowerCase();
    return analysisCategories
      .filter((item) => category === 'Toutes' || item === category)
      .map((item) => ({
        category: item,
        items: analyses.filter(
          (entry) =>
            entry.category === item &&
            (!term || entry.name.toLowerCase().includes(term) || entry.sample.toLowerCase().includes(term))
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [query, category]);

  const total = groups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <>
      <PageHero
        eyebrow="Catalogue"
        title="Les analyses réalisées au laboratoire."
        description="Biochimie, immunologie et analyses confiées à nos laboratoires partenaires : retrouvez les examens disponibles, les conditions de prélèvement et les délais de rendu."
      />

      <section className="py-16 md:py-20">
        <div className="container-page">
          <div className="rounded-2xl border border-border/70 bg-card px-6 py-5">
            <div className="flex items-start gap-4">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                {isPro
                  ? 'Catalogue destiné aux professionnels : le type de tube est indiqué pour chaque analyse, avec les conditions de prélèvement et le délai de rendu.'
                  : 'La plupart des analyses sont réalisées sur prescription médicale. Les conditions indiquées (jeûne, horaire, type de recueil) sont indispensables à la fiabilité du résultat.'}
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {filters.map((item) => {
                const active = item === category;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCategory(item)}
                    className={`min-h-11 rounded-full border px-4 py-2 text-[12.5px] transition-colors ${
                      active
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:max-w-xs">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Rechercher une analyse"
                aria-label="Rechercher une analyse"
                className="field pl-11"
              />
            </div>
          </div>

          <p className="mt-6 text-[12px] uppercase tracking-[0.18em] text-muted-foreground">
            {total} analyse{total > 1 ? 's' : ''} affichée{total > 1 ? 's' : ''}
          </p>

          <div className="mt-6 space-y-12">
            {groups.map((group) => (
              <div key={group.category}>
                <div className="flex items-center gap-4">
                  <h2 className="font-display text-2xl tracking-tight text-foreground">{group.category}</h2>
                  <span className="h-px flex-1 bg-border/70" aria-hidden="true" />
                  <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {group.items.length}
                  </span>
                </div>

                <div className="mt-5 overflow-hidden rounded-2xl border border-border/70 bg-card">
                  {group.items.map((entry, index) => (
                    <div
                      key={entry.name}
                      className={`grid gap-2 px-5 py-4 md:grid-cols-12 md:items-center md:gap-4 ${
                        index > 0 ? 'border-t border-border/60' : ''
                      }`}
                    >
                      <div className={isPro ? 'md:col-span-6' : 'md:col-span-8'}>
                        <p className="text-[14px] text-foreground">{entry.name}</p>
                        {entry.requirement !== 'Sans condition' ? (
                          <p className="mt-1 text-[11.5px] text-muted-foreground">{entry.requirement}</p>
                        ) : null}
                      </div>
                      {isPro ? (
                        <div className="flex items-center gap-2 text-[12.5px] text-muted-foreground md:col-span-3">
                          <TestTube className="h-3.5 w-3.5 shrink-0 text-primary/60" />
                          {entry.sample}
                        </div>
                      ) : null}
                      <div
                        className={`flex items-center gap-2 text-[12.5px] text-muted-foreground md:justify-end ${
                          isPro ? 'md:col-span-3' : 'md:col-span-4'
                        }`}
                      >
                        <Clock className="h-3.5 w-3.5 shrink-0 text-primary/60" />
                        {entry.delay}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {groups.length === 0 ? (
              <div className="rounded-2xl border border-border/70 bg-card px-6 py-12 text-center">
                <p className="text-[14px] text-foreground">Aucune analyse ne correspond à votre recherche.</p>
                <p className="mx-auto mt-2 max-w-sm text-[13px] text-muted-foreground">
                  Essayez un autre terme, ou revenez à la liste complète du catalogue.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setCategory('Toutes');
                  }}
                  className="btn-ghost mt-5 min-h-11 px-5 text-[13px]"
                >
                  Réinitialiser la recherche
                </button>
              </div>
            ) : null}
          </div>

          <div className="mt-14 flex flex-col items-center gap-4 rounded-[1.5rem] bg-secondary/50 px-6 py-10 text-center">
            <p className="font-display text-2xl text-foreground">Besoin d’un prélèvement ?</p>
            <p className="max-w-lg text-[13.5px] leading-relaxed text-muted-foreground">
              Réservez votre créneau en ligne et consultez les conseils de préparation avant votre venue.
            </p>
            <Link to="/rendez-vous" className="btn-primary mt-2">
              <CalendarCheck className="h-4 w-4" /> Prendre rendez-vous
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}