import { useForm } from 'react-hook-form';
import ContactPanel from '../components/ContactPanel.jsx';
import Button from '../components/ui/Button.jsx';
import Field from '../components/ui/Field.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import Section from '../components/ui/Section.jsx';
import { business, whatsappLink } from '../config/business.js';

export default function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // No server involved: the message opens in the visitor's own app.
  const send = ({ name, message }) => {
    const text = `Hello, I am ${name.trim()}. ${message.trim()}`;
    if (business.whatsapp) window.open(whatsappLink(text), '_blank', 'noopener');
    else
      window.location.assign(
        `mailto:${business.email}?subject=Enquiry&body=${encodeURIComponent(text)}`,
      );
  };

  const channel = business.whatsapp ? 'WhatsApp' : 'your email app';

  return (
    <>
      <PageHeader title="Contact us" intro={`Your message opens in ${channel}.`} />
      <Section>
        <div className="grid gap-10 md:grid-cols-2">
          <form onSubmit={handleSubmit(send)} noValidate className="space-y-4">
            <Field
              id="name"
              label="Your name"
              error={errors.name}
              {...register('name', {
                validate: (v) => v.trim().length >= 2 || 'Enter your name',
              })}
            />
            <Field
              id="message"
              label="Message"
              as="textarea"
              rows={5}
              error={errors.message}
              {...register('message', {
                validate: (v) => v.trim().length >= 10 || 'Write at least 10 characters',
              })}
            />
            <Button type="submit">Continue</Button>
          </form>
          <ContactPanel />
        </div>
      </Section>
    </>
  );
}
