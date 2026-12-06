export const openingHours = {
  0: [],
  1: [['07:30', '18:30']],
  2: [['07:30', '18:30']],
  3: [['07:30', '18:30']],
  4: [['07:30', '18:30']],
  5: [['07:30', '18:30']],
  6: [['08:00', '12:00']],
};

const SLOT_MINUTES = 15;

const toMinutes = (value) => {
  const [hours, minutes] = value.split(':').map(Number);
  return hours * 60 + minutes;
};

const toTime = (totalMinutes) =>
  `${String(Math.floor(totalMinutes / 60)).padStart(2, '0')}:${String(totalMinutes % 60).padStart(2, '0')}`;

export function getSlotTimes(isoDate) {
  const date = new Date(`${isoDate}T00:00:00`);
  const ranges = openingHours[date.getDay()] || [];
  const now = new Date();
  const isToday = date.toDateString() === now.toDateString();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const slots = [];

  ranges.forEach(([start, end]) => {
    for (let minutes = toMinutes(start); minutes < toMinutes(end); minutes += SLOT_MINUTES) {
      if (isToday && minutes <= nowMinutes) continue;
      slots.push(toTime(minutes));
    }
  });

  return slots;
}

export function getUpcomingDays(count = 14) {
  const days = [];
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);

  while (days.length < count) {
    const iso = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}-${String(
      cursor.getDate()
    ).padStart(2, '0')}`;

    if ((openingHours[cursor.getDay()] || []).length > 0 && getSlotTimes(iso).length > 0) {
      days.push({
        iso,
        dayNumber: String(cursor.getDate()).padStart(2, '0'),
        weekday: cursor.toLocaleDateString('fr-FR', { weekday: 'short' }),
        month: cursor.toLocaleDateString('fr-FR', { month: 'short' }),
      });
    }

    cursor.setDate(cursor.getDate() + 1);
  }

  return days;
}

export function formatLongDate(isoDate) {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export const appointmentReasons = [
  { value: 'prise-de-sang', label: 'Prise de sang' },
  { value: 'analyse-specifique', label: 'Analyse spécifique' },
  { value: 'partenaire', label: 'Prélèvement pour une structure partenaire' },
  { value: 'autre', label: 'Autre demande' },
];