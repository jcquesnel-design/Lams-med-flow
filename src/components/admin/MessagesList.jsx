import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Mail, Phone, Trash2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useToast } from '@/components/ui/use-toast';

const profileLabels = {
  patient: 'Patient',
  professionnel: 'Professionnel de santé',
  etablissement: 'Structure',
};

function SkeletonCard() {
  return (
    <div className="rounded-[1.25rem] border border-border/70 bg-card p-6">
      <div className="h-5 w-40 animate-pulse rounded bg-muted" />
      <div className="mt-3 h-3 w-24 animate-pulse rounded bg-muted" />
      <div className="mt-5 space-y-2">
        <div className="h-3 w-full animate-pulse rounded bg-muted" />
        <div className="h-3 w-3/4 animate-pulse rounded bg-muted" />
      </div>
    </div>
  );
}

export default function MessagesList() {
  const { toast } = useToast();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError(false);
    base44.entities.ContactMessage.list({ sort: '-created_date', limit: 100 })
      .then((page) => {
        if (active) setMessages(page.items);
      })
      .catch(() => {
        if (active) setLoadError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const toggleStatus = async (message) => {
    const next = message.status === 'traite' ? 'nouveau' : 'traite';
    try {
      await base44.entities.ContactMessage.update(message.id, { status: next });
      setMessages((prev) => prev.map((item) => (item.id === message.id ? { ...item, status: next } : item)));
      toast({ title: next === 'traite' ? 'Demande marquée comme traitée' : 'Demande rouverte' });
    } catch (err) {
      toast({ variant: 'destructive', title: 'Mise à jour impossible', description: 'Merci de réessayer.' });
    }
  };

  const remove = async (message) => {
    try {
      await base44.entities.ContactMessage.delete(message.id);
      setMessages((prev) => prev.filter((item) => item.id !== message.id));
      toast({ title: 'Demande supprimée' });
    } catch (err) {
      toast({ variant: 'destructive', title: 'Suppression impossible', description: 'Merci de réessayer.' });
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="rounded-2xl border border-destructive/30 bg-destructive/5 px-6 py-10 text-center">
        <p className="text-[14px] text-foreground">Les demandes n’ont pas pu être chargées.</p>
        <p className="mt-1 text-[13px] text-muted-foreground">Vérifiez votre connexion, puis réessayez.</p>
        <button
          type="button"
          onClick={() => setReloadKey((value) => value + 1)}
          className="btn-ghost mt-5 min-h-11 px-5 text-[13px]"
        >
          Réessayer
        </button>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="rounded-2xl border border-border/70 bg-card px-6 py-12 text-center">
        <p className="text-[14px] text-foreground">Aucune demande pour le moment.</p>
        <p className="mx-auto mt-2 max-w-sm text-[13px] text-muted-foreground">
          Les messages envoyés depuis le formulaire de contact apparaîtront ici.
        </p>
        <Link to="/#contact" className="btn-ghost mt-5 min-h-11 px-5 text-[13px]">
          Ouvrir le formulaire de contact
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {messages.map((message) => (
        <article key={message.id} className="rounded-[1.25rem] border border-border/70 bg-card p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-display text-xl leading-tight text-foreground">{message.full_name}</p>
              <p className="mt-1 text-[12px] text-muted-foreground">
                {profileLabels[message.profile] || 'Patient'} ·{' '}
                {message.created_date
                  ? new Date(message.created_date).toLocaleDateString('fr-FR', {
                      day: '2-digit',
                      month: 'long',
                      year: 'numeric',
                    })
                  : ''}
              </p>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.16em] ${
                message.status === 'traite' ? 'bg-secondary text-secondary-foreground' : 'bg-accent text-accent-foreground'
              }`}
            >
              {message.status === 'traite' ? 'Traité' : 'Nouveau'}
            </span>
          </div>

          {message.subject ? <p className="mt-4 text-[14px] font-medium text-foreground">{message.subject}</p> : null}
          <p className="mt-2 whitespace-pre-line break-words text-[13.5px] leading-relaxed text-muted-foreground">
            {message.message}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border/60 pt-4">
            <a
              href={`mailto:${message.email}`}
              className="inline-flex min-h-11 items-center gap-2 break-all text-[12.5px] text-foreground/80 hover:text-foreground"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" /> {message.email}
            </a>
            {message.phone ? (
              <a
                href={`tel:${message.phone}`}
                className="inline-flex min-h-11 items-center gap-2 text-[12.5px] text-foreground/80 hover:text-foreground"
              >
                <Phone className="h-3.5 w-3.5 shrink-0" /> {message.phone}
              </a>
            ) : null}

            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleStatus(message)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-[12px] text-foreground transition-colors hover:bg-secondary/60"
              >
                <Check className="h-3.5 w-3.5" />
                {message.status === 'traite' ? 'Rouvrir' : 'Marquer traité'}
              </button>
              <button
                type="button"
                onClick={() => remove(message)}
                aria-label="Supprimer la demande"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}