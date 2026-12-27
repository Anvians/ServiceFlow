import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router';
import { api, errorMessage } from '../../api/client.js';
import Button from '../../components/ui/Button.jsx';
import Field from '../../components/ui/Field.jsx';
import LoadState from '../../components/ui/LoadState.jsx';
import useApi from '../../hooks/useApi.js';

function Form({ service }) {
  const navigate = useNavigate();
  const [problem, setProblem] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: service
      ? { ...service, includes: service.includes.join('\n') }
      : { isActive: true },
  });

  const submit = async (values) => {
    setProblem('');
    const body = {
      ...values,
      includes: values.includes
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
    };
    try {
      if (service) await api.put(`/services/${service._id}`, body);
      else await api.post('/services', body);
      navigate('/admin/services', { state: { notice: 'Service saved.' } });
    } catch (error) {
      const detail = error.response?.data?.errors?.[0];
      setProblem(detail ? `${detail.field}: ${detail.message}` : errorMessage(error));
    }
  };

  const field = (id, label, options, props) => (
    <Field
      id={id}
      label={label}
      error={errors[id]}
      {...props}
      {...register(id, options)}
    />
  );
  const required = { required: 'This field is required' };
  const number = (min) => ({
    ...required,
    valueAsNumber: true,
    min: { value: min, message: `Enter ${min} or more` },
  });

  return (
    <form noValidate onSubmit={handleSubmit(submit)} className="space-y-4">
      {field('name', 'Name', required)}
      {field('category', 'Category', required)}
      {field('description', 'Description', required, { as: 'textarea', rows: 3 })}
      <div className="grid gap-4 sm:grid-cols-2">
        {field('price', 'Price (₹)', number(0), { type: 'number' })}
        {field('duration', 'Duration (minutes)', number(15), { type: 'number' })}
      </div>
      {field(
        'includes',
        'What is included (one per line)',
        {},
        { as: 'textarea', rows: 4 },
      )}
      {field('image', 'Image address (optional)', {}, { type: 'url' })}
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" {...register('isActive')} />
        Visible to customers
      </label>
      <div className="flex gap-3">
        <Button type="submit" disabled={isSubmitting}>
          Save service
        </Button>
        <Button to="/admin/services" variant="secondary">
          Cancel
        </Button>
      </div>
      {problem && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          {problem}
        </p>
      )}
    </form>
  );
}

function EditForm({ id }) {
  const { data, ...request } = useApi(`/admin/services/${encodeURIComponent(id)}`);
  return data ? <Form service={data.service} /> : <LoadState {...request} />;
}

export default function ServiceForm() {
  const { id } = useParams();
  return (
    <div className="max-w-2xl">
      <h1 className="mb-6 text-2xl">{id ? 'Edit service' : 'Add service'}</h1>
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        {id ? <EditForm key={id} id={id} /> : <Form />}
      </div>
    </div>
  );
}
