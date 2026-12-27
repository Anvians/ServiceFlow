import { Bell } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { api } from '../api/client.js';

// Checks on navigation, once a minute, and whenever something is marked as read.
export default function NotificationBell({ to, className = '', onClick }) {
  const [unread, setUnread] = useState(0);
  const { pathname } = useLocation();

  useEffect(() => {
    let active = true;
    const check = () =>
      api
        .get('/notifications')
        .then(({ data }) => active && setUnread(data.unread))
        .catch(() => {}); // the badge is optional; pages report their own errors
    check();
    const timer = setInterval(() => !document.hidden && check(), 60_000);
    window.addEventListener('notifications-changed', check);
    return () => {
      active = false;
      clearInterval(timer);
      window.removeEventListener('notifications-changed', check);
    };
  }, [pathname]);

  return (
    <Link
      to={to}
      onClick={onClick}
      aria-label={`Notifications, ${unread} unread`}
      className={`relative inline-flex p-2 ${className}`}
    >
      <Bell aria-hidden="true" className="size-5" />
      {unread > 0 && (
        <span className="absolute top-0 right-0 min-w-4 rounded-full bg-accent-500 px-1 text-center text-[10px] font-bold text-slate-900">
          {unread > 9 ? '9+' : unread}
        </span>
      )}
    </Link>
  );
}
