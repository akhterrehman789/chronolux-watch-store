import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
  quantity: number;
  onChange: (qty: number) => void;
  min?: number;
  max?: number;
}

const QuantitySelector = ({ quantity, onChange, min = 1, max = 10 }: QuantitySelectorProps) => {
  const handleDecrement = () => {
    if (quantity > min) {
      onChange(quantity - 1);
    }
  };

  const handleIncrement = () => {
    if (quantity < max) {
      onChange(quantity + 1);
    }
  };

  return (
    <div className="flex items-center border border-border rounded-md w-max bg-background">
      <button 
        type="button"
        onClick={handleDecrement}
        disabled={quantity <= min}
        className="w-10 h-10 flex items-center justify-center text-foreground hover:text-gold hover:bg-card transition-colors disabled:opacity-50 disabled:hover:text-foreground disabled:hover:bg-transparent"
        aria-label="Decrease quantity"
      >
        <Minus size={16} />
      </button>
      <div className="w-12 h-10 flex items-center justify-center text-sm font-medium border-x border-border">
        {quantity}
      </div>
      <button 
        type="button"
        onClick={handleIncrement}
        disabled={quantity >= max}
        className="w-10 h-10 flex items-center justify-center text-foreground hover:text-gold hover:bg-card transition-colors disabled:opacity-50 disabled:hover:text-foreground disabled:hover:bg-transparent"
        aria-label="Increase quantity"
      >
        <Plus size={16} />
      </button>
    </div>
  );
};

export default QuantitySelector;
