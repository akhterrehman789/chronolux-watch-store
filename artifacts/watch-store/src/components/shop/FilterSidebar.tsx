import React from 'react';
import { categories } from '@/data/categories';
import { brands } from '@/data/brands';
import { Filter, X } from 'lucide-react';

interface FilterSidebarProps {
  filters: any;
  setFilters: (filters: any) => void;
  className?: string;
  isMobile?: boolean;
  onClose?: () => void;
}

const FilterSidebar = ({ filters, setFilters, className = "", isMobile = false, onClose }: FilterSidebarProps) => {
  const updateFilter = (key: string, value: any) => {
    setFilters((prev: any) => ({ ...prev, [key]: value, page: 1 }));
  };

  const toggleArrayFilter = (key: string, value: string) => {
    setFilters((prev: any) => {
      const current = prev[key] || [];
      const updated = current.includes(value) 
        ? current.filter((v: string) => v !== value)
        : [...current, value];
      return { ...prev, [key]: updated, page: 1 };
    });
  };

  const clearFilters = () => {
    setFilters({
      brand: [],
      category: [],
      gender: [],
      priceRange: [0, 500000],
      inStock: false,
      onSale: false,
      page: 1,
      sort: 'featured'
    });
    if (isMobile && onClose) onClose();
  };

  return (
    <div className={`flex flex-col h-full bg-background ${className}`}>
      {isMobile && (
        <div className="flex items-center justify-between p-4 border-b border-border sticky top-0 bg-background z-10">
          <h3 className="font-display text-lg font-medium text-foreground flex items-center gap-2">
            <Filter size={18} /> Filters
          </h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X size={20} />
          </button>
        </div>
      )}

      <div className={`flex-1 overflow-y-auto ${isMobile ? 'p-4' : ''}`}>
        {!isMobile && (
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display text-lg font-medium text-foreground flex items-center gap-2">
              <Filter size={18} /> Filters
            </h3>
            <button onClick={clearFilters} className="text-xs text-muted-foreground hover:text-gold underline">
              Clear All
            </button>
          </div>
        )}

        {/* Categories */}
        <div className="mb-8">
          <h4 className="text-sm font-medium text-foreground mb-3 tracking-wide">CATEGORIES</h4>
          <div className="space-y-2">
            {categories.map(cat => (
              <label key={cat.id} className="flex items-center gap-2 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={(filters.category || []).includes(cat.slug)}
                  onChange={() => toggleArrayFilter('category', cat.slug)}
                  className="w-4 h-4 rounded border-border bg-card text-gold focus:ring-gold focus:ring-offset-background"
                />
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">{cat.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Brands */}
        <div className="mb-8">
          <h4 className="text-sm font-medium text-foreground mb-3 tracking-wide">BRANDS</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-2 scrollbar-none">
            {brands.map(brand => (
              <label key={brand.id} className="flex items-center gap-2 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={(filters.brand || []).includes(brand.name)}
                  onChange={() => toggleArrayFilter('brand', brand.name)}
                  className="w-4 h-4 rounded border-border bg-card text-gold focus:ring-gold focus:ring-offset-background"
                />
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">{brand.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Gender */}
        <div className="mb-8">
          <h4 className="text-sm font-medium text-foreground mb-3 tracking-wide">GENDER</h4>
          <div className="space-y-2">
            {['Men', 'Women', 'Unisex'].map(gender => (
              <label key={gender} className="flex items-center gap-2 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={(filters.gender || []).includes(gender)}
                  onChange={() => toggleArrayFilter('gender', gender)}
                  className="w-4 h-4 rounded border-border bg-card text-gold focus:ring-gold focus:ring-offset-background"
                />
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">{gender}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Status */}
        <div className="mb-8">
          <h4 className="text-sm font-medium text-foreground mb-3 tracking-wide">AVAILABILITY</h4>
          <div className="space-y-3">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-muted-foreground">In Stock Only</span>
              <div className="relative inline-block w-10 h-5 align-middle select-none transition duration-200 ease-in">
                <input 
                  type="checkbox" 
                  name="toggle" 
                  checked={filters.inStock}
                  onChange={(e) => updateFilter('inStock', e.target.checked)}
                  className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 border-card appearance-none cursor-pointer transition-transform duration-200 ease-in-out checked:translate-x-5 checked:border-gold"
                />
                <label className="toggle-label block overflow-hidden h-5 rounded-full bg-card cursor-pointer"></label>
              </div>
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-muted-foreground">On Sale</span>
              <div className="relative inline-block w-10 h-5 align-middle select-none transition duration-200 ease-in">
                <input 
                  type="checkbox" 
                  name="toggle" 
                  checked={filters.onSale}
                  onChange={(e) => updateFilter('onSale', e.target.checked)}
                  className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 border-card appearance-none cursor-pointer transition-transform duration-200 ease-in-out checked:translate-x-5 checked:border-gold"
                />
                <label className="toggle-label block overflow-hidden h-5 rounded-full bg-card cursor-pointer"></label>
              </div>
            </label>
          </div>
        </div>
      </div>

      {isMobile && (
        <div className="p-4 border-t border-border sticky bottom-0 bg-background z-10 flex gap-4">
          <button onClick={clearFilters} className="flex-1 py-3 border border-border rounded text-foreground font-medium">Clear</button>
          <button onClick={onClose} className="flex-1 btn-gold py-3 rounded font-medium">Apply</button>
        </div>
      )}
    </div>
  );
};

export default FilterSidebar;
