import React, { useState } from 'react';
import { Link } from 'wouter';
import { ShoppingBag, Heart, GitCompare, Eye, Check } from 'lucide-react';
import { useCartContext } from '@/context/CartContext';
import { useWishlistContext } from '@/context/WishlistContext';
import { useCompareContext } from '@/context/CompareContext';
import { useToastContext } from '@/context/ToastContext';
import RatingStars from './RatingStars';
import QuickViewModal from './QuickViewModal';

interface ProductCardProps {
  product: any;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  
  const { addToCart } = useCartContext();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlistContext();
  const { addToCompare, isInCompare } = useCompareContext();
  const { showToast } = useToastContext();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    showToast(`${product.name} added to cart`, "success");
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
      showToast(`${product.name} removed from wishlist`, "info");
    } else {
      addToWishlist(product);
      showToast(`${product.name} added to wishlist`, "success");
    }
  };

  const handleToggleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isInCompare(product.id)) {
      addToCompare(product);
      showToast(`${product.name} added to comparison`, "success");
    }
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewOpen(true);
  };

  const inWishlist = isInWishlist(product.id);
  const inCompare = isInCompare(product.id);

  return (
    <>
      <div 
        className="product-card group relative flex flex-col bg-card border border-border rounded-lg overflow-hidden h-full"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
          {product.discount > 0 && (
            <span className="bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded">
              -{product.discount}%
            </span>
          )}
          {product.isNewArrival && (
            <span className="bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded">
              NEW
            </span>
          )}
        </div>

        <div className="absolute top-3 right-3 z-10">
          <span className={`text-[10px] font-bold px-2 py-1 rounded ${product.stock ? 'bg-green-900 text-green-100' : 'bg-red-900 text-red-100'}`}>
            {product.stock ? 'IN STOCK' : 'OUT OF STOCK'}
          </span>
        </div>

        {/* Image */}
        <Link href={`/product/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden bg-[#111]">
          <img 
            src={product.images[0]} 
            alt={product.name} 
            className={`w-full h-full object-cover img-zoom absolute inset-0 transition-opacity duration-500 ${isHovered && product.images.length > 1 ? 'opacity-0' : 'opacity-100'}`}
          />
          {product.images.length > 1 && (
            <img 
              src={product.images[1]} 
              alt={`${product.name} alternate view`} 
              className={`w-full h-full object-cover img-zoom absolute inset-0 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
            />
          )}

          {/* Hover Actions */}
          <div className={`absolute bottom-4 left-0 right-0 flex justify-center gap-2 transition-all duration-300 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <button 
              onClick={handleToggleWishlist}
              className="w-10 h-10 rounded-full bg-card/90 backdrop-blur text-foreground hover:bg-gold hover:text-background flex items-center justify-center transition-colors shadow-lg"
              title={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart size={18} fill={inWishlist ? "currentColor" : "none"} className={inWishlist ? "text-destructive" : ""} />
            </button>
            <button 
              onClick={handleQuickView}
              className="w-10 h-10 rounded-full bg-card/90 backdrop-blur text-foreground hover:bg-gold hover:text-background flex items-center justify-center transition-colors shadow-lg"
              title="Quick view"
            >
              <Eye size={18} />
            </button>
            <button 
              onClick={handleToggleCompare}
              className="w-10 h-10 rounded-full bg-card/90 backdrop-blur text-foreground hover:bg-gold hover:text-background flex items-center justify-center transition-colors shadow-lg"
              title="Compare"
            >
              <GitCompare size={18} className={inCompare ? "text-gold" : ""} />
            </button>
          </div>
        </Link>

        {/* Content */}
        <div className="p-4 flex flex-col flex-grow">
          <p className="text-gold text-xs font-bold tracking-widest uppercase mb-1">{product.brand}</p>
          <Link href={`/product/${product.slug}`} className="text-foreground hover:text-gold transition-colors font-medium text-sm mb-2 line-clamp-2">
            {product.name}
          </Link>
          
          <div className="mt-auto">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-foreground font-semibold">PKR {product.price.toLocaleString()}</span>
              {product.oldPrice > product.price && (
                <span className="text-muted-foreground text-xs line-through">PKR {product.oldPrice.toLocaleString()}</span>
              )}
            </div>
            
            <div className="flex items-center justify-between">
              <RatingStars rating={product.rating} showCount count={product.reviews} />
            </div>

            <button 
              onClick={handleAddToCart}
              disabled={!product.stock}
              className={`w-full mt-4 py-2.5 rounded text-sm font-medium flex items-center justify-center gap-2 transition-colors ${
                product.stock ? 'btn-outline-gold' : 'bg-muted text-muted-foreground cursor-not-allowed'
              }`}
            >
              <ShoppingBag size={16} />
              {product.stock ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>
        </div>
      </div>

      {quickViewOpen && (
        <QuickViewModal product={product} onClose={() => setQuickViewOpen(false)} />
      )}
    </>
  );
};

export default ProductCard;
