import React from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { useMeetingContext } from "../context/MeetingContext";

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useMeetingContext();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const icons = {
          success: <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />,
          warning: <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />,
          info: <Info className="w-4 h-4 text-indigo-500 shrink-0" />,
        };

        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-center justify-between gap-3 px-5 py-4 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised-lg dark:shadow-neu-dark-raised-lg border border-slate-300/50 dark:border-slate-700/50 text-slate-800 dark:text-slate-100 text-xs font-semibold animate-slideIn min-h-[52px]"
          >
            <div className="flex items-center gap-3 min-w-0">
              {icons[toast.type]}
              <span className="break-words leading-snug">{toast.text}</span>
            </div>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              className="p-1 rounded-lg hover:text-rose-500 text-slate-400 shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
