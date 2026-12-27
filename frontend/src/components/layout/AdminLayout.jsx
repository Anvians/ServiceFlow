import { CalendarCheck, LayoutDashboard, LogOut, Users, Wrench } from 'lucide-react';
import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router';
import { business } from '../../config/business.js';
import { useAuth } from '../../context/authContext.js';
import NotificationBell from '../NotificationBell.jsx';

const links = [
  ['/admin', 'Dashboard', LayoutDashboard],
  ['/admin/bookings', 'Bookings', CalendarCheck],
  ['/admin/services', 'Services', Wrench],
  ['/admin/customers', 'Customers', Users],
];

export default function AdminLayout() {
  const { logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-100 md:flex">
      <aside className="bg-slate-900 p-4 text-slate-300 md:w-56 md:shrink-0">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-lg font-bold text-white">
            {business.name} <span className="text-xs text-accent-500">Admin</span>
          </Link>
          <NotificationBell to="/admin/notifications" />
        </div>
        <nav aria-label="Admin" className="mt-4 flex flex-wrap gap-1 md:flex-col">
          {links.map(([to, label, Icon]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/admin'}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${isActive ? 'bg-brand-600 text-white' : 'hover:bg-slate-800'}`
              }
            >
              <Icon aria-hidden="true" className="size-4" />
              {label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={logout}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-slate-800"
          >
            <LogOut aria-hidden="true" className="size-4" />
            Log out
          </button>
        </nav>
      </aside>
      <main className="min-w-0 flex-1 p-4 md:p-8">
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  );
}
