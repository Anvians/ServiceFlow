import { useSearchParams } from 'react-router';
import BookingRows from '../../components/admin/BookingRows.jsx';
import LoadState from '../../components/ui/LoadState.jsx';
import Pagination from '../../components/ui/Pagination.jsx';
import SearchForm from '../../components/ui/SearchForm.jsx';
import useApi from '../../hooks/useApi.js';

const statuses = ['pending', 'confirmed', 'completed', 'rejected', 'cancelled'];

export default function Bookings() {
  // Filters live in the address bar, so Back returns to the same view.
  const [params, setParams] = useSearchParams();
  const page = Number(params.get('page')) || 1;
  const { data, ...request } = useApi(`/bookings?${params}`);

  const update = (changes) => {
    const next = new URLSearchParams(params);
    Object.entries({ page: '', ...changes }).forEach(([key, value]) =>
      value ? next.set(key, value) : next.delete(key),
    );
    setParams(next);
  };

  return (
    <>
      <h1 className="mb-6 text-2xl">Bookings</h1>
      <div className="mb-4 flex flex-wrap gap-3">
        <SearchForm
          label="Name, service, address or phone"
          value={params.get('q') ?? ''}
          onSearch={(q) => update({ q })}
        />
        <select
          aria-label="Filter by status"
          value={params.get('status') ?? ''}
          onChange={(e) => update({ status: e.target.value })}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 capitalize"
        >
          <option value="">All statuses</option>
          {statuses.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <LoadState {...request} />
      {data && (
        <>
          <BookingRows items={data.items} empty="No bookings match." />
          <Pagination
            page={page}
            pages={data.pages}
            onChange={(p) => update({ page: p })}
          />
        </>
      )}
    </>
  );
}
