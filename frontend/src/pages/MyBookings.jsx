import { useState } from 'react';
import { api, errorMessage } from '../api/client.js';
import StatusBadge from '../components/StatusBadge.jsx';
import Button from '../components/ui/Button.jsx';
import LoadState from '../components/ui/LoadState.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import Pagination from '../components/ui/Pagination.jsx';
import Section from '../components/ui/Section.jsx';
import useApi from '../hooks/useApi.js';
import { formatPrice } from '../utils.js';

export default function MyBookings() {
  const [page, setPage] = useState(1);
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState('');
  const { data, ...request } = useApi(`/bookings/my-bookings?page=${page}`);

  const cancel = async (booking) => {
    if (!window.confirm(`Cancel your ${booking.serviceName} booking?`)) return;
    setBusy(booking._id);
    try {
      await api.patch(`/bookings/${booking._id}/cancel`);
      setNotice('Booking cancelled.');
    } catch (error) {
      setNotice(errorMessage(error));
    }
    setBusy('');
    request.reload();
  };

  return (
    <>
      <PageHeader title="My bookings" />
      <Section>
        {notice && (
          <p role="status" className="mb-4 rounded-lg bg-brand-50 p-3">
            {notice}
          </p>
        )}
        <LoadState {...request} />
        {data?.items.length === 0 && (
          <div className="text-center">
            <p>You have no bookings yet.</p>
            <Button to="/services" className="mt-4">
              Browse services
            </Button>
          </div>
        )}
        <ul className="space-y-4">
          {data?.items.map((b) => (
            <li key={b._id} className="rounded-xl border border-slate-200 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg">{b.serviceName}</h2>
                <StatusBadge status={b.status} />
              </div>
              <p className="mt-2 text-sm">
                {b.preferredDate} at {b.preferredTime} · {formatPrice(b.price)}
              </p>
              <p className="text-sm break-words">{b.address}</p>
              {b.canCancel && (
                <Button
                  variant="secondary"
                  className="mt-3"
                  disabled={busy === b._id}
                  onClick={() => cancel(b)}
                >
                  Cancel booking
                </Button>
              )}
            </li>
          ))}
        </ul>
        <Pagination page={page} pages={data?.pages} onChange={setPage} />
      </Section>
    </>
  );
}
