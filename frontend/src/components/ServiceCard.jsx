import { Droplets, Sparkles, Wind, Wrench, Zap } from 'lucide-react';
import { Link } from 'react-router';
import { formatDuration, formatPrice } from '../utils.js';

const icons = {
  Cleaning: Sparkles,
  'AC Repair': Wind,
  Plumbing: Droplets,
  Electrical: Zap,
};

export default function ServiceCard({ service }) {
  const Icon = icons[service.category] || Wrench;
  return (
    <Link
      to={`/services/${service.slug}`}
      className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md"
    >
      {service.image ? (
        <img
          src={service.image}
          alt=""
          loading="lazy"
          className="h-32 w-full rounded-lg object-cover"
        />
      ) : (
        <span className="grid size-11 place-items-center rounded-lg bg-brand-100 text-brand-700">
          <Icon aria-hidden="true" />
        </span>
      )}
      <h3 className="mt-4 text-lg">{service.name}</h3>
      <p className="mt-2 flex-1 text-sm">{service.description}</p>
      <p className="mt-4 text-sm">
        From <strong className="text-slate-900">{formatPrice(service.price)}</strong> ·{' '}
        {formatDuration(service.duration)}
      </p>
    </Link>
  );
}
