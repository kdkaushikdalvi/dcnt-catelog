import { createContext, useCallback, useContext, useState } from 'react';
import { CircleCheck, TriangleAlert, Info, X } from 'lucide-react';

const ToastContext = createContext(() => {});
const ICONS = { success: CircleCheck, error: TriangleAlert, info: Info };
const COLORS = { success: 'text-emerald-500', error: 'text-red-500', info: 'text-sky-500' };

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const dismiss = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const toast = useCallback((message, type = 'success') => {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => dismiss(id), type === 'error' ? 6000 : 3200);
  }, [dismiss]);

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="pointer-events-none fixed bottom-5 right-5 z-[60] flex flex-col gap-2">
        {toasts.map((t) => {
          const Icon = ICONS[t.type];
          return (
            <div key={t.id} className="pointer-events-auto flex max-w-sm items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-lg">
              <Icon size={18} className={`mt-0.5 shrink-0 ${COLORS[t.type]}`} />
              <span className="text-slate-700">{t.message}</span>
              <button onClick={() => dismiss(t.id)} className="ml-2 text-slate-400 hover:text-slate-600" aria-label="Dismiss"><X size={14} /></button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
