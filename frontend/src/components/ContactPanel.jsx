import { Clock, Mail, MapPin } from 'lucide-react';
import { business } from '../config/business.js';

export default function ContactPanel() {
  return (
    <ul className="space-y-3">
      <li className="flex gap-3">
        <Mail aria-hidden="true" className="text-brand-600" />
        <a href={`mailto:${business.email}`}>{business.email}</a>
      </li>
      <li className="flex gap-3">
        <MapPin aria-hidden="true" className="text-brand-600" />
        <a href={business.mapUrl} target="_blank" rel="noreferrer" className="underline">
          {business.area} (open map)
        </a>
      </li>
      <li className="flex gap-3">
        <Clock aria-hidden="true" className="text-brand-600" />
        {business.hours}
      </li>
    </ul>
  );
}
