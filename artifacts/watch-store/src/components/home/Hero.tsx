import React from 'react';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center bg-[#050505] overflow-hidden">
      {/* Background with texture */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-900 via-[#0a0a0a] to-black opacity-80"></div>
        {/* Decorative elements */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-gold/10 rounded-full blur-[80px]"></div>
      </div>

      <div className="container mx-auto px-4 z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-2xl animate-in slide-in-from-bottom-8 duration-1000">
          <p className="text-gold font-bold tracking-[0.3em] uppercase text-sm mb-6">Discover Excellence</p>
          <h1 className="text-5xl md:text-7xl font-display font-medium leading-tight text-foreground mb-6">
            The Art of <br/>
            <span className="relative">
              Timekeeping
              <span className="absolute bottom-0 left-0 w-full h-1 bg-gold"></span>
            </span>
          </h1>
          <p className="text-lg text-muted-foreground mb-10 leading-relaxed max-w-lg">
            Curated premium luxury watches from the world's most prestigious horological houses. Exceptional craftsmanship for the discerning collector.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/shop" className="btn-gold px-8 py-4 rounded font-medium inline-flex items-center gap-2">
              Shop Now <ArrowRight size={18} />
            </Link>
            <Link href="/shop/luxury-collection" className="btn-outline-gold px-8 py-4 rounded font-medium">
              View Collections
            </Link>
          </div>
        </div>

        <div className="relative hidden lg:block h-full min-h-[500px] animate-in fade-in duration-1000 delay-300">
          {/* Main Hero Image */}
          <div className="absolute top-1/2 right-10 -translate-y-1/2 w-80 h-[500px] rounded-t-full bg-[#111] border border-border overflow-hidden shadow-2xl z-20">
            <img 
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800" 
              alt="Luxury Watch" 
              className="w-full h-full object-cover object-center opacity-90 mix-blend-luminosity"
            />
          </div>
          
          {/* Secondary smaller image */}
          <div className="absolute bottom-20 left-10 w-48 h-64 rounded-xl border border-border overflow-hidden shadow-xl z-30 transform -rotate-6">
            <img 
              src="https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=600" 
              alt="Classic Watch" 
              className="w-full h-full object-cover opacity-80 mix-blend-luminosity"
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 animate-bounce">
        <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-gold to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
