import { useState, useEffect, useRef } from "react";
import { Toast } from "../../app/ToastContext/ToastContext";

interface ToastItemProps {
  toast: Toast;
  onRemove: (id: string) => void;
}
const ToastItem = ({ toast, onRemove }: ToastItemProps) => {
  const { id, message, type, duration = 4000 } = toast;
  const [paused, setIsPaused] = useState<boolean>(false);
  const timerRef = useRef<any>(null);
  const startTimeref = useRef<number>(Date.now());
  const remainingRef = useRef<number>(duration);
  useEffect(() => {
    if (paused) {
      if (timerRef.current) clearTimeout(timerRef.current);
      remainingRef.current -= Date.now() - startTimeref.current;
    } else {
      startTimeref.current = Date.now();
      timerRef.current = setTimeout(() => {
        onRemove(id);
      }, remainingRef.current);
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [paused, onRemove, id, duration]);

  return (
    <div
      className={`toast toast--${type}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <span className="toast__message">{message}</span>
      <button className="toast__close" onClick={() => onRemove(id)}>
        X
      </button>
    </div>
  );
};

export default ToastItem;
