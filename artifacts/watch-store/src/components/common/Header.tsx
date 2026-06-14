import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Search, ShoppingBag, Heart, GitCompare, User, Menu, X } from 'lucide-react';
import { useCartContext } from '@/context/CartContext';
import { useWishlistContext } from '@/context/WishlistContext';
import { useCompareContext } from '@/context/CompareContext';
import MobileMenu from './MobileMenu';
import { categories } from '@/data/categories';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const [location] = useLocation();
  
  const { cartCount } = useCartContext();
  const { items: wishlistItems } = useWishlistContext();
  const { items: compareItems } = useCompareContext();
  
  const announcements = [
    "Free shipping on orders over PKR 5,000",
    "Authentic Watches Only",
    "1 Year Warranty on All Watches"
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnnouncementIndex((prev) => (prev + 1) % announcements.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [announcements.length]);

  return (
    <header className={`fixed top-0 w-full z-40 transition-all duration-300 ${isScrolled ? 'bg-background/95 backdrop-blur-md shadow-md py-2' : 'bg-background py-4'}`}>
      {/* Announcement Bar */}
      <div className="bg-gold text-background text-center text-sm py-1.5 font-medium px-4 announcement-bar">
        <p className="animate-fade-in">{announcements[announcementIndex]}</p>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mt-2">
          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-foreground hover:text-gold transition-colors"
            onClick={() => setMobileMenuOpen(true)}
            data-testid="button-mobile-menu"
          >
            <Menu size={24} />
          </button>

          {/* Logo */}
          <Link href="/" className="text-2xl font-display font-bold tracking-wider" data-testid="link-home">
            <span className="text-gold">CHRONO</span>
            <span className="text-foreground">LUX</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/" className={`text-sm font-medium hover:text-gold transition-colors ${location === '/' ? 'text-gold' : 'text-foreground'}`}>Home</Link>
            
            <div className="relative group">
              <Link href="/shop" className={`text-sm font-medium hover:text-gold transition-colors flex items-center gap-1 ${location.startsWith('/shop') ? 'text-gold' : 'text-foreground'}`}>
                Shop
              </Link>
              {/* Mega Menu Dropdown */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[600px] bg-card border border-border shadow-2xl p-6 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 grid grid-cols-3 gap-6">
                <div>
                  <h4 className="font-display text-gold mb-3 border-b border-border pb-2">Categories</h4>
                  <ul className="space-y-2">
                    {categories.slice(0, 5).map(cat => (
                      <li key={cat.id}>
                        <Link href={`/shop/${cat.slug}`} className="text-sm text-muted-foreground hover:text-gold transition-colors">{cat.name}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-display text-gold mb-3 border-b border-border pb-2">Collections</h4>
                  <ul className="space-y-2">
                    <li><Link href="/shop/new-arrivals" className="text-sm text-muted-foreground hover:text-gold transition-colors">New Arrivals</Link></li>
                    <li><Link href="/shop/sale" className="text-sm text-destructive hover:text-gold transition-colors">Special Offers</Link></li>
                    <li><Link href="/shop/luxury-collection" className="text-sm text-muted-foreground hover:text-gold transition-colors">Luxury Exclusives</Link></li>
                  </ul>
                </div>
                <div className="relative h-full rounded-md overflow-hidden group/img">
                  <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600" alt="Featured" className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-110" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <Link href="/shop" className="btn-outline-gold px-4 py-2 text-sm uppercase tracking-wider backdrop-blur-sm">Shop Now</Link>
                  </div>
                </div>
              </div>
            </div>

            <Link href="/about" className={`text-sm font-medium hover:text-gold transition-colors ${location === '/about' ? 'text-gold' : 'text-foreground'}`}>About</Link>
            <Link href="/blog" className={`text-sm font-medium hover:text-gold transition-colors ${location.startsWith('/blog') ? 'text-gold' : 'text-foreground'}`}>Blog</Link>
            <Link href="/contact" className={`text-sm font-medium hover:text-gold transition-colors ${location === '/contact' ? 'text-gold' : 'text-foreground'}`}>Contact</Link>
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-4 lg:gap-6">
            <button className="text-foreground hover:text-gold transition-colors" data-testid="button-search">
              <Search size={20} />
            </button>
            <Link href="/compare" className="text-foreground hover:text-gold transition-colors relative hidden sm:block" data-testid="link-compare">
              <GitCompare size={20} />
              {compareItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold text-background text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {compareItems.length}
                </span>
              )}
            </Link>
            <Link href="/wishlist" className="text-foreground hover:text-gold transition-colors relative hidden sm:block" data-testid="link-wishlist">
              <Heart size={20} />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold text-background text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>
            <Link href="/cart" className="text-foreground hover:text-gold transition-colors relative" data-testid="link-cart">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold text-background text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link href="/login" className="text-foreground hover:text-gold transition-colors hidden sm:block" data-testid="link-account">
              <User size={20} />
            </Link>
          </div>
        </div>
      </div>

      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </header>
  );
};

export default Header;
