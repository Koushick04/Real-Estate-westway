import React from 'react';
import { useApp } from '../store/AppContext';
import { X, CheckCircle, Info, AlertTriangle } from 'lucide-react';

export const NotificationCenter: React.FC = () => {
  const { notifications, removeNotification } = useApp();

  return (
    <div className="fixed top-24 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {notifications.map((n) => (
        <div
          key={n.id}
          className={`pointer-events-auto p-4 rounded-xl luxury-glass shadow-lg border flex items-start gap-3 animate-fade-in-up transition-all duration-300`}
        >
          {n.type === 'success' && <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />}
          {n.type === 'warning' && <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />}
          {n.type === 'info' && <Info className="w-5 h-5 text-[#A78A7F] shrink-0 mt-0.5" />}

          <div className="flex-1 text-sm font-medium text-[#202020] dark:text-[#F8F6F3]">
            {n.message}
          </div>

          <button
            onClick={() => removeNotification(n.id)}
            className="text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
export default NotificationCenter;
