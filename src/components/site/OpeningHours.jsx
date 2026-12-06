import { Clock } from 'lucide-react';

export default function OpeningHours({ title, hours, className = '' }) {
  return (
    <div className={`rounded-2xl border border-border/70 bg-card px-5 py-4 ${className}`}>
      <div className="flex items-center gap-4">
        <Clock className="h-4 w-4 shrink-0 text-primary" />
        <p className="text-sm text-foreground">{title}</p>
      </div>
      <ul className="mt-4 space-y-2 border-t border-border/60 pt-4">
        {hours.map((slot) => (
          <li
            key={slot.day}
            className="flex flex-col gap-0.5 text-[13px] sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
          >
            <span className="text-muted-foreground">{slot.day}</span>
            <span className="text-foreground">{slot.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}