import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

const isIsoDate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value);

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));
    const start = String(body.start || '');
    const end = String(body.end || '');

    if (!isIsoDate(start) || !isIsoDate(end)) {
      return Response.json({ error: 'start and end must be YYYY-MM-DD' }, { status: 400 });
    }

    const { items } = await base44.asServiceRole.entities.Appointment.filter(
      { date: { $gte: start, $lte: end }, status: 'confirme' },
      { limit: 2000 }
    );

    return Response.json({ taken: items.map((item) => `${item.date}|${item.time}`) });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}