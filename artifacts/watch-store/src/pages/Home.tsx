import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Hero from '@/components/home/Hero';
import TrustBadges from '@/components/home/TrustBadges';
import CategorySection from '@/components/home/CategorySection';
import FeaturedSection from '@/components/home/FeaturedSection';
import BrandSection from '@/components/home/BrandSection';
import ReviewSection from '@/components/home/ReviewSection';
import ProductCard from '@/components/product/ProductCard';
import { products } from '@/data/products';
import { ArrowRight, Mail } from 'lucide-react';
import { Link } from 'wouter';
import { useToastContext } from '@/context/ToastContext';

const Home = () => {
  const { showToast } = useToastContext();
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const arrivals = newArrivals.length ? newArrivals : products.slice(0, 4);
  const sellers = bestSellers.length ? bestSellers : products.slice(0, 4);

  const handleNewsletter = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get('email') || '');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }
    event.currentTarget.reset();
    showToast('Welcome to the Collector\'s Club', 'success');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />

      <main className="flex-grow pt-[104px]">
        <Hero />
        <TrustBadges />
        <CategorySection />
        <FeaturedSection />

        {/* New Arrivals */}
        <section className="py-24 bg-background luxury-section">
          <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-12">
              <div>
                <p className="section-eyebrow mb-3">Fresh arrivals</p>
                <h2 className="text-3xl md:text-5xl font-display font-medium text-[#F7F0E3]">New In The Vault</h2>
              </div>
              <Link
                href="/shop/new-arrivals"
                className="btn-outline-gold px-6 py-3 rounded-lg inline-flex items-center gap-2 w-fit"
              >
                View New Arrivals <ArrowRight size={17} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {arrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Luxury Collection Banner */}
        <section className="relative py-32 bg-black overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=1800&auto=format&fit=crop"
              alt="Luxury Collection"
              className="w-full h-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/78 to-black/16" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-xl">
              <span className="section-eyebrow mb-5 block">The Heritage Collection</span>
              <h2 className="text-4xl md:text-6xl font-display text-[#F7F0E3] mb-6 leading-tight font-semibold">
                Timeless Elegance <br />
                <span className="text-[#D4AF37] italic font-medium">Redefined</span>
              </h2>
              <p className="text-[#D8D5CF] mb-10 text-lg leading-relaxed max-w-md">
                Explore our most exclusive selection of rare and limited edition timepieces from master watchmakers.
              </p>
              <Link
                href="/shop/luxury-collection"
                className="btn-gold px-8 py-4 rounded-xl font-semibold inline-flex items-center gap-2 text-lg"
              >
                Explore Collection <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </section>

        {/* Best Sellers */}
        <section className="py-24 bg-[#0d0b08] border-y border-white/10">
          <div className="container mx-auto px-4">
            <div className="text-center mb-14">
              <p className="section-eyebrow mb-4">Most requested</p>
              <h2 className="text-3xl md:text-5xl font-display font-medium text-[#F7F0E3]">Best Sellers</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {sellers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        <BrandSection />
        <ReviewSection />

        {/* Lifestyle Gallery */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-[0.72fr_1.28fr] gap-10 items-end mb-0">
              <div>
                <p className="section-eyebrow mb-4">Lifestyle gallery</p>
                <h2 className="text-3xl md:text-5xl font-display font-medium mb-5 text-[#F7F0E3]">
                  Made For Evenings, Boardrooms, And Everything Between.
                </h2>
                <p className="text-[#C2BFB8] leading-relaxed">
                  A watch should look effortless in motion. Our visual curation focuses on pieces that carry presence without noise.
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8 lg:mt-0">
                {[
                  'https://images.unsplash.com/photo-1517463700628-5103184eac47?w=700&auto=format&fit=crop',
                  'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700&auto=format&fit=crop',
                  'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=700&auto=format&fit=crop',
                  'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=700&auto=format&fit=crop',
                ].map((image, index) => (
                  <div
                    key={image}
                    className={`rounded-2xl overflow-hidden border border-white/10 shadow-xl ${index % 2 ? 'md:translate-y-8' : ''}`}
                  >
                    <img
                      src={image}
                      alt="Luxury watch lifestyle"
                      className="w-full aspect-[3/4] object-cover hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-24 bg-[#0d0b08] border-t border-white/10">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center luxury-surface rounded-2xl p-8 md:p-14">
              {/* Icon */}
              <div className="trust-badge-icon mx-auto mb-7" style={{ width: '64px', height: '64px', minWidth: '64px' }}>
                <Mail size={26} />
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-medium text-[#F7F0E3] mb-4">
                Join The Collector's Club
              </h2>
              <p className="text-[#C2BFB8] mb-10 text-base leading-relaxed max-w-lg mx-auto">
                Subscribe to receive exclusive access to new arrivals, limited editions, and horological insights.
              </p>
              <form
                className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto"
                onSubmit={handleNewsletter}
              >
                <input
                  name="email"
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-grow premium-input px-6 py-4 rounded-xl"
                  required
                />
                <button
                  type="submit"
                  className="btn-gold px-8 py-4 rounded-xl font-semibold whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
