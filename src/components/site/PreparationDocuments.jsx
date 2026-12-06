import { Link } from 'react-router-dom';
import { FileText, FlaskConical, Tag } from 'lucide-react';
import { documents } from '@/data/practical';

export default function PreparationDocuments() {
  return (
    <div>
      <div className="flex items-center gap-3">
        <FileText className="h-4 w-4 text-primary" />
        <h3 className="font-display text-2xl tracking-tight text-foreground">Les documents à apporter</h3>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {documents.map((document, index) => (
          <div key={document.title} className="rounded-2xl border border-border/70 bg-card p-5">
            <span className="font-display text-lg text-primary/70">{`0${index + 1}`}</span>
            <p className="mt-3 text-[14px] text-foreground">{document.title}</p>
            <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">{document.text}</p>
          </div>
        ))}
      </div>

      <p className="mt-5 text-[12.5px] leading-relaxed text-muted-foreground">
        Une pièce d’identité peut vous être demandée pour le retrait des résultats.{' '}
        <Link to="/analyses" className="text-primary hover:underline">
          Vérifier les conditions d’une analyse
        </Link>
        .
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="flex items-start gap-3 rounded-2xl border border-border/70 bg-card px-5 py-4">
          <Tag className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <p className="text-[12.5px] leading-relaxed text-muted-foreground">
            Les tubes sont étiquetés au laboratoire, au moment du prélèvement, en votre présence. Pour un flacon
            apporté de chez vous (urines par exemple), inscrivez votre nom, votre prénom et votre date de naissance
            avant de le remettre.
          </p>
        </div>
        <div className="flex items-start gap-3 rounded-2xl border border-border/70 bg-card px-5 py-4">
          <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <p className="text-[12.5px] leading-relaxed text-muted-foreground">
            Les flacons pour les prélèvements à domicile sont fournis gratuitement par le laboratoire.
          </p>
        </div>
      </div>
    </div>
  );
}