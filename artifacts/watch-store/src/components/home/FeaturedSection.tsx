import React from 'react';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import ProductCard from '@/components/product/ProductCard';
import { products } from '@/data/products';

const FeaturedSection = () => {
  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 4);

  // If we don't have enough featured, just use the first 4
  const displayProducts = featuredProducts.length >= 4 ? featuredProducts : products.slice(0, 4);

  return (
    <section className="py-24 bg-[#0d0b08] border-y border-white/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="section-eyebrow mb-4">Curated Selection</p>
          <h2 className="text-3xl md:text-5xl font-display font-medium text-foreground mb-6">Featured Timepieces</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Signature pieces chosen for balance, finishing, movement quality, and everyday presence.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {displayProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center">
          <Link href="/shop" className="btn-outline-gold px-8 py-3 rounded inline-flex items-center gap-2">
            View All Watches <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
