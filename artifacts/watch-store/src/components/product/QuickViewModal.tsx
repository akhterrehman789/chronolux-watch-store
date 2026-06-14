import React, { useState } from 'react';
import { X, ShoppingBag, Heart, GitCompare, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import { useCartContext } from '@/context/CartContext';
import { useWishlistContext } from '@/context/WishlistContext';
import { useCompareContext } from '@/context/CompareContext';
import { useToastContext } from '@/context/ToastContext';
import RatingStars from './RatingStars';
import QuantitySelector from './QuantitySelector';

interface QuickViewModalProps {
  product: any;
  onClose: () => void;
}

const QuickViewModal = ({ product, onClose }: QuickViewModalProps) => {
  const [mainImage, setMainImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useCartContext();
  const { addToWishlist, isInWishlist } = useWishlistContext();
  const { addToCompare, isInCompare } = useCompareContext();
  const { showToast } = useToastContext();

  const handleAddToCart = () => {
    addToCart(product, quantity);
    showToast(`Added ${quantity} x ${product.name} to cart`, "success");
    onClose();
  };

  const handleWishlist = () => {
    addToWishlist(product);
    showToast(`${product.name} added to wishlist`, "success");
  };

  const handleCompare = () => {
    addToCompare(product);
    showToast(`${product.name} added to comparison`, "success");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-card w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-xl border border-border shadow-2xl animate-in zoom-in-95 duration-300">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-background/50 hover:bg-gold hover:text-background rounded-full flex items-center justify-center transition-colors backdrop-blur"
        >
          <X size={20} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {/* Image Gallery */}
          <div className="p-6 bg-[#111] flex flex-col items-center justify-center">
            <div className="aspect-square w-full max-w-md relative mb-6">
              <img 
                src={mainImage} 
                alt={product.name} 
                className="w-full h-full object-contain drop-shadow-2xl"
              />
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
              {product.images.map((img: string, idx: number) => (
                <button 
                  key={idx}
                  onClick={() => setMainImage(img)}
                  className={`w-20 h-20 shrink-0 border-2 rounded overflow-hidden transition-colors ${mainImage === img ? 'border-gold' : 'border-transparent hover:border-muted-foreground'}`}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="p-5 sm:p-8 flex flex-col">
            <p className="text-gold font-bold tracking-widest uppercase text-sm mb-2">{product.brand}</p>
            <h2 className="text-3xl font-display font-medium text-foreground mb-4">{product.name}</h2>
            
            <div className="flex items-center gap-4 mb-6">
              <RatingStars rating={product.rating} showCount count={product.reviews} />
              <span className="text-border">|</span>
              <span className="text-sm text-muted-foreground">SKU: {product.sku}</span>
            </div>

            <div className="flex flex-wrap items-end gap-3 mb-6">
              <span className="product-price text-3xl font-semibold text-foreground">PKR {product.price.toLocaleString()}</span>
              {product.oldPrice > product.price && (
                <span className="text-lg text-muted-foreground line-through mb-1">PKR {product.oldPrice.toLocaleString()}</span>
              )}
            </div>

            <p className="text-muted-foreground text-sm leading-relaxed mb-8 border-b border-border pb-8">
              {product.shortDescription}
            </p>

            <div className="mt-auto space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <QuantitySelector quantity={quantity} onChange={setQuantity} max={10} />
                <button 
                  onClick={handleAddToCart}
                  disabled={!product.stock}
                  className="flex-1 btn-gold py-3 rounded text-sm font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ShoppingBag size={18} />
                  {product.stock ? 'Add to Cart' : 'Out of Stock'}
                </button>
              </div>

              <div className="flex items-center gap-4">
                <button 
                  onClick={handleWishlist}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-gold transition-colors"
                >
                  <Heart size={16} className={isInWishlist(product.id) ? "text-destructive fill-destructive" : ""} />
                  Wishlist
                </button>
                <span className="text-border">|</span>
                <button 
                  onClick={handleCompare}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-gold transition-colors"
                >
                  <GitCompare size={16} className={isInCompare(product.id) ? "text-gold" : ""} />
                  Compare
                </button>
              </div>

              <div className="pt-4 mt-4 border-t border-border">
                <Link 
                  href={`/product/${product.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 text-sm text-gold hover:text-gold-light transition-colors font-medium"
                >
                  View Full Details <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
