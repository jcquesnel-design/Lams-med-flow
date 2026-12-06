import { useEffect, useMemo, useState } from 'react';
import { Check, CalendarCheck, Clock, MapPin, AlertCircle } from 'lucide-react';
import PageHero from '@/components/site/PageHero';
import DayPicker from '@/components/booking/DayPicker';
import SlotGrid from '@/components/booking/SlotGrid';
import BookingForm from '@/components/booking/BookingForm';
import DocumentsReminder from '@/components/booking/DocumentsReminder';
import { base44 } from '@/api/base44Client';
import { getUpcomingDays, getSlotTimes, formatLongDate } from '@/data/schedule';
import { contact } from '@/data/site';

export default function RendezVous() {
  const days = useMemo(() => getUpcomingDays(14), []);
  const [date, setDate] = useState(days[0]?.iso ?? '');
  const [time, setTime] = useState('');
  const [taken, setTaken] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(true);
  const [slotsError, setSlotsError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(null);
  const [resetSignal, setResetSignal] = useState(0);

  useEffect(() => {
    let active = true;
    setLoadingSlots(true);
    setSlotsError(false);
    base44.functions
      .invoke('appointmentSlots', { start: days[0].iso, end: days[days.length - 1].iso })
      .then((response) => {
        if (active) setTaken(response.data?.taken ?? []);
      })
      .catch(() => {
        if (active) {
          setTaken([]);
          setSlotsError(true);
        }
      })
      .finally(() => {
        if (active) setLoadingSlots(false);
      });
    return () => {
      active = false;
    };
  }, [days, reloadKey]);

  const slots = useMemo(() => (date ? getSlotTimes(date) : []), [date]);

  const handleDateChange = (iso) => {
    setDate(iso);
    setTime('');
    setError('');
  };

  const handleSubmit = async (values) => {
    setError('');
    if (!date || !time) return;
    if (taken.includes(`${date}|${time}`)) {
      setError('Ce rendez-vous est déjà pris, veuillez choisir un autre créneau.');
      setTime('');
      return;
    }

    setSubmitting(true);
    try {
      const created = await base44.entities.Appointment.create({ ...values, date, time, status: 'confirme' });
      setTaken((prev) => [...prev, `${date}|${time}`]);
      setResetSignal((value) => value + 1);
      setConfirmed({ ...values, date, time });
      base44.functions
        .invoke('appointmentCalendar', { action: 'create', appointmentId: created.id })
        .catch(() => {});
    } catch (err) {
      setError('La réservation n’a pas abouti. Merci de réessayer ou de nous appeler.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Rendez-vous"
        title="Choisissez votre créneau de prélèvement."
        description="Les créneaux disponibles sont affichés en temps réel sur les 14 prochains jours ouvrés. Sélectionnez un jour, une heure, puis complétez vos coordonnées."
      >
        <DocumentsReminder />
      </PageHero>

      <section className="py-16 md:py-20">
        <div className="container-page">
          {confirmed ? (
            <div className="mx-auto max-w-xl rounded-[1.5rem] border border-primary/20 bg-secondary/50 px-8 py-10 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Check className="h-5 w-5" />
              </span>
              <h2 className="mt-5 font-display text-2xl text-foreground">Rendez-vous enregistré</h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
                Merci {confirmed.full_name}. Votre venue est confirmée le{' '}
                <span className="text-foreground">{formatLongDate(confirmed.date)}</span> à{' '}
                <span className="text-foreground">{confirmed.time}</span>.
              </p>
              <div className="mt-6 rounded-xl border border-border/70 bg-card px-5 py-4 text-left">
                <p className="text-[12px] text-muted-foreground">
                  N’oubliez pas d’apporter votre carte Vitale, votre carte de mutuelle et votre ordonnance.
                  Présentez-vous quelques minutes avant l’heure choisie.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setConfirmed(null);
                  setTime('');
                }}
                className="btn-ghost mt-6"
              >
                Réserver un autre créneau
              </button>
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <CalendarCheck className="h-4 w-4 text-primary" />
                  <h2 className="font-display text-2xl tracking-tight text-foreground">Créneaux disponibles</h2>
                </div>

                <div className="mt-6">
                  <DayPicker days={days} value={date} onChange={handleDateChange} />
                </div>

                <div className="mt-5 rounded-[1.25rem] border border-border/70 bg-card p-5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-[13px] text-foreground">{date ? formatLongDate(date) : '—'}</p>
                    <p className="flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" /> créneaux de 15 min
                    </p>
                  </div>
                  <div className="mt-4">
                    {slotsError ? (
                      <div className="rounded-xl border border-destructive/30 bg-destructive/5 px-5 py-6 text-center">
                        <p className="text-[13px] text-foreground">Les créneaux n’ont pas pu être chargés.</p>
                        <p className="mt-1 text-[12px] text-muted-foreground">
                          Vérifiez votre connexion, puis réessayez.
                        </p>
                        <button
                          type="button"
                          onClick={() => setReloadKey((value) => value + 1)}
                          className="btn-ghost mt-4 min-h-11 px-5 text-[13px]"
                        >
                          Réessayer
                        </button>
                      </div>
                    ) : (
                      <SlotGrid
                        slots={slots}
                        taken={taken.filter((key) => key.startsWith(`${date}|`)).map((key) => key.split('|')[1])}
                        value={time}
                        onChange={setTime}
                        loading={loadingSlots}
                      />
                    )}
                  </div>
                </div>

                <div className="mt-6 rounded-xl bg-secondary/50 px-5 py-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <p className="text-[12.5px] leading-relaxed text-muted-foreground">
                      Laboratoire LAMS, Toulouse. Prélèvements sur rendez-vous, aux horaires ci-dessous.
                    </p>
                  </div>
                  <ul className="mt-3 space-y-1 border-t border-border/60 pt-3">
                    {contact.samplingHours.map((slot) => (
                      <li
                        key={slot.day}
                        className="flex flex-col gap-0.5 text-[12.5px] sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                      >
                        <span className="text-muted-foreground">{slot.day}</span>
                        <span className="text-foreground">{slot.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-[1.5rem] border border-border/70 bg-card p-6 md:p-7">
                  <h2 className="font-display text-2xl tracking-tight text-foreground">Vos coordonnées</h2>
                  <p className="mt-2 text-[12.5px] text-muted-foreground">
                    {date && time ? (
                      <>
                        Créneau sélectionné : <span className="text-foreground">{time}</span>, {formatLongDate(date)}
                      </>
                    ) : (
                      'Aucun créneau sélectionné pour l’instant.'
                    )}
                  </p>

                  <div className="mt-5">
                    <BookingForm
                      onSubmit={handleSubmit}
                      submitting={submitting}
                      selectedDate={date}
                      selectedTime={time}
                      resetSignal={resetSignal}
                    />
                  </div>

                  {error ? (
                    <p className="mt-4 flex items-start gap-2 text-[12px] text-destructive">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      {error}
                    </p>
                  ) : null}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}