import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import TrustBadges from '@/components/home/TrustBadges';
import { Award, Users, Globe, Gem } from 'lucide-react';

const stats = [
  { value: '14+', label: 'Years of Excellence' },
  { value: '250+', label: 'Curated Timepieces' },
  { value: '3,500+', label: 'Happy Collectors' },
  { value: '40+', label: 'Global Brands' },
];

const pillars = [
  {
    icon: Award,
    title: 'The Mission',
    heading: 'Curating Excellence',
    body: 'To source and provide only the finest authentic timepieces, offering our clients an exceptional buying experience that matches the prestige of the watches we sell.',
  },
  {
    icon: Globe,
    title: "The Vision",
    heading: "The Collector's Destination",
    body: 'To be recognized globally as the most trusted destination for luxury watch retail, where every transaction builds a lifelong relationship based on trust and shared passion.',
  },
  {
    icon: Users,
    title: 'The Promise',
    heading: 'Service Beyond Compare',
    body: 'Every client receives the attention of a personal concierge — whether you are a first-time buyer or a seasoned collector expanding a prized collection.',
  },
  {
    icon: Gem,
    title: 'The Standard',
    heading: 'Uncompromising Quality',
    body: 'Each watch undergoes rigorous authentication before entering our vault. We work exclusively with accredited suppliers and authorised distributors.',
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />

      <main className="flex-grow pt-[104px]">
        {/* Hero */}
        <section className="relative h-[65vh] min-h-[420px] flex items-center justify-center text-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=1600"
              alt="Watchmaker at work"
              className="w-full h-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-black/60 to-black/30" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
          </div>
          <div className="relative z-10 max-w-3xl px-4">
            <p className="section-eyebrow mb-5">Our Story</p>
            <h1 className="text-5xl md:text-7xl font-display font-semibold text-white mb-6 leading-tight">
              Mastering Time
            </h1>
            <p className="text-xl text-[#D8D5CF] max-w-xl mx-auto leading-relaxed">
              A legacy of precision, curation, and horological excellence since 2010.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="py-24 luxury-section">
          <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
            <p className="section-eyebrow mb-5">Who we are</p>
            <h2 className="text-3xl md:text-5xl font-display text-[#D4AF37] mb-8 font-medium">Our Story</h2>
            <p className="text-[#C2BFB8] leading-relaxed mb-6 text-lg">
              ChronoLux began with a simple belief: a watch is more than an instrument that tells time. It is a statement of personal philosophy, an heirloom of craftsmanship, and a testament to human ingenuity.
            </p>
            <p className="text-[#C2BFB8] leading-relaxed text-lg">
              Based in the heart of the business district, we have cultivated relationships with the world's most prestigious horological houses. Our mission is to provide discerning collectors and enthusiasts with an unparalleled selection of luxury timepieces, backed by expert knowledge and impeccable service.
            </p>
          </div>
        </section>

        {/* Stats Strip */}
        <section className="border-y border-white/10 bg-[#0d0b08] py-14">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {stats.map(({ value, label }) => (
                <div key={label}>
                  <p className="text-4xl md:text-5xl font-display text-[#D4AF37] font-semibold mb-2">{value}</p>
                  <p className="text-[#C2BFB8] text-sm uppercase tracking-[0.14em]">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission / Vision / Promise / Standard */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <p className="section-eyebrow mb-4">What drives us</p>
              <h2 className="text-3xl md:text-5xl font-display font-medium text-[#F7F0E3]">Our Guiding Pillars</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {pillars.map(({ icon: Icon, title, heading, body }) => (
                <div key={title} className="luxury-surface rounded-2xl p-7 glow-card transition-all duration-300">
                  <div className="flex items-start gap-5">
                    <span className="trust-badge-icon mt-1" style={{ width: '52px', height: '52px', minWidth: '52px' }}>
                      <Icon size={22} />
                    </span>
                    <div>
                      <p className="section-eyebrow mb-2">{title}</p>
                      <h3 className="text-xl font-display text-[#F7F0E3] mb-3 font-medium">{heading}</h3>
                      <p className="text-[#C2BFB8] text-sm leading-relaxed">{body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Image Gallery */}
        <section className="py-24 bg-[#0d0b08] border-t border-white/10">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <p className="section-eyebrow mb-4">Inside ChronoLux</p>
              <h2 className="text-3xl md:text-4xl font-display font-medium text-[#F7F0E3]">Craftsmanship Gallery</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { src: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800', alt: 'Watch details', offset: false },
                { src: 'https://images.unsplash.com/photo-1518131672697-613becd4fab5?w=800', alt: 'Watch workshop', offset: true },
                { src: 'https://images.unsplash.com/photo-1461695008884-244cb4543d74?w=800', alt: 'Watch lifestyle', offset: false },
              ].map(({ src, alt, offset }) => (
                <div
                  key={alt}
                  className={`group rounded-2xl overflow-hidden border border-white/10 shadow-2xl ${offset ? 'md:mt-10' : ''}`}
                >
                  <img
                    src={src}
                    alt={alt}
                    className="w-full h-[380px] object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <TrustBadges />
      </main>

      <Footer />
    </div>
  );
};

export default About;
