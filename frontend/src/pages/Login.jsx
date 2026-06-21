import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { GraduationCap, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../api/axios';

export default function Login() {
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const next = {};

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        form.email
      )
    ) {
      next.email =
        'Enter a valid email address';
    }

    if (!form.password) {
      next.password =
        'Password is required';
    }

    setErrors(next);

    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setSubmitting(true);

    try {
      const data = await login(
        form.email,
        form.password
      );

      toast.success(
        `Welcome back, ${
          data.user.name.split(' ')[0]
        }!`
      );

      const destination =
        location.state?.from?.pathname || '/';

      navigate(destination, {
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


          <p className="text-sm text-parchment-200/60 mt-2">
            Sign in to continue
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="panel p-6 space-y-4"
          noValidate
        >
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
              placeholder="teacher@example.com"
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
              autoComplete="current-password"
              className="input-field"
              value={form.password}
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value,
                })
              }
              placeholder="••••••••"
            />

            {errors.password && (
              <p className="field-error">
                {errors.password}
              </p>
            )}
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
              ? 'Signing in...'
              : 'Sign in'}
          </button>
        </form>

        <p className="text-center text-sm text-parchment-200/60 mt-6">
          New here?{' '}
          <Link
            to="/register"
            className="text-gold-400 font-medium hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}