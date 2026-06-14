import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Breadcrumb from '@/components/common/Breadcrumb';
import ProductCard from '@/components/product/ProductCard';
import FilterSidebar from '@/components/shop/FilterSidebar';
import Pagination from '@/components/shop/Pagination';
import { ProductCardSkeleton } from '@/components/ui/SkeletonLoader';
import EmptyState from '@/components/ui/EmptyState';
import { products } from '@/data/products';
import { Filter, SlidersHorizontal, PackageX } from 'lucide-react';
import { useLocation } from 'wouter';

const Shop = () => {
  const [location] = useLocation();
  const [isLoading, setIsLoading] = React.useState(true);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = React.useState(false);
  const [filters, setFilters] = React.useState({
    brand: [],
    category: [],
    gender: [],
    priceRange: [0, 500000],
    inStock: false,
    onSale: false,
    page: 1,
    sort: 'featured'
  });

  const ITEMS_PER_PAGE = 8;

  React.useEffect(() => {
    // Check URL params or path for initial filters
    if (location.startsWith('/shop/')) {
      const cat = location.replace('/shop/', '');
      if (cat !== 'new-arrivals' && cat !== 'sale' && cat !== 'luxury-collection') {
        setFilters(prev => ({ ...prev, category: [cat] }));
      } else if (cat === 'sale') {
        setFilters(prev => ({ ...prev, onSale: true }));
      }
    }
    
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [location]);

  // Filter products
  let filteredProducts = products.filter(p => {
    if (filters.brand.length > 0 && !filters.brand.includes(p.brand)) return false;
    // Map category slug to string for dummy data if needed, simplified here
    // In real app, we'd compare properly
    if (filters.category.length > 0) {
      const match = filters.category.some((c: string) => p.category.toLowerCase().replace(' ', '-') === c);
      if (!match) return false;
    }
    if (filters.gender.length > 0 && !filters.gender.includes(p.gender)) return false;
    if (filters.inStock && !p.stock) return false;
    if (filters.onSale && !p.isOnSale) return false;
    return true;
  });

  // Sort products
  switch (filters.sort) {
    case 'price-asc':
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      filteredProducts.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      // Dummy data doesn't have dates, sort by id descending
      filteredProducts.sort((a, b) => b.id - a.id);
      break;
    default: // featured
      filteredProducts.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
  }

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const currentProducts = filteredProducts.slice(
    (filters.page - 1) * ITEMS_PER_PAGE,
    filters.page * ITEMS_PER_PAGE
  );

  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      
      {/* Banner */}
      <div className="bg-[#050505] pt-32 pb-16 border-b border-border">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Shop' }]} />
          <h1 className="text-4xl md:text-5xl font-display font-medium text-foreground mb-4">Our Collection</h1>
          <p className="text-muted-foreground max-w-2xl">Discover horological excellence through our curated selection of premium timepieces.</p>
        </div>
      </div>

      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block w-64 shrink-0">
            <FilterSidebar filters={filters} setFilters={setFilters} />
          </div>

          {/* Mobile Filter Drawer */}
          {isMobileFilterOpen && (
            <div className="fixed inset-0 z-50 lg:hidden flex">
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMobileFilterOpen(false)} />
              <div className="relative w-4/5 max-w-xs h-full bg-background animate-in slide-in-from-left">
                <FilterSidebar 
                  filters={filters} 
                  setFilters={setFilters} 
                  isMobile={true} 
                  onClose={() => setIsMobileFilterOpen(false)} 
                />
              </div>
            </div>
          )}

          {/* Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
              <div className="text-sm text-muted-foreground">
                Showing <span className="text-foreground font-medium">{filteredProducts.length}</span> results
              </div>
              
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <button 
                  onClick={() => setIsMobileFilterOpen(true)}
                  className="lg:hidden flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 border border-border rounded text-sm font-medium"
                >
                  <Filter size={16} /> Filters
                </button>
                
                <div className="flex items-center gap-2 flex-1 sm:flex-none">
                  <SlidersHorizontal size={16} className="text-muted-foreground hidden sm:block" />
                  <select 
                    value={filters.sort}
                    onChange={(e) => setFilters(prev => ({ ...prev, sort: e.target.value }))}
                    className="w-full sm:w-auto bg-background border border-border rounded px-4 py-2 text-sm focus:outline-none focus:border-gold"
                  >
                    <option value="featured">Featured</option>
                    <option value="newest">Newest Arrivals</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Grid */}
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => <ProductCardSkeleton key={i} />)}
              </div>
            ) : filteredProducts.length === 0 ? (
              <EmptyState 
                icon={PackageX} 
                title="No products found" 
                description="Try adjusting your filters to find what you're looking for."
                actionText="Clear Filters"
                actionHref="#"
              />
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
                  {currentProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                <Pagination 
                  currentPage={filters.page} 
                  totalPages={totalPages} 
                  onPageChange={(page) => setFilters(prev => ({ ...prev, page }))} 
                />
              </>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Shop;
