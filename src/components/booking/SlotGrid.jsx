import { useState } from 'react';

export default function SlotGrid({ slots, taken, value, onChange, loading }) {
  const [takenSlot, setTakenSlot] = useState(null);

  if (loading) {
    return (
      <div className="flex justify-center py-10">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-border border-t-primary" />
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <p className="rounded-xl border border-border/70 bg-card px-5 py-8 text-center text-[13px] text-muted-foreground">
        Aucun créneau restant pour cette journée.
      </p>
    );
  }

  return (
    <>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-4">
        {slots.map((slot) => {
          const isTaken = taken.includes(slot);
          const active = slot === value;
          return (
            <button
              key={slot}
              type="button"
              aria-disabled={isTaken}
              aria-label={isTaken ? `${slot}, déjà pris` : slot}
              onClick={() => (isTaken ? setTakenSlot(slot) : onChange(slot))}
              className={`min-h-11 rounded-lg border px-1 py-1.5 text-[12px] transition-colors ${
                active
                  ? 'border-primary bg-primary text-primary-foreground'
                  : isTaken
                    ? 'cursor-not-allowed border-border/50 bg-muted text-muted-foreground/70'
                    : 'border-border bg-card text-foreground hover:border-primary/40 hover:bg-secondary/60'
              }`}
            >
              {isTaken ? (
                <span className="flex flex-col leading-tight">
                  <span className="line-through">{slot}</span>
                  <span className="text-[9.5px] uppercase tracking-[0.06em]">Déjà pris</span>
                </span>
              ) : (
                slot
              )}
            </button>
          );
        })}
      </div>

      {takenSlot ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 px-4"
          onClick={() => setTakenSlot(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="slot-taken-title"
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 text-center shadow-xl"
          >
            <p id="slot-taken-title" className="font-display text-xl text-foreground">
              Créneau indisponible
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
              Ce rendez-vous est déjà pris, veuillez choisir un autre créneau.
            </p>
            <button
              type="button"
              onClick={() => setTakenSlot(null)}
              className="btn-primary mt-5 min-h-11 w-full justify-center"
            >
              Fermer
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}