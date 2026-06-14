import React from 'react';
import { Link } from 'wouter';
import { ArrowRight, Star } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[calc(100vh-104px)] flex items-center bg-[#050505] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=2200&auto=format&fit=crop"
          alt="Luxury chronograph watch"
          className="w-full h-full object-cover object-center opacity-65 scale-105 animate-[heroFloat_9s_ease-in-out_infinite]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/82 via-55% to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-black/52" />
        {/* Subtle radial glow at center-left */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37] opacity-[0.04] rounded-full blur-[120px] pointer-events-none" />
      </div>

      <div className="container mx-auto px-4 z-10 grid grid-cols-1 lg:grid-cols-[1fr_0.7fr] gap-10 lg:gap-16 items-center py-16 md:py-24">
        {/* Text Content */}
        <div className="max-w-3xl reveal-up">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6">
            <span className="section-eyebrow">Private luxury watch curation</span>
            <span className="hidden sm:flex items-center gap-1 text-[10px] font-bold text-gold/80 bg-gold/10 border border-gold/25 px-2.5 py-1 rounded-full uppercase tracking-[0.14em]">
              <Star size={10} fill="currentColor" />
              Est. 2010
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl xl:text-[5.5rem] font-display font-semibold leading-[0.92] text-[#F7F0E3] mb-7 drop-shadow-[0_8px_28px_rgba(0,0,0,0.7)]">
            Luxury Watches
            <span className="block text-[#D4AF37] italic font-medium mt-1">For Serious Collectors.</span>
          </h1>

          {/* Description */}
          <p className="text-base md:text-xl text-[#F7F0E3]/85 mb-10 leading-relaxed max-w-xl drop-shadow">
            Explore certified premium timepieces selected for craftsmanship, heritage, finishing, and everyday presence.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/shop"
              className="btn-gold px-8 py-4 rounded-xl font-semibold inline-flex items-center gap-2 min-w-[180px] justify-center text-base"
            >
              Shop Collection <ArrowRight size={18} />
            </Link>
            <Link
              href="/shop/luxury-collection"
              className="btn-outline-gold px-8 py-4 rounded-xl font-semibold min-w-[200px] text-center text-base"
            >
              Explore Luxury Watches
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-5 max-w-xl mt-12 pt-8 border-t border-white/12">
            {[
              ['250+', 'Curated pieces'],
              ['100%', 'Authentic stock'],
              ['2 yr', 'Warranty cover'],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="text-2xl md:text-3xl font-display text-white font-semibold">{value}</p>
                <p className="text-xs text-[#B9B9B9] uppercase tracking-[0.16em] mt-1 leading-snug">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Cards (desktop only) */}
        <div className="relative hidden lg:block h-[580px] reveal-up reveal-delay-2">
          {/* Main card */}
          <div className="absolute top-6 right-0 w-[370px] h-[480px] rounded-[28px] bg-[#111] border border-[#D4AF37]/30 overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,.78)] z-20">
            <img
              src="https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=1000&auto=format&fit=crop"
              alt="Premium watch detail"
              className="w-full h-full object-cover object-center"
            />
            {/* Subtle overlay label */}
            <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/80 to-transparent">
              <p className="section-eyebrow mb-1">Collector's Edition</p>
              <p className="text-white font-display text-lg font-medium leading-tight">Swiss master craft, every detail.</p>
            </div>
          </div>

          {/* Secondary floating card */}
          <div className="absolute bottom-10 left-0 w-64 luxury-surface rounded-2xl p-4 z-30 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
            <img
              src="https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700&auto=format&fit=crop"
              alt="Classic steel watch"
              className="w-full aspect-[4/3] rounded-xl object-cover mb-4"
            />
            <p className="section-eyebrow mb-1">Collector pick</p>
            <p className="font-display text-lg mt-1 text-[#F7F0E3] leading-snug">Swiss silhouettes, modern precision.</p>
          </div>

          {/* Gold accent orb */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gold/10 rounded-full blur-3xl pointer-events-none z-10" />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-[10px] text-[#B9B9B9] uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
