import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { api, errorMessage } from '../../api/client.js';
import Table from '../../components/admin/Table.jsx';
import Button from '../../components/ui/Button.jsx';
import LoadState from '../../components/ui/LoadState.jsx';
import useApi from '../../hooks/useApi.js';
import { formatPrice } from '../../utils.js';

export default function AdminServices() {
  const { data, ...request } = useApi('/admin/services');
  const [notice, setNotice] = useState(useLocation().state?.notice ?? '');

  const remove = async (service) => {
    if (!window.confirm(`Delete ${service.name}?`)) return;
    try {
      const result = await api.delete(`/services/${service._id}`);
      setNotice(
        result.data.deleted
          ? 'Service deleted.'
          : 'This service has bookings, so it was hidden instead.',
      );
    } catch (error) {
      setNotice(errorMessage(error));
    }
    request.reload();
  };

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl">Services</h1>
        <Button to="/admin/services/new">Add service</Button>
      </div>
      {notice && (
        <p role="status" className="mb-4 rounded-lg bg-brand-50 p-3">
          {notice}
        </p>
      )}
      <LoadState {...request} />
      {data && (
        <Table
          headings={['Name', 'Category', 'Price', 'Visibility', 'Actions']}
          empty={data.items.length === 0 && 'No services yet. Add your first one.'}
        >
          {data.items.map((s) => (
            <tr key={s._id}>
              <td className="font-medium text-slate-900">{s.name}</td>
              <td>{s.category}</td>
              <td>{formatPrice(s.price)}</td>
              <td>{s.isActive ? 'Visible' : 'Hidden'}</td>
              <td className="whitespace-nowrap">
                <Link
                  className="font-semibold text-brand-700"
                  to={`/admin/services/${s._id}`}
                >
                  Edit
                </Link>
                <button
                  type="button"
                  className="ml-4 font-semibold text-red-700"
                  onClick={() => remove(s)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
