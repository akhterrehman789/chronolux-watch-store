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
        className="product-card luxury-surface group relative flex flex-col rounded-xl overflow-hidden h-full"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Badges */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          {product.discount > 0 && (
            <span className="bg-[#7a1f1f] text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg">
              -{product.discount}%
            </span>
          )}
          {product.isNewArrival && (
            <span className="bg-gold text-background text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg">
              NEW
            </span>
          )}
        </div>

        <div className="absolute top-4 right-4 z-10">
          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur ${product.stock ? 'bg-emerald-500/14 text-emerald-200 border border-emerald-300/20' : 'bg-red-500/14 text-red-200 border border-red-300/20'}`}>
            {product.stock ? 'IN STOCK' : 'OUT OF STOCK'}
          </span>
        </div>

        {/* Image */}
        <Link href={`/product/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden bg-[#11100d]">
          <div className="absolute inset-0 bg-gradient-to-b from-white/6 via-transparent to-black/35 z-[1] pointer-events-none"></div>
          <img 
            src={product.images[0]} 
            alt={product.name} 
            className={`w-full h-full object-cover img-zoom absolute inset-0 transition-opacity duration-700 ${isHovered && product.images.length > 1 ? 'opacity-0' : 'opacity-100'}`}
          />
          {product.images.length > 1 && (
            <img 
              src={product.images[1]} 
              alt={`${product.name} alternate view`} 
              className={`w-full h-full object-cover img-zoom absolute inset-0 transition-opacity duration-700 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
            />
          )}

          {/* Hover Actions */}
          <div className={`absolute bottom-5 left-0 right-0 z-10 flex justify-center gap-2 transition-all duration-300 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <button 
              onClick={handleToggleWishlist}
              className="w-11 h-11 rounded-full bg-black/58 backdrop-blur-md border border-white/15 text-foreground hover:bg-gold hover:text-background hover:border-gold flex items-center justify-center transition-colors shadow-lg"
              title={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart size={18} fill={inWishlist ? "currentColor" : "none"} className={inWishlist ? "text-destructive" : ""} />
            </button>
            <button 
              onClick={handleQuickView}
              className="w-11 h-11 rounded-full bg-black/58 backdrop-blur-md border border-white/15 text-foreground hover:bg-gold hover:text-background hover:border-gold flex items-center justify-center transition-colors shadow-lg"
              title="Quick view"
            >
              <Eye size={18} />
            </button>
            <button 
              onClick={handleToggleCompare}
              className="w-11 h-11 rounded-full bg-black/58 backdrop-blur-md border border-white/15 text-foreground hover:bg-gold hover:text-background hover:border-gold flex items-center justify-center transition-colors shadow-lg"
              title="Compare"
            >
              <GitCompare size={18} className={inCompare ? "text-gold" : ""} />
            </button>
          </div>
        </Link>

        {/* Content */}
        <div className="p-5 flex flex-col flex-grow">
          <p className="section-eyebrow mb-2">{product.brand}</p>
          <Link href={`/product/${product.slug}`} className="product-title text-foreground hover:text-gold transition-colors font-display text-lg leading-snug mb-3">
            {product.name}
          </Link>
          
          <div className="mt-auto">
            <div className="flex items-center justify-between gap-2 mb-4">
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
              className={`w-full mt-5 py-3 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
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
