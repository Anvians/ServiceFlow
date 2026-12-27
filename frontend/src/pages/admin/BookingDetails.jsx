import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { api, errorMessage } from '../../api/client.js';
import StatusBadge from '../../components/StatusBadge.jsx';
import Button from '../../components/ui/Button.jsx';
import LoadState from '../../components/ui/LoadState.jsx';
import useApi from '../../hooks/useApi.js';
import { formatPrice } from '../../utils.js';

// Mirrors the server's rules, which are the ones enforced.
const actions = {
  pending: [
    ['confirmed', 'Confirm'],
    ['rejected', 'Reject'],
  ],
  confirmed: [
    ['completed', 'Mark completed'],
    ['cancelled', 'Cancel booking'],
  ],
};

export default function BookingDetails() {
  const { id } = useParams();
  const { data, ...request } = useApi(`/bookings/${encodeURIComponent(id)}`);
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const booking = data?.booking;

  const setStatus = async (status, label) => {
    if (['rejected', 'cancelled'].includes(status) && !window.confirm(`${label}?`))
      return;
    setBusy(true);
    try {
      await api.patch(`/bookings/${id}/status`, { status });
      setNotice(`Booking ${status}.`);
    } catch (error) {
      setNotice(errorMessage(error));
    }
    setBusy(false);
    request.reload();
  };

  const rows = booking && [
    ['Service', booking.serviceName],
    ['Price', formatPrice(booking.price)],
    ['Visit', `${booking.preferredDate} at ${booking.preferredTime}`],
    ['Customer', booking.customer?.name ?? 'Deleted user'],
    ['Email', booking.customer?.email],
    ['Contact phone', booking.phone],
    ['Address', booking.address],
    ['Notes', booking.notes || 'None'],
  ];

  return (
    <div className="max-w-2xl">
      <Link to="/admin/bookings" className="text-sm font-semibold text-brand-700">
        ← All bookings
      </Link>
      <h1 className="my-4 text-2xl">Booking details</h1>
      {notice && (
        <p role="status" className="mb-4 rounded-lg bg-brand-50 p-3">
          {notice}
        </p>
      )}
      <LoadState {...request} />
      {booking && (
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <StatusBadge status={booking.status} />
          <dl className="mt-4 space-y-3 text-sm">
            {rows.map(([label, value]) => (
              <div
                key={label}
                className="grid gap-1 border-b border-slate-100 pb-2 sm:grid-cols-3"
              >
                <dt className="font-medium text-slate-900">{label}</dt>
                <dd className="break-words whitespace-pre-line sm:col-span-2">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 flex flex-wrap gap-3">
            {actions[booking.status]?.map(([status, label], i) => (
              <Button
                key={status}
                variant={i ? 'secondary' : 'primary'}
                disabled={busy}
                onClick={() => setStatus(status, label)}
              >
                {label}
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
