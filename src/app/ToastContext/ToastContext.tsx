import { createContext, useState, useContext } from "react";
import "../../components/Toast/index.css";
export type ToastType = "success" | "error" | "warning" | "info";
export interface Toast {
  id: string;
  message: string;
  type: ToastType;
  duration?: number;
}

export interface ToastContextValue {
  addToast: (message: string, type: ToastType, duration?: number) => string;
  removeToast: (id: string) => void;
}

export const ToastContext = createContext<ToastContextValue | null>(null);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("Context should be used within a ToastProvider ");
  }

  return context;
};

import { createPortal } from "react-dom";
import ToastItem from "../../components/Toast";
interface ToastProviderProps {
  children: React.ReactNode;
  maxToasts?: number;
  position?: string;
}
export const ToastProvider = ({
  children,
  maxToasts = 5,
  position = "bottom-right",
}: ToastProviderProps) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (message: string, type: ToastType) => {
    let newid = crypto.randomUUID();
    let newToast = {
      id: newid,
      message,
      type,
    };
    setToasts((prev) => {
      let updated = [newToast, ...prev];
      return updated.length > maxToasts
        ? updated.slice(updated.length - maxToasts)
        : updated;
    });
    return newid;
  };
  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      {createPortal(
        <div className={`toast-container toast-container--${position}`}>
          {toasts.map((toast) => (
            <ToastItem key={toast.id} toast={toast} onRemove={removeToast} />
          ))}
        </div>,
        document.body,
      )}
    </ToastContext.Provider>
  );
};
