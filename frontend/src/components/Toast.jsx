import { X } from 'lucide-react';

export default function ToastContainer({ toasts, onDismiss }) {
  if (!toasts.length) return null;

  /* Classic Material 3 Inverse Snackbar */
  return (
    <div
      className="fixed bottom-6 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 flex-col gap-2"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`animate-md-in flex items-center justify-between gap-3 rounded-lg px-4 py-3 text-sm shadow-lg ${
            toast.type === 'error'
              ? 'bg-[#8c322c] text-[#fceeee]'
              : 'bg-[#2a313b] text-[#f0f3f8] dark:bg-[#e1e5ec] dark:text-[#1b2028]'
          }`}
        >
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            aria-label="Dismiss"
            className="cursor-pointer opacity-75 hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
