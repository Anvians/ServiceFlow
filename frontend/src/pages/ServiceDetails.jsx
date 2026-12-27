import { Check } from 'lucide-react';
import { useParams } from 'react-router';
import Button from '../components/ui/Button.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import Section from '../components/ui/Section.jsx';
import { business, whatsappLink } from '../config/business.js';
import LoadState from '../components/ui/LoadState.jsx';
import { useAuth } from '../context/authContext.js';
import useApi from '../hooks/useApi.js';
import { formatDuration, formatPrice } from '../utils.js';
import NotFound from './NotFound.jsx';

export default function ServiceDetails() {
  const { slug } = useParams();
  const { user } = useAuth();
  const { data, ...request } = useApi(`/services/${encodeURIComponent(slug)}`);
  if (request.error?.response?.status === 404) return <NotFound />;
  if (!data) return <LoadState {...request} />;
  const { service } = data;

  return (
    <>
      <PageHeader title={service.name} intro={service.description} />
      <Section>
        <div className="grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2">
            <h2 className="text-xl">What is included</h2>
            <ul className="mt-4 space-y-2">
              {service.includes.map((item) => (
                <li key={item} className="flex gap-2">
                  <Check aria-hidden="true" className="text-brand-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <aside className="rounded-xl border border-slate-200 p-6">
            <p className="text-sm">Starting from</p>
            <p className="text-3xl font-semibold text-slate-900">
              {formatPrice(service.price)}
            </p>
            <p className="mt-1 text-sm">About {formatDuration(service.duration)}</p>
            {user?.role === 'admin' ? (
              <p className="mt-5 text-sm">Admin accounts cannot book services.</p>
            ) : (
              <Button to={`/book/${service.slug}`} className="mt-5 w-full">
                Book this service
              </Button>
            )}
            {business.whatsapp && (
              <Button
                variant="secondary"
                className="mt-3 w-full"
                href={whatsappLink(`Hello, I would like to ask about ${service.name}.`)}
              >
                Ask on WhatsApp
              </Button>
            )}
            <Button to="/contact" variant="secondary" className="mt-3 w-full">
              Contact us
            </Button>
          </aside>
        </div>
      </Section>
    </>
  );
}
