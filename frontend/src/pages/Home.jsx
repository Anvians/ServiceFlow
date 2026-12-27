import ContactPanel from '../components/ContactPanel.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import Button from '../components/ui/Button.jsx';
import Section from '../components/ui/Section.jsx';
import LoadState from '../components/ui/LoadState.jsx';
import useApi from '../hooks/useApi.js';

const steps = [
  ['Choose a service', 'Compare prices and see what is included.'],
  ['Pick a time', 'Tell us your preferred date, time and address.'],
  ['Get confirmation', 'The business reviews and confirms your request.'],
];

const reasons = [
  ['Clear starting prices', 'See the base price before you request a visit.'],
  ['One place to track', 'Check the status of every booking from your account.'],
  ['You stay in control', 'Cancel eligible bookings without a phone call.'],
];

const testimonials = [
  ['The kitchen looked new. Booking took two minutes.', 'Demo customer A'],
  ['The technician explained the fault before fixing it.', 'Demo customer B'],
  ['I liked seeing the booking status without calling.', 'Demo customer C'],
];

export default function Home() {
  const { data, ...request } = useApi('/services?limit=4');

  return (
    <>
      <section className="bg-brand-50">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:py-28">
          <h1 className="max-w-3xl text-4xl text-balance sm:text-5xl">
            Reliable home services, booked in minutes
          </h1>
          <p className="mt-4 max-w-xl text-lg">
            Cleaning, AC repair, plumbing and electrical work. Choose a service and
            request the time that suits you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/services">Browse services</Button>
            <Button to="/contact" variant="secondary">
              Talk to us
            </Button>
          </div>
        </div>
      </section>

      <Section title="Featured services">
        <LoadState {...request} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {data?.items.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Section>

      <Section title="How it works" tone="bg-slate-50">
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map(([title, text], i) => (
            <li key={title}>
              <span className="grid size-9 place-items-center rounded-full bg-brand-600 font-semibold text-white">
                {i + 1}
              </span>
              <h3 className="mt-3">{title}</h3>
              <p className="mt-1 text-sm">{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Why choose us">
        <div className="grid gap-6 md:grid-cols-3">
          {reasons.map(([title, text]) => (
            <div key={title} className="border-l-4 border-accent-500 pl-4">
              <h3>{title}</h3>
              <p className="mt-1 text-sm">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="What customers say"
        intro="Demo testimonials for illustration. These are not real reviews."
        tone="bg-slate-50"
      >
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map(([quote, name]) => (
            <figure
              key={name}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <blockquote>“{quote}”</blockquote>
              <figcaption className="mt-3 text-sm font-medium">{name}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section title="Contact us">
        <ContactPanel />
      </Section>
    </>
  );
}
