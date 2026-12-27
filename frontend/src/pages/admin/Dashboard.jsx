import BookingRows from '../../components/admin/BookingRows.jsx';
import LoadState from '../../components/ui/LoadState.jsx';
import useApi from '../../hooks/useApi.js';

export default function Dashboard() {
  const { data, ...request } = useApi('/admin/dashboard');
  const cards = data && [
    ['Total bookings', data.total],
    ['Pending', data.byStatus.pending],
    ['Confirmed', data.byStatus.confirmed],
    ['Completed', data.byStatus.completed],
    ['Customers', data.customers],
  ];

  return (
    <>
      <h1 className="mb-6 text-2xl">Dashboard</h1>
      <LoadState {...request} />
      {data && (
        <>
          <dl className="grid grid-cols-2 gap-4 lg:grid-cols-5">
            {cards.map(([label, value]) => (
              <div
                key={label}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <dt className="text-sm">{label}</dt>
                <dd className="mt-1 text-3xl font-semibold text-slate-900">{value}</dd>
              </div>
            ))}
          </dl>
          <h2 className="mt-8 mb-3 text-lg">Recent bookings</h2>
          <BookingRows items={data.recent} empty="No bookings yet." />
        </>
      )}
    </>
  );
}
