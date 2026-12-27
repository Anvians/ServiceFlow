// Demo business details. Replace these for each client.
export const business = {
  name: 'ServiceFlow',
  tagline: 'Home services, booked without the back and forth.',
  email: 'hello@serviceflow.example',
  area: 'Mumbai',
  hours: 'Mon–Sat, 9:00–19:00',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mumbai',
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER || '',
};

export const whatsappLink = (text) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;
