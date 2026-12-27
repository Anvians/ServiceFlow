import { Link } from 'react-router';
import StatusBadge from '../StatusBadge.jsx';
import Table from './Table.jsx';

export default function BookingRows({ items, empty }) {
  return (
    <Table
      headings={['Customer', 'Service', 'Visit', 'Status', 'Action']}
      empty={items.length === 0 && empty}
    >
      {items.map((b) => (
        <tr key={b._id}>
          <td className="font-medium text-slate-900">
            {b.customer?.name ?? 'Deleted user'}
          </td>
          <td>{b.serviceName}</td>
          <td className="whitespace-nowrap">
            {b.preferredDate} {b.preferredTime}
          </td>
          <td>
            <StatusBadge status={b.status} />
          </td>
          <td>
            <Link
              className="font-semibold text-brand-700"
              to={`/admin/bookings/${b._id}`}
            >
              View
            </Link>
          </td>
        </tr>
      ))}
    </Table>
  );
}
