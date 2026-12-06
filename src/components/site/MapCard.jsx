import { ExternalLink, MapPin } from 'lucide-react';
import { contact } from '@/data/site';

export default function MapCard() {
  return (
    <div className="overflow-hidden rounded-[1.5rem] border border-border/70 bg-card">
      <iframe
        title="Plan d’accès au laboratoire LAMS"
        src={contact.mapEmbed}
        loading="lazy"
        className="h-64 w-full border-0 sm:h-72"
      />
      <div className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-2 text-[12.5px] leading-relaxed text-muted-foreground">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
          {contact.street}, {contact.postalCode} {contact.city}
        </p>
        <a
          href={contact.mapLink}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 text-[12.5px] text-primary transition-colors hover:underline"
        >
          Ouvrir le plan <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
      <p className="px-5 pb-4 text-[11px] leading-relaxed text-muted-foreground">
        Localisation indicative : adresse fictive, dans le cadre du projet pédagogique.
      </p>
    </div>
  );
}