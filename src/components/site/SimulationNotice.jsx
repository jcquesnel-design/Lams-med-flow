export default function SimulationNotice({ variant = 'top' }) {
  if (variant === 'top') {
    return (
      <div className="border-b border-destructive/20 bg-destructive/10 px-4 py-1.5">
        <p className="text-center text-[10px] font-bold uppercase leading-tight tracking-[0.12em] text-destructive">
          Laboratoire factice · Interface de simulation pour un projet · Aucune analyse réelle
        </p>
      </div>
    );
  }

  return (
    <p className="text-center text-[11px] font-bold leading-relaxed text-destructive">
      Laboratoire factice : LAMS n’existe pas et ne réalise aucune analyse biologique réelle. Ce site est une
      interface de simulation conçue uniquement dans le cadre d’un projet et ne peut en aucun cas servir de
      laboratoire d’analyses.
    </p>
  );
}