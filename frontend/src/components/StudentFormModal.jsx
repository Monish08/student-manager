import { useEffect, useState } from 'react';
import { X, Loader2 } from 'lucide-react';

const GRADES = ['A', 'B', 'C', 'D', 'F'];

const GRADE_POINTS = {
  A: 10,
  B: 8,
  C: 6,
  D: 4,
  F: 2,
};

export default function StudentFormModal({
  open,
  onClose,
  onSubmit,
  initialData,
}) {
  const isEdit = !!initialData;

  const [form, setForm] = useState({
    name: '',
    email: '',
    grade: 'A',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] =
    useState(false);

  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name,
        email: initialData.email,
        grade: initialData.grade,
      });
    } else {
      setForm({
        name: '',
        email: '',
        grade: 'A',
      });
    }

    setErrors({});
  }, [initialData, open]);

  if (!open) return null;

  const validate = () => {
    const next = {};

    if (form.name.trim().length < 2) {
      next.name =
        'Name must be at least 2 characters';
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        form.email
      )
    ) {
      next.email =
        'Enter a valid email address';
    }

    if (!GRADES.includes(form.grade)) {
      next.grade =
        'Grade must be A, B, C, D, or F';
    }

    setErrors(next);

    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setSubmitting(true);

    try {
      await onSubmit(form);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/70 backdrop-blur-sm px-4">
      <div className="panel w-full max-w-md p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-parchment-200/50 hover:text-parchment-100"
        >
          <X size={18} />
        </button>

        <h2 className="text-lg font-display font-semibold mb-5">
          {isEdit
            ? 'Edit Student'
            : 'Add Student'}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <div>
            <label className="label-text">
              Full Name
            </label>

            <input
              type="text"
              className="input-field"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
            />

            {errors.name && (
              <p className="field-error">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label className="label-text">
              Email
            </label>

            <input
              type="email"
              className="input-field"
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
            />

            {errors.email && (
              <p className="field-error">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label className="label-text">
              Grade
            </label>

            <div className="grid grid-cols-5 gap-2">
              {GRADES.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      grade: g,
                    })
                  }
                  className={`rounded-lg border py-2.5 text-sm font-semibold transition ${
                    form.grade === g
                      ? 'border-gold-500 bg-gold-500/10 text-gold-400'
                      : 'border-ink-600 text-parchment-200/70 hover:bg-ink-800'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>

            <div className="mt-3 text-xs text-gold-400">
              Selected Grade Points:
              <span className="ml-1 font-bold">
                {GRADE_POINTS[form.grade]}
              </span>
            </div>

            {errors.grade && (
              <p className="field-error">
                {errors.grade}
              </p>
            )}
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary flex-1"
            >
              {submitting && (
                <Loader2
                  size={16}
                  className="animate-spin"
                />
              )}

              {isEdit
                ? 'Save Changes'
                : 'Add Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}