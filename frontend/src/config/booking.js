// Mirrors backend/src/config/booking.js. The server has the final say.
export const slots = [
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
];

// A yyyy-mm-dd date in India time, a number of days from now.
export const businessDate = (daysAhead = 0) =>
  new Date(Date.now() + (5.5 * 60 + daysAhead * 24 * 60) * 60_000)
    .toISOString()
    .slice(0, 10);
