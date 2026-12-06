import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

const TIME_ZONE = 'Europe/Paris';
const DURATION_MINUTES = 15;
const CALENDAR = 'primary';

const REASON_LABELS = {
  'prise-de-sang': 'Prise de sang',
  'analyse-specifique': 'Analyse spécifique',
  partenaire: 'Prélèvement pour une structure partenaire',
  autre: 'Autre demande',
};

function addMinutes(time, minutes) {
  const [hours, mins] = String(time).split(':').map(Number);
  const total = hours * 60 + mins + minutes;
  return `${String(Math.floor(total / 60) % 24).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

function buildEvent(appointment) {
  const isNew = appointment.patient_type !== 'connu';
  const patientLabel = isNew ? 'Nouveau patient' : 'Patient connu';
  const analyses = (appointment.analyses || '').trim() || REASON_LABELS[appointment.reason] || 'Prélèvement';
  const description = [
    `Patient : ${appointment.full_name}`,
    patientLabel,
    `Analyses : ${analyses}`,
    appointment.phone ? `Téléphone : ${appointment.phone}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  return {
    summary: `RDV – ${appointment.full_name} – ${patientLabel}`,
    description,
    start: { dateTime: `${appointment.date}T${appointment.time}:00`, timeZone: TIME_ZONE },
    end: { dateTime: `${appointment.date}T${addMinutes(appointment.time, DURATION_MINUTES)}:00`, timeZone: TIME_ZONE },
  };
}

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));
    const { action, appointmentId } = body || {};

    if (!appointmentId || !['create', 'delete'].includes(action)) {
      return Response.json({ error: 'Requête invalide' }, { status: 400 });
    }

    const appointment = await base44.asServiceRole.entities.Appointment.get(appointmentId).catch((e) =>
      e.status === 404 ? null : Promise.reject(e)
    );
    if (!appointment) {
      return Response.json({ error: 'Rendez-vous introuvable' }, { status: 404 });
    }

    if (action === 'delete') {
      const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
      if (!user || user.role !== 'admin') {
        return Response.json({ error: 'Action réservée à l’administrateur' }, { status: 403 });
      }
      if (!appointment.calendar_event_id) {
        return Response.json({ ok: true, skipped: true });
      }
      try {
        const { accessToken } = await base44.asServiceRole.connectors.getConnection('googlecalendar');
        const response = await fetch(
          `https://www.googleapis.com/calendar/v3/calendars/${CALENDAR}/events/${encodeURIComponent(appointment.calendar_event_id)}`,
          {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${accessToken}` },
            signal: AbortSignal.timeout(10000),
          }
        );
        if (!response.ok && response.status !== 404 && response.status !== 410) {
          const detail = await response.text();
          const message = `Suppression agenda : ${response.status} ${detail.slice(0, 180)}`.trim();
          await base44.asServiceRole.entities.Appointment.update(appointmentId, { calendar_sync_error: message });
          return Response.json({ ok: false, error: message });
        }
        await base44.asServiceRole.entities.Appointment.update(appointmentId, {
          calendar_event_id: '',
          calendar_sync_error: '',
        });
        return Response.json({ ok: true });
      } catch (error) {
        await base44.asServiceRole.entities.Appointment.update(appointmentId, {
          calendar_sync_error: `Suppression agenda : ${error.message}`,
        }).catch(() => {});
        return Response.json({ ok: false, error: error.message });
      }
    }

    if (appointment.status === 'annule' || appointment.calendar_event_id) {
      return Response.json({ ok: true, skipped: true });
    }

    try {
      const { accessToken } = await base44.asServiceRole.connectors.getConnection('googlecalendar');
      const response = await fetch(`https://www.googleapis.com/calendar/v3/calendars/${CALENDAR}/events`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(buildEvent(appointment)),
        signal: AbortSignal.timeout(10000),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const message = `Création agenda : ${response.status} ${data?.error?.message || ''}`.trim();
        await base44.asServiceRole.entities.Appointment.update(appointmentId, { calendar_sync_error: message });
        return Response.json({ ok: false, error: message });
      }
      await base44.asServiceRole.entities.Appointment.update(appointmentId, {
        calendar_event_id: data.id || '',
        calendar_sync_error: '',
      });
      return Response.json({ ok: true, eventId: data.id });
    } catch (error) {
      await base44.asServiceRole.entities.Appointment.update(appointmentId, {
        calendar_sync_error: `Création agenda : ${error.message}`,
      }).catch(() => {});
      return Response.json({ ok: false, error: error.message });
    }
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}