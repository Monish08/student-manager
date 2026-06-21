import {
  CheckCircle2,
  AlertCircle,
  Info,
  Sparkles,
  Trophy,
  Medal,
  X,
} from 'lucide-react';

import { useToastList } from '../context/ToastContext';

const STYLES = {
  success: {
    icon: CheckCircle2,
    classes:
      'border-sage-500/40 bg-sage-500/10 text-sage-400',
  },
  error: {
    icon: AlertCircle,
    classes:
      'border-ember-500/40 bg-ember-500/10 text-ember-400',
  },
  info: {
    icon: Info,
    classes:
      'border-ink-600 bg-ink-800 text-parchment-100',
  },
  xp: {
    icon: Sparkles,
    classes:
      'border-gold-500/40 bg-gold-500/10 text-gold-400',
  },
  levelUp: {
    icon: Trophy,
    classes:
      'border-gold-500/60 bg-gold-500/15 text-gold-400',
  },
  badge: {
    icon: Medal,
    classes:
      'border-gold-500/60 bg-gold-500/15 text-gold-400',
  },
};

export default function ToastContainer() {
  const { toasts, removeToast } =
    useToastList();

  if (!toasts.length) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 pointer-events-none px-4">
      {toasts.map((t) => {
        const style =
          STYLES[t.type] || STYLES.info;

        const Icon = style.icon;

        return (
          <div
            key={t.id}
            role="status"
            className={`panel border ${style.classes} flex items-center gap-3 px-4 py-3 w-full max-w-md pointer-events-auto animate-[toastIn_0.25s_ease-out]`}
          >
            <Icon
              size={18}
              className="shrink-0"
            />

            <p className="text-sm font-medium flex-1">
              {t.message}
            </p>

            <button
              onClick={() =>
                removeToast(t.id)
              }
              aria-label="Dismiss notification"
              className="text-parchment-200/50 hover:text-parchment-100"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}

      <style>{`
        @keyframes toastIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}