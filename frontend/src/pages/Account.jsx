import Button from '../components/ui/Button.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import Section from '../components/ui/Section.jsx';
import { useAuth } from '../context/authContext.js';

export default function Account() {
  const { user, logout } = useAuth();
  const rows = [
    ['Name', user.name],
    ['Email', user.email],
    ['Phone', user.phone],
    ['Account type', user.role === 'admin' ? 'Administrator' : 'Customer'],
  ];

  return (
    <>
      <PageHeader title="Your account" />
      <Section>
        <dl className="max-w-md space-y-3">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 border-b pb-2">
              <dt className="font-medium">{label}</dt>
              <dd className="break-all">{value}</dd>
            </div>
          ))}
        </dl>
        <Button variant="secondary" className="mt-6" onClick={logout}>
          Log out
        </Button>
      </Section>
    </>
  );
}
