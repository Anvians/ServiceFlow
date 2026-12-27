// Business rules. Change these per client, and mirror the slots in the frontend.
export const rules = {
  utcOffset: '+05:30', // India has no daylight saving, so a fixed offset is safe
  slots: [
    '09:00',
    '10:00',
    '11:00',
    '12:00',
    '13:00',
    '14:00',
    '15:00',
    '16:00',
    '17:00',
    '18:00',
  ],
  closedWeekdays: [0], // Sunday
  maxDaysAhead: 90,
  confirmedCancelHours: 2,
  maxOpenPerCustomer: 10,
};

// Today in the business's time zone, as yyyy-mm-dd (India: UTC+5:30).
export const businessToday = (now) =>
  new Date(now.getTime() + 330 * 60_000).toISOString().slice(0, 10);

export const slotStart = (date, time) => new Date(`${date}T${time}:00${rules.utcOffset}`);

export const canCancel = ({ status, preferredDate, preferredTime }, now = new Date()) => {
  if (status === 'pending') return true;
  if (status !== 'confirmed') return false;
  const hoursLeft = (slotStart(preferredDate, preferredTime) - now) / 3_600_000;
  return hoursLeft >= rules.confirmedCancelHours;
};
