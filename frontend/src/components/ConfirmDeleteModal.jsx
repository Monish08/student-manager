import { AlertTriangle, Loader2 } from 'lucide-react';

export default function ConfirmDeleteModal({ open, studentName, onCancel, onConfirm, deleting }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/70 backdrop-blur-sm px-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="panel w-full max-w-sm p-6 text-center">
        <div className="w-11 h-11 rounded-full bg-ember-500/10 text-ember-400 flex items-center justify-center mx-auto mb-4">
          <AlertTriangle size={20} />
        </div>
        <h2 className="text-base font-semibold text-parchment-50 mb-1.5">Remove this student?</h2>
        <p className="text-sm text-parchment-200/60 mb-6">
          {studentName ? `“${studentName}” will be permanently removed.` : 'This record will be permanently removed.'} This can't be undone.
        </p>
        <div className="flex gap-2">
          <button onClick={onCancel} className="btn-secondary flex-1">Cancel</button>
          <button onClick={onConfirm} disabled={deleting} className="btn-danger flex-1 py-2.5">
            {deleting ? <Loader2 size={16} className="animate-spin" /> : null}
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}
