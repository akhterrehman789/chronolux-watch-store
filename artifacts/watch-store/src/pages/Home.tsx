import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Hero from '@/components/home/Hero';
import TrustBadges from '@/components/home/TrustBadges';
import CategorySection from '@/components/home/CategorySection';
import FeaturedSection from '@/components/home/FeaturedSection';
import BrandSection from '@/components/home/BrandSection';
import ReviewSection from '@/components/home/ReviewSection';
import { ArrowRight, Mail } from 'lucide-react';
import { Link } from 'wouter';

const Home = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      
      <main className="flex-grow pt-[104px]">
        <Hero />
        <TrustBadges />
        <CategorySection />
        <FeaturedSection />
        
        {/* Luxury Collection Banner */}
        <section className="relative py-32 bg-black overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1549482199-bc1ca6f58502?w=1600" 
              alt="Luxury Collection" 
              className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-xl">
              <span className="text-gold font-bold tracking-[0.3em] uppercase text-sm mb-4 block">The Heritage Collection</span>
              <h2 className="text-4xl md:text-6xl font-display text-white mb-6 leading-tight">Timeless Elegance <br/>Redefined</h2>
              <p className="text-gray-300 mb-10 text-lg">Explore our most exclusive selection of rare and limited edition timepieces from master watchmakers.</p>
              <Link href="/shop/luxury-collection" className="btn-gold px-8 py-4 rounded font-medium inline-flex items-center gap-2 text-lg">
                Explore Collection <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </section>

        <BrandSection />
        <ReviewSection />
        
        {/* Newsletter Section */}
        <section className="py-24 bg-background border-t border-border">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <div className="w-16 h-16 rounded-full bg-card border border-border flex items-center justify-center mx-auto mb-6 text-gold">
                <Mail size={24} />
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-medium text-foreground mb-4">Join The Collector's Club</h2>
              <p className="text-muted-foreground mb-10">Subscribe to receive exclusive access to new arrivals, limited editions, and horological insights.</p>
              
              <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="flex-grow bg-card border border-border px-6 py-4 rounded focus:outline-none focus:border-gold transition-colors text-foreground"
                  required
                />
                <button type="submit" className="btn-gold px-8 py-4 rounded font-medium whitespace-nowrap">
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
