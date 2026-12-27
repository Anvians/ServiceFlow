import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { business } from '../../config/business.js';
import { useAuth } from '../../context/authContext.js';
import NotificationBell from '../NotificationBell.jsx';
import Button from '../ui/Button.jsx';

const links = [
  ['/', 'Home'],
  ['/services', 'Services'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-4 py-3">
        <Link to="/" onClick={close} className="text-xl font-bold text-brand-700">
          {business.name}
        </Link>
        {user && (
          <NotificationBell
            to={user.role === 'admin' ? '/admin/notifications' : '/notifications'}
            onClick={close}
            className="ml-auto md:order-last md:ml-3"
          />
        )}
        <button
          type="button"
          className="p-2 md:hidden"
          aria-expanded={open}
          aria-controls="main-menu"
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <div
          id="main-menu"
          className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 pt-4 md:flex md:w-auto md:flex-row md:items-center md:pt-0`}
        >
          {(user?.role === 'customer'
            ? [...links, ['/my-bookings', 'My bookings']]
            : links
          ).map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={close}
              className={({ isActive }) =>
                `text-sm font-medium ${isActive ? 'text-brand-700' : 'text-slate-600 hover:text-slate-900'}`
              }
            >
              {label}
            </NavLink>
          ))}
          <Button
            to={user ? (user.role === 'admin' ? '/admin' : '/account') : '/login'}
            variant="secondary"
            onClick={close}
          >
            {user ? (user.role === 'admin' ? 'Admin panel' : 'My account') : 'Log in'}
          </Button>
          <Button to="/services" onClick={close}>
            Book a service
          </Button>
        </div>
      </nav>
    </header>
  );
}
