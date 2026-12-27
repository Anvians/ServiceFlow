import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation } from 'react-router';
import { errorMessage } from '../api/client.js';
import { useAuth } from '../context/authContext.js';
import Button from './ui/Button.jsx';
import Field from './ui/Field.jsx';

const rules = {
  name: { validate: (v) => v.trim().length >= 2 || 'Enter your name' },
  email: {
    required: 'Enter your email',
    pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
  },
  phone: {
    required: 'Enter your phone number',
    pattern: { value: /^\+?(\d ?){9,14}\d$/, message: 'Enter a valid phone number' },
  },
};

export default function AuthForm({ mode }) {
  const isRegister = mode === 'register';
  const auth = useAuth();
  const { state } = useLocation();
  const [problem, setProblem] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  // On success the GuestOnly guard redirects, so there is no navigation here.
  const submit = async (values) => {
    setProblem('');
    try {
      await (isRegister ? auth.register(values) : auth.login(values));
    } catch (error) {
      setProblem(errorMessage(error));
    }
  };

  const field = (id, label, type, autoComplete, options = rules[id]) => (
    <Field
      id={id}
      label={label}
      type={type}
      autoComplete={autoComplete}
      error={errors[id]}
      {...register(id, options)}
    />
  );

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-3xl">{isRegister ? 'Create your account' : 'Log in'}</h1>
      <form noValidate className="mt-6 space-y-4" onSubmit={handleSubmit(submit)}>
        {isRegister && field('name', 'Full name', 'text', 'name')}
        {field('email', 'Email', 'email', 'email')}
        {isRegister && field('phone', 'Phone', 'tel', 'tel')}
        {field(
          'password',
          'Password',
          'password',
          isRegister ? 'new-password' : 'current-password',
          isRegister
            ? {
                required: 'Choose a password',
                minLength: { value: 8, message: 'Use at least 8 characters' },
                maxLength: { value: 72, message: 'Use 72 characters or fewer' },
              }
            : { required: 'Enter your password' },
        )}
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Please wait…' : isRegister ? 'Register' : 'Log in'}
        </Button>
        {problem && (
          <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
            {problem}
          </p>
        )}
      </form>
      <p className="mt-4 text-sm">
        {isRegister ? 'Already have an account? ' : 'New here? '}
        <Link
          className="font-medium text-brand-700"
          to={isRegister ? '/login' : '/register'}
          state={state}
        >
          {isRegister ? 'Log in' : 'Create an account'}
        </Link>
      </p>
    </div>
  );
}
