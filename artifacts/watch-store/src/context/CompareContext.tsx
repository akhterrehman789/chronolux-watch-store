import React, { createContext, useContext, useState, useEffect } from 'react';

export const CompareContext = createContext<any>(null);

export const CompareProvider = ({ children }: { children: React.ReactNode }) => {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('chronolux_compare');
    if (saved) {
      try { setItems(JSON.parse(saved)); } catch (e) {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('chronolux_compare', JSON.stringify(items));
  }, [items]);

  const addToCompare = (product: any) => {
    setItems(prev => {
      if (prev.find(p => p.id === product.id)) return prev;
      if (prev.length >= 4) {
        return [...prev.slice(1), product];
      }
      return [...prev, product];
    });
  };

  const removeFromCompare = (id: number) => {
    setItems(prev => prev.filter(p => p.id !== id));
  };

  const isInCompare = (id: number) => items.some(p => p.id === id);
  const clearCompare = () => setItems([]);

  return (
    <CompareContext.Provider value={{ items, addToCompare, removeFromCompare, isInCompare, clearCompare }}>
      {children}
    </CompareContext.Provider>
  );
};

export const useCompareContext = () => useContext(CompareContext);
