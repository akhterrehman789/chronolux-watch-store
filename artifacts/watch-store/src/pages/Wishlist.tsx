import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Breadcrumb from '@/components/common/Breadcrumb';
import ProductCard from '@/components/product/ProductCard';
import EmptyState from '@/components/ui/EmptyState';
import { useWishlistContext } from '@/context/WishlistContext';
import { useCartContext } from '@/context/CartContext';
import { Heart, ShoppingBag, X } from 'lucide-react';
import { useToastContext } from '@/context/ToastContext';

const Wishlist = () => {
  const { items, removeFromWishlist } = useWishlistContext();
  const { addToCart } = useCartContext();
  const { showToast } = useToastContext();

  const handleMoveAllToCart = () => {
    items.forEach((item: any) => {
      addToCart(item);
    });
    showToast(`Added ${items.length} items to cart`, "success");
    // Optionally clear wishlist here
  };

  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      
      <main className="flex-grow pt-[104px]">
        <div className="container mx-auto px-4 py-12">
          <Breadcrumb items={[{ label: 'Wishlist' }]} />
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <p className="section-eyebrow mb-3">Saved selections</p>
              <h1 className="text-4xl md:text-5xl font-display font-medium text-foreground">My Wishlist</h1>
            </div>
            {items.length > 0 && (
              <button 
                onClick={handleMoveAllToCart}
                className="btn-outline-gold px-6 py-3 rounded-lg text-sm font-medium flex items-center gap-2"
              >
                <ShoppingBag size={16} /> Move All to Cart
              </button>
            )}
          </div>

          {items.length === 0 ? (
            <EmptyState 
              icon={Heart} 
              title="Your wishlist is empty" 
              description="Save items you love to your wishlist. Review them anytime and easily move them to your cart."
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {items.map((product: any) => (
                <div key={product.id} className="relative group">
                  <ProductCard product={product} />
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      removeFromWishlist(product.id);
                      showToast(`${product.name} removed`, "info");
                    }}
                    className="wishlist-remove absolute top-3 right-3 z-20 w-10 h-10 bg-black/70 backdrop-blur text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-destructive transition-all"
                    aria-label={`Remove ${product.name} from wishlist`}
                  >
                    <X size={17} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Wishlist;
