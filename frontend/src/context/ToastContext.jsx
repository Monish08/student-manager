import { createContext, useCallback, useContext, useState } from 'react';

const ToastContext = createContext(null);

let toastId = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) =>
      prev.filter((toast) => toast.id !== id)
    );
  }, []);

  const addToast = useCallback(
    ({
      type = 'info',
      message,
      duration = 4000,
    }) => {
      const id = ++toastId;

      setToasts((prev) => [
        ...prev,
        {
          id,
          type,
          message,
        },
      ]);

      if (duration > 0) {
        setTimeout(() => {
          removeToast(id);
        }, duration);
      }

      return id;
    },
    [removeToast]
  );

  const toast = {
    success: (message) =>
      addToast({
        type: 'success',
        message,
      }),

    error: (message) =>
      addToast({
        type: 'error',
        message,
      }),

    info: (message) =>
      addToast({
        type: 'info',
        message,
      }),

    xp: (message) =>
      addToast({
        type: 'xp',
        message,
        duration: 3500,
      }),

    levelUp: (message) =>
      addToast({
        type: 'levelUp',
        message,
        duration: 5000,
      }),

    badge: (message) =>
      addToast({
        type: 'badge',
        message,
        duration: 5500,
      }),
  };

  return (
    <ToastContext.Provider
      value={{
        toasts,
        toast,
        removeToast,
      }}
    >
      {children}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error(
      'useToast must be used within ToastProvider'
    );
  }

  return context.toast;
}

export function useToastList() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error(
      'useToastList must be used within ToastProvider'
    );
  }

  return context;
}