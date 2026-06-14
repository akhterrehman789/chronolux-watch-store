import React from 'react';
import { brands } from '@/data/brands';
import { Link } from 'wouter';

const BrandSection = () => {
  return (
    <section className="py-20 bg-background overflow-hidden border-y border-white/10">
      <div className="container mx-auto px-4 mb-10 text-center">
        <p className="section-eyebrow mb-3">Houses we curate</p>
        <h2 className="text-2xl md:text-4xl font-display font-medium text-foreground">Our Partner Brands</h2>
      </div>
      
      {/* Auto-scrolling carousel */}
      <div className="relative w-full flex overflow-x-hidden">
        <div className="animate-marquee whitespace-nowrap flex items-center py-4">
          {[...brands, ...brands].map((brand, index) => (
            <Link 
              key={`${brand.id}-${index}`} 
              href={`/shop?brand=${brand.slug}`}
              className="mx-12 text-muted-foreground hover:text-gold transition-colors font-display text-2xl tracking-wider grayscale hover:grayscale-0 opacity-90 hover:opacity-100"
            >
              {brand.name.toUpperCase()}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandSection;
