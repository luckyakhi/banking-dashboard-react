import React, { useEffect } from 'react';
import styles from './Toast.module.css';
import { useToastStore } from './ToastStore';

const Toast: React.FC = () => {
  const { toasts, removeToast } = useToastStore();

  useEffect(() => {
    const timers = toasts.map(toast => {
      const t = setTimeout(() => removeToast(toast.id), 3000);
      return () => clearTimeout(t);
    });
    return () => {
      timers.forEach(clean => clean());
    };
  }, [toasts, removeToast]);

  if (toasts.length === 0) return null;

  return (
    <div className={styles.container} aria-live="polite">
      {toasts.map(toast => (
        <div key={toast.id} className={styles.toast} role="alert">
          {toast.message}
        </div>
      ))}
    </div>
  );
};

export default Toast;