import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Mail, Phone, Trash2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useToast } from '@/components/ui/use-toast';
import { appointmentReasons, formatLongDate } from '@/data/schedule';

const reasonLabels = Object.fromEntries(appointmentReasons.map((item) => [item.value, item.label]));

function SkeletonRow() {
  return (
    <div className="rounded-[1.25rem] border border-border/70 bg-card px-6 py-5">
      <div className="h-4 w-48 animate-pulse rounded bg-muted" />
      <div className="mt-3 h-3 w-32 animate-pulse rounded bg-muted" />
    </div>
  );
}

export default function AppointmentsPanel() {
  const { toast } = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError(false);
    base44.entities.Appointment.list({ sort: 'date', limit: 100 })
      .then((page) => {
        if (active) setItems(page.items);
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

  const toggleStatus = async (appointment) => {
    const next = appointment.status === 'annule' ? 'confirme' : 'annule';
    try {
      await base44.entities.Appointment.update(appointment.id, { status: next });
      setItems((prev) => prev.map((item) => (item.id === appointment.id ? { ...item, status: next } : item)));
      toast({ title: next === 'annule' ? 'Rendez-vous annulé' : 'Rendez-vous rétabli' });
      base44.functions
        .invoke('appointmentCalendar', {
          action: next === 'annule' ? 'delete' : 'create',
          appointmentId: appointment.id,
        })
        .catch(() => {});
    } catch (err) {
      toast({ variant: 'destructive', title: 'Mise à jour impossible', description: 'Merci de réessayer.' });
    }
  };

  const remove = async (appointment) => {
    try {
      await base44.functions
        .invoke('appointmentCalendar', { action: 'delete', appointmentId: appointment.id })
        .catch(() => {});
      await base44.entities.Appointment.delete(appointment.id);
      setItems((prev) => prev.filter((item) => item.id !== appointment.id));
      toast({ title: 'Rendez-vous supprimé' });
    } catch (err) {
      toast({ variant: 'destructive', title: 'Suppression impossible', description: 'Merci de réessayer.' });
    }
  };

  if (loading) {
    return (
      <div className="space-y-3">
        <SkeletonRow />
        <SkeletonRow />
        <SkeletonRow />
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="rounded-2xl border border-destructive/30 bg-destructive/5 px-6 py-10 text-center">
        <p className="text-[14px] text-foreground">Les rendez-vous n’ont pas pu être chargés.</p>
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

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-border/70 bg-card px-6 py-12 text-center">
        <p className="text-[14px] text-foreground">Aucun rendez-vous enregistré.</p>
        <p className="mx-auto mt-2 max-w-sm text-[13px] text-muted-foreground">
          Les réservations effectuées depuis la page Rendez-vous apparaîtront ici.
        </p>
        <Link to="/rendez-vous" className="btn-ghost mt-5 min-h-11 px-5 text-[13px]">
          Ouvrir la prise de rendez-vous
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((appointment) => (
        <article
          key={appointment.id}
          className="flex flex-wrap items-center gap-4 rounded-[1.25rem] border border-border/70 bg-card px-5 py-5 sm:px-6"
        >
          <div className="min-w-[140px]">
            <p className="text-[13.5px] text-foreground">{formatLongDate(appointment.date)}</p>
            <p className="mt-0.5 font-display text-lg leading-none text-primary">{appointment.time}</p>
          </div>

          <div className="min-w-[140px] flex-1">
            <p className="text-[13.5px] text-foreground">{appointment.full_name}</p>
            <p className="mt-0.5 text-[11.5px] text-muted-foreground">
              {reasonLabels[appointment.reason] || 'Prise de sang'}
            </p>
            {appointment.notes ? (
              <p className="mt-1 text-[11.5px] italic text-muted-foreground">{appointment.notes}</p>
            ) : null}
            {appointment.calendar_sync_error ? (
              <p className="mt-1 text-[11px] text-destructive">
                Agenda non synchronisé : {appointment.calendar_sync_error}
              </p>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[12px] text-muted-foreground">
            <a
              href={`mailto:${appointment.email}`}
              className="inline-flex min-h-11 items-center gap-1.5 break-all hover:text-foreground"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" /> {appointment.email}
            </a>
            {appointment.phone ? (
              <a
                href={`tel:${appointment.phone}`}
                className="inline-flex min-h-11 items-center gap-1.5 hover:text-foreground"
              >
                <Phone className="h-3.5 w-3.5 shrink-0" /> {appointment.phone}
              </a>
            ) : null}
          </div>

          <span
            className={`rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.16em] ${
              appointment.status === 'annule' ? 'bg-muted text-muted-foreground' : 'bg-accent text-accent-foreground'
            }`}
          >
            {appointment.status === 'annule' ? 'Annulé' : 'Confirmé'}
          </span>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleStatus(appointment)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-[12px] text-foreground transition-colors hover:bg-secondary/60"
            >
              <Check className="h-3.5 w-3.5" />
              {appointment.status === 'annule' ? 'Rétablir' : 'Annuler'}
            </button>
            <button
              type="button"
              onClick={() => remove(appointment)}
              aria-label="Supprimer le rendez-vous"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}