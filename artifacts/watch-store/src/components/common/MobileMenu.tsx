import React from 'react';
import { Link, useLocation } from 'wouter';
import { X, ChevronRight, User, Heart, GitCompare, ShoppingBag } from 'lucide-react';
import { categories } from '@/data/categories';
import { useCartContext } from '@/context/CartContext';
import { useWishlistContext } from '@/context/WishlistContext';
import { useCompareContext } from '@/context/CompareContext';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  const [location] = useLocation();
  const { cartCount } = useCartContext();
  const { items: wishlistItems } = useWishlistContext();
  const { items: compareItems } = useCompareContext();

  if (!isOpen) return null;

  const handleLinkClick = () => {
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/72 backdrop-blur-md animate-in fade-in duration-200" onClick={onClose} />
      
      {/* Menu Panel */}
      <div className="relative w-[88%] max-w-sm h-full luxury-surface border-r border-white/10 shadow-2xl flex flex-col animate-in slide-in-from-left duration-300">
        <div className="p-5 border-b border-white/10 flex justify-between items-center bg-black/18">
          <span className="text-xl font-display font-bold tracking-wider">
            <span className="text-gold">CHRONO</span>LUX
          </span>
          <button onClick={onClose} className="p-2 -mr-2 text-muted-foreground hover:text-gold transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Main Links */}
          <nav className="p-4 space-y-1 border-b border-white/10">
            <Link href="/" onClick={handleLinkClick} className={`block px-4 py-3 rounded-lg text-sm font-medium ${location === '/' ? 'bg-gold/10 text-gold' : 'text-foreground hover:bg-white/5 hover:text-gold'}`}>Home</Link>
            <Link href="/shop" onClick={handleLinkClick} className={`block px-4 py-3 rounded-lg text-sm font-medium ${location === '/shop' ? 'bg-gold/10 text-gold' : 'text-foreground hover:bg-white/5 hover:text-gold'}`}>Shop All</Link>
            
            {/* Categories Submenu (Simplified for mobile) */}
            <div className="py-2 px-4">
              <p className="section-eyebrow mb-2">Categories</p>
              <ul className="space-y-1 ml-2 border-l border-white/10 pl-3">
                {categories.map(cat => (
                  <li key={cat.id}>
                    <Link href={`/shop/${cat.slug}`} onClick={handleLinkClick} className="block py-2 text-sm text-muted-foreground hover:text-gold">
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Link href="/about" onClick={handleLinkClick} className={`block px-4 py-3 rounded-lg text-sm font-medium ${location === '/about' ? 'bg-gold/10 text-gold' : 'text-foreground hover:bg-white/5 hover:text-gold'}`}>About Us</Link>
            <Link href="/blog" onClick={handleLinkClick} className={`block px-4 py-3 rounded-lg text-sm font-medium ${location.startsWith('/blog') ? 'bg-gold/10 text-gold' : 'text-foreground hover:bg-white/5 hover:text-gold'}`}>Journal</Link>
            <Link href="/contact" onClick={handleLinkClick} className={`block px-4 py-3 rounded-lg text-sm font-medium ${location === '/contact' ? 'bg-gold/10 text-gold' : 'text-foreground hover:bg-white/5 hover:text-gold'}`}>Contact</Link>
          </nav>

          {/* Quick Actions */}
          <div className="p-4 grid grid-cols-2 gap-2">
            <Link href="/account" onClick={handleLinkClick} className="flex flex-col items-center justify-center p-4 bg-white/5 rounded-xl border border-white/10 text-foreground hover:border-gold hover:text-gold transition-colors">
              <User size={24} className="mb-2" />
              <span className="text-xs font-medium">Account</span>
            </Link>
            <Link href="/cart" onClick={handleLinkClick} className="flex flex-col items-center justify-center p-4 bg-white/5 rounded-xl border border-white/10 text-foreground hover:border-gold hover:text-gold transition-colors relative">
              <div className="relative mb-2">
                <ShoppingBag size={24} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-gold text-background text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{cartCount}</span>
                )}
              </div>
              <span className="text-xs font-medium">Cart</span>
            </Link>
            <Link href="/wishlist" onClick={handleLinkClick} className="flex flex-col items-center justify-center p-4 bg-white/5 rounded-xl border border-white/10 text-foreground hover:border-gold hover:text-gold transition-colors">
              <div className="relative mb-2">
                <Heart size={24} />
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-gold text-background text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{wishlistItems.length}</span>
                )}
              </div>
              <span className="text-xs font-medium">Wishlist</span>
            </Link>
            <Link href="/compare" onClick={handleLinkClick} className="flex flex-col items-center justify-center p-4 bg-white/5 rounded-xl border border-white/10 text-foreground hover:border-gold hover:text-gold transition-colors">
              <div className="relative mb-2">
                <GitCompare size={24} />
                {compareItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-gold text-background text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{compareItems.length}</span>
                )}
              </div>
              <span className="text-xs font-medium">Compare</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
