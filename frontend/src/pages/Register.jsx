import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../api/axios';

export default function Register() {
  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'teacher',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const next = {};

    if (form.name.trim().length < 2) {
      next.name = 'Name must be at least 2 characters';
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        form.email
      )
    ) {
      next.email = 'Enter a valid email address';
    }

    if (form.password.length < 6) {
      next.password =
        'Password must be at least 6 characters';
    }

    setErrors(next);

    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setSubmitting(true);

    try {
      const data = await register(form);

      toast.success(
        `Welcome, ${
          data.user.name.split(' ')[0]
        }!`
      );

      navigate('/', {
        replace: true,
      });
    } catch (err) {
      toast.error(
        getErrorMessage(err)
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-ink-950 bg-grid-fade px-4">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-gold-500 flex items-center justify-center text-ink-950 mb-4">
            <GraduationCap
              size={24}
              strokeWidth={2.5}
            />
          </div>

          <h1 className="text-2xl font-display font-semibold">
            Create Account
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="panel p-6 space-y-4"
          noValidate
        >
          <div>
            <label
              htmlFor="name"
              className="label-text"
            >
              Full Name
            </label>

            <input
              id="name"
              type="text"
              className="input-field"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
              placeholder="John Doe"
            />

            {errors.name && (
              <p className="field-error">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="label-text"
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              autoComplete="email"
              className="input-field"
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
              placeholder="john@example.com"
            />

            {errors.email && (
              <p className="field-error">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="label-text"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              autoComplete="new-password"
              className="input-field"
              value={form.password}
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value,
                })
              }
              placeholder="Minimum 6 characters"
            />

            {errors.password && (
              <p className="field-error">
                {errors.password}
              </p>
            )}
          </div>

          <div>
            <label className="label-text">
              Role
            </label>

            <div className="grid grid-cols-2 gap-2">
              {['teacher', 'student'].map(
                (role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        role,
                      })
                    }
                    className={`rounded-lg border px-3 py-2.5 text-sm font-medium capitalize transition ${
                      form.role === role
                        ? 'border-gold-500 bg-gold-500/10 text-gold-400'
                        : 'border-ink-600 text-parchment-200/70 hover:bg-ink-800'
                    }`}
                  >
                    {role}
                  </button>
                )
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full mt-2"
          >
            {submitting ? (
              <Loader2
                size={16}
                className="animate-spin"
              />
            ) : null}

            {submitting
              ? 'Creating Account...'
              : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-parchment-200/60 mt-6">
          Already have an account?{' '}
          <Link
            to="/login"
            className="text-gold-400 font-medium hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}