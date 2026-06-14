import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Search, ShoppingBag, Heart, GitCompare, User, Menu, X, Sparkles } from 'lucide-react';
import { useCartContext } from '@/context/CartContext';
import { useWishlistContext } from '@/context/WishlistContext';
import { useCompareContext } from '@/context/CompareContext';
import MobileMenu from './MobileMenu';
import { categories } from '@/data/categories';
import { products } from '@/data/products';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [location] = useLocation();
  
  const { cartCount } = useCartContext();
  const { items: wishlistItems } = useWishlistContext();
  const { items: compareItems } = useCompareContext();
  
  const announcements = [
    "Free insured delivery over PKR 5,000",
    "Authentic watches. Documented warranty.",
    "Collector support, seven days a week"
  ];

  const searchResults = searchTerm.trim()
    ? products.filter((product) => {
        const query = searchTerm.toLowerCase();
        return [product.name, product.brand, product.category, product.movement, product.dialColor]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(query));
      }).slice(0, 5)
    : [];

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
    <header className={`fixed top-0 w-full z-40 transition-all duration-300 ${isScrolled ? 'bg-[#080706]/94 backdrop-blur-xl shadow-[0_18px_60px_rgba(0,0,0,0.38)]' : 'bg-[#080706]/98'}`}>
      {/* Announcement Bar */}
      <div className="announcement-bar border-b border-white/10 bg-[#f0d98b] text-[#0b0906] text-center text-[10px] sm:text-xs py-2 font-semibold px-3">
        <p className="animate-fade-in tracking-[0.08em] sm:tracking-[0.14em] uppercase">{announcements[announcementIndex]}</p>
      </div>

      <div className="mx-auto w-full max-w-7xl px-3 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between gap-2 sm:gap-3 h-16 sm:h-18 lg:h-20">
          {/* Mobile Menu Toggle */}
          <button 
            className="xl:hidden w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/15 bg-white/[0.03] text-[#F7F0E3] hover:text-gold hover:border-gold/50 hover:bg-gold/10 transition-colors flex items-center justify-center shrink-0"
            onClick={() => setMobileMenuOpen(true)}
            data-testid="button-mobile-menu"
          >
            <Menu size={24} />
          </button>

          {/* Logo */}
          <Link href="/" className="group min-w-0 shrink flex items-center gap-2 sm:gap-3" data-testid="link-home">
            <span className="hidden sm:flex w-10 h-10 rounded-full border border-gold/40 items-center justify-center text-gold group-hover:bg-gold group-hover:text-background transition-colors shrink-0">
              <Sparkles size={17} />
            </span>
            <span className="font-display font-bold tracking-wide sm:tracking-wider text-xl sm:text-2xl whitespace-nowrap">
              <span className="text-gold">CHRONO</span><span className="text-[#F7F0E3]">LUX</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-9">
            <Link href="/" className={`text-xs font-semibold uppercase tracking-[0.18em] hover:text-gold transition-colors ${location === '/' ? 'text-gold' : 'text-foreground/84'}`}>Home</Link>
            
            <div className="relative group">
              <Link href="/shop" className={`text-xs font-semibold uppercase tracking-[0.18em] hover:text-gold transition-colors flex items-center gap-1 ${location.startsWith('/shop') ? 'text-gold' : 'text-foreground/84'}`}>
                Shop
              </Link>
              {/* Mega Menu Dropdown */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-6 w-[680px] luxury-surface p-7 rounded-xl opacity-0 invisible translate-y-3 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 grid grid-cols-3 gap-7">
                <div>
                  <h4 className="section-eyebrow mb-3 border-b border-white/10 pb-3">Categories</h4>
                  <ul className="space-y-2">
                    {categories.slice(0, 5).map(cat => (
                      <li key={cat.id}>
                        <Link href={`/shop/${cat.slug}`} className="text-sm text-muted-foreground hover:text-gold transition-colors">{cat.name}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="section-eyebrow mb-3 border-b border-white/10 pb-3">Collections</h4>
                  <ul className="space-y-2">
                    <li><Link href="/shop/new-arrivals" className="text-sm text-muted-foreground hover:text-gold transition-colors">New Arrivals</Link></li>
                    <li><Link href="/shop/sale" className="text-sm text-destructive hover:text-gold transition-colors">Special Offers</Link></li>
                    <li><Link href="/shop/luxury-collection" className="text-sm text-muted-foreground hover:text-gold transition-colors">Luxury Exclusives</Link></li>
                  </ul>
                </div>
                <div className="relative h-full rounded-lg overflow-hidden group/img border border-white/10">
                  <img src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=700&auto=format&fit=crop" alt="Featured" className="w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-4">
                    <Link href="/shop" className="btn-outline-gold px-4 py-2 text-xs uppercase tracking-[0.18em] backdrop-blur-sm">Shop Now</Link>
                  </div>
                </div>
              </div>
            </div>

            <Link href="/about" className={`text-xs font-semibold uppercase tracking-[0.18em] hover:text-gold transition-colors ${location === '/about' ? 'text-gold' : 'text-foreground/84'}`}>About</Link>
            <Link href="/blog" className={`text-xs font-semibold uppercase tracking-[0.18em] hover:text-gold transition-colors ${location.startsWith('/blog') ? 'text-gold' : 'text-foreground/84'}`}>Journal</Link>
            <Link href="/contact" className={`text-xs font-semibold uppercase tracking-[0.18em] hover:text-gold transition-colors ${location === '/contact' ? 'text-gold' : 'text-foreground/84'}`}>Contact</Link>
          </nav>

          {/* Icons */}
          <div className="flex items-center justify-end gap-1.5 sm:gap-2 lg:gap-3 shrink-0">
            <button onClick={() => setSearchOpen(true)} className="header-icon w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/15 bg-white/[0.03] text-[#F7F0E3] hover:text-gold hover:border-gold/50 hover:bg-gold/10 transition-colors flex items-center justify-center" data-testid="button-search" aria-label="Search">
              <Search size={18} />
            </button>
            <Link href="/compare" className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/15 bg-white/[0.03] text-[#F7F0E3] hover:text-gold hover:border-gold/50 hover:bg-gold/10 transition-colors relative hidden md:flex items-center justify-center" data-testid="link-compare" aria-label="Compare">
              <GitCompare size={18} />
              {compareItems.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gold text-background text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-[0_0_14px_rgba(212,175,55,.45)]">
                  {compareItems.length}
                </span>
              )}
            </Link>
            <Link href="/wishlist" className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/15 bg-white/[0.03] text-[#F7F0E3] hover:text-gold hover:border-gold/50 hover:bg-gold/10 transition-colors relative hidden md:flex items-center justify-center" data-testid="link-wishlist" aria-label="Wishlist">
              <Heart size={18} />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gold text-background text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-[0_0_14px_rgba(212,175,55,.45)]">
                  {wishlistItems.length}
                </span>
              )}
            </Link>
            <Link href="/cart" className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/15 bg-white/[0.03] text-[#F7F0E3] hover:text-gold hover:border-gold/50 hover:bg-gold/10 transition-colors relative flex items-center justify-center" data-testid="link-cart" aria-label="Cart">
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gold text-background text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-[0_0_14px_rgba(212,175,55,.45)]">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link href="/login" className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/15 bg-white/[0.03] text-[#F7F0E3] hover:text-gold hover:border-gold/50 hover:bg-gold/10 transition-colors hidden lg:flex items-center justify-center" data-testid="link-account" aria-label="Account">
              <User size={18} />
            </Link>
          </div>
        </div>
      </div>

      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-black/72 backdrop-blur-md animate-in fade-in duration-200">
          <div className="container mx-auto px-4 pt-28">
            <div className="luxury-surface rounded-2xl max-w-3xl mx-auto overflow-hidden">
              <div className="flex items-center gap-3 border-b border-white/10 p-4 sm:p-6">
                <Search className="text-gold shrink-0" size={22} />
                <input
                  autoFocus
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search by brand, collection, movement..."
                  className="flex-1 bg-transparent text-lg sm:text-2xl font-display outline-none placeholder:text-muted-foreground"
                />
                <button onClick={() => setSearchOpen(false)} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:text-gold hover:border-gold/40 transition-colors">
                  <X size={20} />
                </button>
              </div>
              <div className="p-4 sm:p-6">
                {searchTerm.trim() && searchResults.length === 0 && (
                  <p className="text-muted-foreground text-sm">No watches found. Try "Seiko", "Automatic", or "Blue".</p>
                )}
                {!searchTerm.trim() && (
                  <div className="flex flex-wrap gap-2">
                    {['Automatic', 'Dress Watch', 'Swiss Made', 'Blue Dial'].map((term) => (
                      <button key={term} onClick={() => setSearchTerm(term)} className="btn-outline-gold px-4 py-2 rounded-full text-xs uppercase tracking-[0.14em]">
                        {term}
                      </button>
                    ))}
                  </div>
                )}
                <div className="space-y-3">
                  {searchResults.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors"
                    >
                      <img src={product.images[0]} alt={product.name} className="w-16 h-16 rounded-lg object-cover bg-card" />
                      <div className="min-w-0">
                        <p className="section-eyebrow">{product.brand}</p>
                        <p className="font-medium leading-snug">{product.name}</p>
                        <p className="text-sm text-gold">PKR {product.price.toLocaleString()}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
