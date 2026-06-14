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
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map(toast => (
          <div key={toast.id} className={`p-4 rounded-md shadow-lg font-medium ${
            toast.type === 'success' ? 'bg-green-900 text-green-100 border border-green-800' :
            toast.type === 'error' ? 'bg-red-900 text-red-100 border border-red-800' :
            toast.type === 'warning' ? 'bg-yellow-900 text-yellow-100 border border-yellow-800' :
            'bg-gray-800 text-gray-100 border border-gray-700'
          }`}>
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToastContext = () => useContext(ToastContext);
