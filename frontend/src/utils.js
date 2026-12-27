const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export const formatPrice = (value) => inr.format(value);

export const formatDuration = (minutes) =>
  minutes < 60 ? `${minutes} min` : `${minutes / 60} hr`;
