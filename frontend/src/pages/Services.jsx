import { useState } from 'react';
import ServiceCard from '../components/ServiceCard.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import Section from '../components/ui/Section.jsx';
import LoadState from '../components/ui/LoadState.jsx';
import useApi from '../hooks/useApi.js';

export default function Services() {
  const [query, setQuery] = useState('');
  const { data, ...request } = useApi('/services?limit=50');
  const results = (data?.items ?? []).filter((s) =>
    `${s.name} ${s.category}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <PageHeader
        title="Our services"
        intro="Choose a service to see details and book."
      />
      <Section>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search services"
          aria-label="Search services"
          className="mb-6 w-full max-w-sm rounded-lg border border-slate-300 px-3 py-2.5"
        />
        <LoadState {...request} />
        {!data ? null : results.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {results.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        ) : (
          <p role="status">No services match “{query}”. Try another word.</p>
        )}
      </Section>
    </>
  );
}
