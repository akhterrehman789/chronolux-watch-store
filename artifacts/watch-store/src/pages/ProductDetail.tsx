import React, { useState, useEffect } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Breadcrumb from '@/components/common/Breadcrumb';
import RatingStars from '@/components/product/RatingStars';
import QuantitySelector from '@/components/product/QuantitySelector';
import ProductCard from '@/components/product/ProductCard';
import { products } from '@/data/products';
import { reviews } from '@/data/reviews';
import { useCartContext } from '@/context/CartContext';
import { useWishlistContext } from '@/context/WishlistContext';
import { useCompareContext } from '@/context/CompareContext';
import { useToastContext } from '@/context/ToastContext';
import { useRoute, useLocation } from 'wouter';
import { Heart, GitCompare, Share2, ShieldCheck, Clock, RefreshCw, Truck } from 'lucide-react';

const ProductDetail = () => {
  const [, params] = useRoute('/product/:slug');
  const [location, setLocation] = useLocation();
  const product = products.find(p => p.slug === params?.slug);
  
  const [mainImage, setMainImage] = useState(product?.images[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [isZooming, setIsZooming] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const { addToCart } = useCartContext();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlistContext();
  const { addToCompare, isInCompare } = useCompareContext();
  const { showToast } = useToastContext();

  useEffect(() => {
    if (product) {
      setMainImage(product.images[0]);
      setQuantity(1);
      window.scrollTo(0, 0);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex flex-col pt-[104px]">
        <Header />
        <div className="flex-grow flex items-center justify-center">
          <p>Product not found</p>
        </div>
        <Footer />
      </div>
    );
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePosition({ x, y });
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    showToast(`Added ${quantity} x ${product.name} to cart`, "success");
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    setLocation('/checkout');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      
      <main className="flex-grow pt-[104px]">
        <div className="container mx-auto px-4 py-8">
          <Breadcrumb items={[
            { label: 'Shop', href: '/shop' },
            { label: product.category, href: `/shop/${product.category.toLowerCase().replace(' ', '-')}` },
            { label: product.name }
          ]} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {/* Images */}
            <div className="flex flex-col gap-4">
              <div 
                className="aspect-square luxury-surface rounded-2xl overflow-hidden relative cursor-crosshair"
                onMouseEnter={() => setIsZooming(true)}
                onMouseLeave={() => setIsZooming(false)}
                onMouseMove={handleMouseMove}
              >
                <img 
                  src={mainImage} 
                  alt={product.name} 
                  className={`w-full h-full object-cover transition-opacity duration-300 ${isZooming ? 'opacity-0' : 'opacity-100'}`}
                />
                {isZooming && (
                  <div 
                    className="absolute inset-0 bg-no-repeat rounded-2xl"
                    style={{
                      backgroundImage: `url(${mainImage})`,
                      backgroundPosition: `${mousePosition.x}% ${mousePosition.y}%`,
                      backgroundSize: '200%'
                    }}
                  />
                )}
                {product.discount > 0 && (
                  <div className="absolute top-4 left-4 z-10 bg-[#7a1f1f] text-white text-sm font-bold px-3 py-1 rounded-full">
                    -{product.discount}%
                  </div>
                )}
              </div>
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
                {product.images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setMainImage(img)}
                    className={`w-24 h-24 shrink-0 bg-[#111] rounded-xl overflow-hidden border-2 transition-colors ${mainImage === img ? 'border-gold' : 'border-white/10 hover:border-white/30'}`}
                  >
                    <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="flex flex-col luxury-surface rounded-2xl p-6 md:p-8 h-fit">
              <p className="section-eyebrow mb-3">{product.brand}</p>
              <h1 className="text-4xl md:text-5xl font-display font-medium text-foreground mb-4 leading-tight">{product.name}</h1>
              
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <RatingStars rating={product.rating} showCount count={product.reviews} />
                <span className="text-border">|</span>
                <span className="text-sm text-muted-foreground">SKU: {product.sku}</span>
                <span className="text-border">|</span>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${product.stock ? 'bg-emerald-500/14 text-emerald-200 border border-emerald-300/20' : 'bg-red-500/14 text-red-200 border border-red-300/20'}`}>
                  {product.stock ? 'IN STOCK' : 'OUT OF STOCK'}
                </span>
              </div>

              <div className="flex flex-wrap items-end gap-3 mb-6">
                <span className="product-price text-4xl font-semibold text-foreground">PKR {product.price.toLocaleString()}</span>
                {product.oldPrice > product.price && (
                  <span className="text-xl text-muted-foreground line-through mb-1">PKR {product.oldPrice.toLocaleString()}</span>
                )}
              </div>

              <p className="text-muted-foreground leading-relaxed mb-8">
                {product.shortDescription}
              </p>

              <div className="space-y-6 mb-8 border-y border-white/10 py-8">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <QuantitySelector quantity={quantity} onChange={setQuantity} max={10} />
                  <div className="flex-1 w-full flex gap-4">
                    <button 
                      onClick={handleAddToCart}
                      disabled={!product.stock}
                      className="flex-1 btn-outline-gold py-3 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Add to Cart
                    </button>
                    <button 
                      onClick={handleBuyNow}
                      disabled={!product.stock}
                      className="flex-1 btn-gold py-3 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <button 
                    onClick={() => {
                      if (isInWishlist(product.id)) {
                        removeFromWishlist(product.id);
                        showToast(`${product.name} removed from wishlist`, "info");
                      } else {
                        addToWishlist(product);
                        showToast(`${product.name} added to wishlist`, "success");
                      }
                    }}
                    className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-gold transition-colors"
                  >
                    <Heart size={18} className={isInWishlist(product.id) ? "text-destructive fill-destructive" : ""} />
                    {isInWishlist(product.id) ? "Remove Wishlist" : "Add to Wishlist"}
                  </button>
                  <button 
                    onClick={() => {
                      if (!isInCompare(product.id)) {
                        addToCompare(product);
                        showToast(`${product.name} added to comparison`, "success");
                      }
                    }}
                    className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-gold transition-colors"
                  >
                    <GitCompare size={18} className={isInCompare(product.id) ? "text-gold" : ""} />
                    Compare
                  </button>
                  <button className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-gold transition-colors">
                    <Share2 size={18} />
                    Share
                  </button>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-3 bg-white/5 rounded-xl p-3">
                  <ShieldCheck size={20} className="text-gold" />
                  <span className="text-sm font-medium">100% Authentic</span>
                </div>
                <div className="flex items-center gap-3 bg-white/5 rounded-xl p-3">
                  <Clock size={20} className="text-gold" />
                  <span className="text-sm font-medium">{product.warranty} Warranty</span>
                </div>
                <div className="flex items-center gap-3 bg-white/5 rounded-xl p-3">
                  <RefreshCw size={20} className="text-gold" />
                  <span className="text-sm font-medium">14-Day Returns</span>
                </div>
                <div className="flex items-center gap-3 bg-white/5 rounded-xl p-3">
                  <Truck size={20} className="text-gold" />
                  <span className="text-sm font-medium">Free Shipping</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mb-20">
            <div className="flex overflow-x-auto border-b border-white/10 mb-8 scrollbar-none">
              {['description', 'specifications', 'reviews', 'shipping'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-8 py-4 text-sm font-medium uppercase tracking-wider whitespace-nowrap border-b-2 transition-colors ${activeTab === tab ? 'border-gold text-gold' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="min-h-[300px]">
              {activeTab === 'description' && (
                <div className="prose prose-invert max-w-4xl text-muted-foreground leading-relaxed">
                  <p>Discover the pinnacle of horological craftsmanship with the {product.name}. This extraordinary timepiece embodies the rich heritage and uncompromising quality that {product.brand} is renowned for.</p>
                  <p>Designed for the discerning individual, the watch features a stunning {product.dialColor} dial encased in robust {product.caseMaterial}. The precision {product.movement} movement ensures flawless timekeeping, while the {product.strapMaterial} strap offers both supreme comfort and enduring style.</p>
                  <p>Whether attending a formal gala or navigating the daily demands of professional life, this watch stands as a testament to your refined taste and appreciation for genuine luxury.</p>
                </div>
              )}

              {activeTab === 'specifications' && (
                <div className="max-w-4xl luxury-surface rounded-2xl overflow-hidden">
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="p-4 border-b md:border-b-0 md:border-r border-border flex justify-between">
                      <span className="text-muted-foreground">Brand</span>
                      <span className="font-medium text-foreground">{product.brand}</span>
                    </div>
                    <div className="p-4 border-b border-border flex justify-between">
                      <span className="text-muted-foreground">Model</span>
                      <span className="font-medium text-foreground">{product.model}</span>
                    </div>
                    <div className="p-4 border-b md:border-b-0 md:border-r border-border flex justify-between">
                      <span className="text-muted-foreground">Movement</span>
                      <span className="font-medium text-foreground">{product.movement}</span>
                    </div>
                    <div className="p-4 border-b border-border flex justify-between">
                      <span className="text-muted-foreground">Case Size</span>
                      <span className="font-medium text-foreground">{product.caseSize}</span>
                    </div>
                    <div className="p-4 border-b md:border-b-0 md:border-r border-border flex justify-between">
                      <span className="text-muted-foreground">Case Material</span>
                      <span className="font-medium text-foreground">{product.caseMaterial}</span>
                    </div>
                    <div className="p-4 border-b border-border flex justify-between">
                      <span className="text-muted-foreground">Glass Type</span>
                      <span className="font-medium text-foreground">{product.glassType}</span>
                    </div>
                    <div className="p-4 border-b md:border-b-0 md:border-r border-border flex justify-between">
                      <span className="text-muted-foreground">Water Resistance</span>
                      <span className="font-medium text-foreground">{product.waterResistance}</span>
                    </div>
                    <div className="p-4 flex justify-between">
                      <span className="text-muted-foreground">Warranty</span>
                      <span className="font-medium text-foreground">{product.warranty}</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="max-w-4xl">
                  <div className="flex items-center gap-6 mb-8 p-6 luxury-surface rounded-2xl">
                    <div className="text-center">
                      <div className="text-5xl font-display font-medium text-foreground mb-2">{product.rating.toFixed(1)}</div>
                      <RatingStars rating={product.rating} size={20} />
                      <div className="text-sm text-muted-foreground mt-2">Based on {product.reviews} reviews</div>
                    </div>
                    <div className="flex-1 pl-6 border-l border-border space-y-2">
                      {[5,4,3,2,1].map(star => (
                        <div key={star} className="flex items-center gap-3">
                          <span className="text-sm text-muted-foreground w-3">{star}</span>
                          <Star size={12} className="text-gold" />
                          <div className="flex-1 h-2 bg-background rounded-full overflow-hidden">
                            <div className="h-full bg-gold rounded-full" style={{ width: star > 3 ? '80%' : star === 3 ? '15%' : '5%' }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    {reviews.slice(0, 3).map(review => (
                      <div key={review.id} className="border-b border-border pb-6">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-card flex items-center justify-center font-medium border border-border">
                              {review.avatar}
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{review.name}</p>
                              <RatingStars rating={review.rating} size={14} />
                            </div>
                          </div>
                          <span className="text-sm text-muted-foreground">{review.date}</span>
                        </div>
                        <h5 className="font-medium text-foreground mt-3 mb-2">{review.title}</h5>
                        <p className="text-sm text-muted-foreground">{review.body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'shipping' && (
                <div className="prose prose-invert max-w-4xl text-muted-foreground">
                  <h4>Delivery Information</h4>
                  <p>We offer secure, insured shipping on all our timepieces. Orders are typically processed within 24 hours of payment confirmation.</p>
                  <ul>
                    <li>Standard Shipping (3-5 business days): Free for orders over PKR 5,000.</li>
                    <li>Express Shipping (1-2 business days): PKR 500 flat rate.</li>
                  </ul>
                  <h4>Returns Policy</h4>
                  <p>You may return your watch within 14 days of receipt for a full refund or exchange. The watch must be unworn, in its original condition, with all tags and protective films intact. Custom-ordered or modified watches are non-returnable.</p>
                </div>
              )}
            </div>
          </div>

          {/* Related Products */}
          <div>
            <p className="section-eyebrow mb-3">You may also like</p>
            <h3 className="text-3xl font-display font-medium mb-8">Related Products</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.filter(p => p.id !== product.id && p.brand === product.brand).slice(0, 4).map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      </main>
      
      {/* Mobile Sticky Add to Cart */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-background/95 backdrop-blur border-t border-white/10 z-40 flex items-center gap-4">
        <div className="flex-1">
          <p className="product-title font-medium text-sm leading-snug">{product.name}</p>
          <p className="text-gold font-bold text-sm">PKR {product.price.toLocaleString()}</p>
        </div>
        <button 
          onClick={handleAddToCart}
          disabled={!product.stock}
          className="btn-gold px-6 py-2.5 rounded-lg font-medium text-sm disabled:opacity-50"
        >
          Add to Cart
        </button>
      </div>

      <Footer />
    </div>
  );
};

// Helper for reviews tab
const Star = ({ size, className }: { size: number, className: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

export default ProductDetail;
