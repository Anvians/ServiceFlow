import { Link } from 'react-router';
import { business } from '../../config/business.js';

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-brand-100">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div>
          <p className="text-lg font-bold text-white">{business.name}</p>
          <p className="mt-2 text-sm">{business.tagline}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
          <Link to="/services">Services</Link>
          <Link to="/about">About us</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <div className="text-sm">
          <p>{business.area}</p>
          <p>{business.hours}</p>
          <p>{business.email}</p>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs">
        Demo website. Business details and content are examples.
      </p>
    </footer>
  );
}
