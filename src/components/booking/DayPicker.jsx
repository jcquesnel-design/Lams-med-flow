export default function DayPicker({ days, value, onChange }) {
  return (
    <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
      {days.map((day) => {
        const active = day.iso === value;
        return (
          <button
            key={day.iso}
            type="button"
            onClick={() => onChange(day.iso)}
            className={`flex min-w-[70px] shrink-0 flex-col items-center rounded-xl border px-3 py-2.5 transition-colors ${
              active
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-foreground hover:border-primary/30'
            }`}
          >
            <span className="text-[10px] uppercase tracking-[0.14em] opacity-70">{day.weekday}</span>
            <span className="mt-1 font-display text-lg leading-none">{day.dayNumber}</span>
            <span className="mt-1 text-[10px] opacity-70">{day.month}</span>
          </button>
        );
      })}
    </div>
  );
}