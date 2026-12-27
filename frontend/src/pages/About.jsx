import Button from '../components/ui/Button.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import Section from '../components/ui/Section.jsx';

export default function About() {
  return (
    <>
      <PageHeader title="About us" intro="A demo home-services business." />
      <Section>
        <div className="max-w-2xl space-y-4">
          <p>
            ServiceFlow shows how a local service business can take booking requests
            online and keep track of them in one place.
          </p>
          <p>
            Customers see services and starting prices. The business reviews each request
            and keeps its status up to date.
          </p>
          <Button to="/services">See our services</Button>
        </div>
      </Section>
    </>
  );
}
