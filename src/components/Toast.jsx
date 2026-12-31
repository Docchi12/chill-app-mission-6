import { useEffect } from "react";

const colors = {
  success: "bg-green-700",
  danger: "bg-red-700",
  info: "bg-primary-800",
};

function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => onClose(null), 2000);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center px-4"
    >
      {toast && (
        <p
          className={`rounded-xl px-8 py-4 text-center text-base font-bold text-white shadow-2xl shadow-black ${colors[toast.type]}`}
        >
          {toast.message}
        </p>
      )}
    </div>
  );
}

export default Toast;
