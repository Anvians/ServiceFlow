import { useState } from 'react';
import { Link } from 'react-router';
import { api, errorMessage } from '../api/client.js';
import Button from '../components/ui/Button.jsx';
import LoadState from '../components/ui/LoadState.jsx';
import { useAuth } from '../context/authContext.js';
import useApi from '../hooks/useApi.js';

export default function Notifications() {
  const { user } = useAuth();
  const { data, ...request } = useApi('/notifications');
  const [problem, setProblem] = useState('');

  const mark = async (path, reload = true) => {
    setProblem('');
    try {
      await api.patch(path);
      window.dispatchEvent(new Event('notifications-changed'));
      if (reload) request.reload();
    } catch (error) {
      setProblem(errorMessage(error));
    }
  };

  const target = (n) =>
    user.role === 'admin' ? `/admin/bookings/${n.booking}` : '/my-bookings';

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl">Notifications</h1>
        {data?.unread > 0 && (
          <Button variant="secondary" onClick={() => mark('/notifications/read-all')}>
            Mark all as read
          </Button>
        )}
      </div>
      {problem && (
        <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-red-800">
          {problem}
        </p>
      )}
      <LoadState {...request} />
      {data?.items.length === 0 && <p>You have no notifications yet.</p>}
      <ul className="space-y-3">
        {data?.items.map((n) => (
          <li key={n._id}>
            <Link
              to={target(n)}
              onClick={() => !n.read && mark(`/notifications/${n._id}/read`, false)}
              className={`block rounded-xl border p-4 ${n.read ? 'border-slate-200 bg-white' : 'border-brand-600 bg-brand-50'}`}
            >
              <span className="block break-words">
                {!n.read && <span className="sr-only">Unread: </span>}
                {n.message}
              </span>
              <span className="mt-1 block text-xs text-slate-500">
                {new Date(n.createdAt).toLocaleString('en-IN')}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
