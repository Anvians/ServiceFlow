const service = (slug, name, category, price, duration, description, includes) => ({
  slug,
  name,
  category,
  price,
  duration,
  description,
  includes,
});

export const starterServices = [
  service(
    'deep-home-cleaning',
    'Deep Home Cleaning',
    'Cleaning',
    2499,
    240,
    'Kitchen, bathrooms, floors and fixtures cleaned top to bottom.',
    ['Kitchen degreasing', 'Bathroom descaling', 'Floor scrubbing'],
  ),
  service(
    'ac-service-repair',
    'AC Service & Repair',
    'AC Repair',
    599,
    60,
    'Filter and coil cleaning, gas pressure check and fault diagnosis.',
    ['Filter cleaning', 'Coil wash', 'Cooling check'],
  ),
  service(
    'plumbing-visit',
    'Plumbing Visit',
    'Plumbing',
    349,
    60,
    'Leaks, blockages, taps and fittings fixed by a plumber.',
    ['Leak inspection', 'Minor fittings', 'Drain clearing'],
  ),
  service(
    'electrical-repair',
    'Electrical Repair',
    'Electrical',
    299,
    45,
    'Switches, sockets, fans and wiring faults handled safely.',
    ['Fault finding', 'Switch and socket replacement', 'Fan repair'],
  ),
];
