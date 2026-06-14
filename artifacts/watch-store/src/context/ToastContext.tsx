import React, { createContext, useContext, useState, useEffect } from 'react';

export const ToastContext = createContext<any>(null);

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = useState<any[]>([]);

  const showToast = (message: string, type: "success"|"error"|"info"|"warning" = "success") => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="toast-stack fixed top-4 right-4 z-[70] flex flex-col gap-2 pointer-events-none">
        {toasts.map(toast => (
          <div key={toast.id} className={`premium-toast p-4 rounded-md shadow-lg font-medium ${
            toast.type === 'success' ? 'toast-success' :
            toast.type === 'error' ? 'toast-error' :
            toast.type === 'warning' ? 'toast-warning' :
            'toast-info'
          }`}>
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToastContext = () => useContext(ToastContext);
