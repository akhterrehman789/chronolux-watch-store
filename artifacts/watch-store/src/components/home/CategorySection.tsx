import React from 'react';
import { Link } from 'wouter';
import { categories } from '@/data/categories';
import { ArrowRight } from 'lucide-react';

const CategorySection = () => {
  return (
    <section className="py-24 bg-background luxury-section">
      <div className="container mx-auto px-4">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <p className="section-eyebrow mb-3">Shop by occasion</p>
            <h2 className="text-3xl md:text-4xl font-display font-medium text-foreground mb-4">Shop by Category</h2>
            <p className="text-muted-foreground max-w-xl">Explore our curated collections designed to match your unique style and requirements.</p>
          </div>
          <Link href="/shop" className="group flex items-center gap-2 text-gold font-medium hover:text-gold-light transition-colors">
            View All Categories <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.slice(0, 3).map((category, index) => (
            <Link key={category.id} href={`/shop/${category.slug}`} className={`group relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl ${index === 0 ? 'md:col-span-2 lg:col-span-1' : ''}`}>
              <div className="aspect-[4/3] w-full bg-card">
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/86 via-black/28 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <p className="section-eyebrow mb-2">{category.productCount} Products</p>
                <h3 className="text-2xl font-display text-white mb-3">{category.name}</h3>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-300">View collection</span>
                  <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white group-hover:bg-gold group-hover:text-black transition-colors">
                    <ArrowRight size={16} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
