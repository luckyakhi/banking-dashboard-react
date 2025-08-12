import create from 'zustand';

interface ToastItem {
  id: number;
  message: string;
}

interface ToastStore {
  toasts: ToastItem[];
  addToast: (message: string) => void;
  removeToast: (id: number) => void;
}

export const useToastStore = create<ToastStore>(set => ({
  toasts: [],
  addToast: message =>
    set(state => ({
      toasts: [...state.toasts, { id: Date.now(), message }]
    })),
  removeToast: id =>
    set(state => ({
      toasts: state.toasts.filter(t => t.id !== id)
    }))
}));