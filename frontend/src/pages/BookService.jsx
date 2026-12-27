import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router';
import { api, errorMessage } from '../api/client.js';
import Button from '../components/ui/Button.jsx';
import Field from '../components/ui/Field.jsx';
import LoadState from '../components/ui/LoadState.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import Section from '../components/ui/Section.jsx';
import { businessDate, slots } from '../config/booking.js';
import { useAuth } from '../context/authContext.js';
import useApi from '../hooks/useApi.js';
import { formatPrice } from '../utils.js';

function BookingForm({ service }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [problem, setProblem] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { phone: user.phone } });

  const submit = async (values) => {
    setProblem('');
    try {
      const { data } = await api.post('/bookings', {
        ...values,
        serviceId: service._id,
      });
      navigate('/booking-confirmation', { state: { booking: data.booking } });
    } catch (error) {
      const detail = error.response?.data?.errors?.[0]?.message;
      setProblem(detail || errorMessage(error));
    }
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(submit)}
      className="mx-auto max-w-lg space-y-4"
    >
      <Field
        id="preferredDate"
        label="Preferred date (Mon–Sat)"
        type="date"
        min={businessDate()}
        max={businessDate(89)}
        error={errors.preferredDate}
        {...register('preferredDate', {
          required: 'Choose a date',
          validate: (v) =>
            new Date(`${v}T00:00:00Z`).getUTCDay() !== 0 || 'We are closed on Sundays',
        })}
      />
      <Field
        id="preferredTime"
        label="Preferred time (India time)"
        as="select"
        error={errors.preferredTime}
        {...register('preferredTime', { required: 'Choose a time' })}
      >
        <option value="">Select a time</option>
        {slots.map((slot) => (
          <option key={slot}>{slot}</option>
        ))}
      </Field>
      <Field
        id="address"
        label="Address"
        as="textarea"
        rows={3}
        maxLength={300}
        autoComplete="street-address"
        error={errors.address}
        {...register('address', {
          validate: (v) => v.trim().length >= 10 || 'Enter your full address',
        })}
      />
      <Field
        id="phone"
        label="Contact phone"
        type="tel"
        autoComplete="tel"
        error={errors.phone}
        {...register('phone', {
          required: 'Enter your phone number',
          pattern: {
            value: /^\+?(\d ?){9,14}\d$/,
            message: 'Enter a valid phone number',
          },
        })}
      />
      <Field
        id="notes"
        label="Notes (optional)"
        as="textarea"
        rows={3}
        maxLength={500}
        {...register('notes')}
      />
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? 'Sending…' : 'Request booking'}
      </Button>
      {problem && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          {problem}
        </p>
      )}
    </form>
  );
}

export default function BookService() {
  const { slug } = useParams();
  const { data, ...request } = useApi(`/services/${encodeURIComponent(slug)}`);
  const service = data?.service;

  return (
    <>
      <PageHeader
        title={service ? `Book: ${service.name}` : 'Book a service'}
        intro={service && `Starting from ${formatPrice(service.price)}`}
      />
      <Section>
        <LoadState {...request} />
        {service && <BookingForm service={service} />}
      </Section>
    </>
  );
}
