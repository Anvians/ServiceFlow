import { useState } from 'react';
import Table from '../../components/admin/Table.jsx';
import LoadState from '../../components/ui/LoadState.jsx';
import Pagination from '../../components/ui/Pagination.jsx';
import SearchForm from '../../components/ui/SearchForm.jsx';
import useApi from '../../hooks/useApi.js';

export default function Customers() {
  const [query, setQuery] = useState({ q: '', page: 1 });
  const { data, ...request } = useApi(`/admin/customers?${new URLSearchParams(query)}`);

  return (
    <>
      <h1 className="mb-6 text-2xl">Customers</h1>
      <div className="mb-4">
        <SearchForm label="Name or email" onSearch={(q) => setQuery({ q, page: 1 })} />
      </div>
      <LoadState {...request} />
      {data && (
        <>
          <Table
            headings={['Name', 'Email', 'Phone', 'Bookings', 'Joined']}
            empty={data.items.length === 0 && 'No customers found.'}
          >
            {data.items.map((c) => (
              <tr key={c._id}>
                <td className="font-medium text-slate-900">{c.name}</td>
                <td>{c.email}</td>
                <td className="whitespace-nowrap">{c.phone}</td>
                <td>{c.bookings}</td>
                <td className="whitespace-nowrap">
                  {new Date(c.createdAt).toLocaleDateString('en-IN')}
                </td>
              </tr>
            ))}
          </Table>
          <Pagination
            page={query.page}
            pages={data.pages}
            onChange={(page) => setQuery({ ...query, page })}
          />
        </>
      )}
    </>
  );
}
