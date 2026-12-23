import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import styles from './Toast.module.css';

const ToastContext = createContext(() => {});

/** Returns `notify(message)`, which shows a short message at the foot of the screen. */
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const notify = useCallback((message) => setToast({ message, id: Date.now() }), []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  const region = useMemo(
    () => (
      <div className={styles.region} role="status" aria-live="polite">
        {toast && (
          <p key={toast.id} className={styles.toast}>
            {toast.message}
          </p>
        )}
      </div>
    ),
    [toast],
  );

  return (
    <ToastContext.Provider value={notify}>
      {children}
      {region}
    </ToastContext.Provider>
  );
}
