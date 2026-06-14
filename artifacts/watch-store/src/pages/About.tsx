import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import TrustBadges from '@/components/home/TrustBadges';

const About = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      
      <main className="flex-grow pt-[104px]">
        {/* Hero */}
        <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center text-center">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=1600" 
              alt="Watchmaker" 
              className="w-full h-full object-cover opacity-30 mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
          </div>
          <div className="relative z-10 max-w-3xl px-4">
            <h1 className="text-4xl md:text-6xl font-display font-medium text-white mb-6">Mastering Time</h1>
            <p className="text-xl text-gray-300">A legacy of precision, curation, and horological excellence since 2010.</p>
          </div>
        </section>

        {/* Story */}
        <section className="py-24">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <h2 className="text-3xl font-display text-gold mb-8">Our Story</h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
              ChronoLux began with a simple belief: a watch is more than an instrument that tells time. It is a statement of personal philosophy, an heirloom of craftsmanship, and a testament to human ingenuity.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Based in the heart of the business district, we have cultivated relationships with the world's most prestigious horological houses. Our mission is to provide discerning collectors and enthusiasts with an unparalleled selection of luxury timepieces, backed by expert knowledge and impeccable service.
            </p>
          </div>
        </section>

        {/* Mission/Vision */}
        <section className="py-24 bg-card border-y border-border">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-5xl mx-auto">
              <div>
                <div className="text-gold text-sm font-bold tracking-widest uppercase mb-4">The Mission</div>
                <h3 className="text-2xl font-display text-foreground mb-4">Curating Excellence</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To source and provide only the finest authentic timepieces, offering our clients an exceptional buying experience that matches the prestige of the watches we sell. We strive to educate, inspire, and serve the global watch community.
                </p>
              </div>
              <div>
                <div className="text-gold text-sm font-bold tracking-widest uppercase mb-4">The Vision</div>
                <h3 className="text-2xl font-display text-foreground mb-4">The Collector's Destination</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be recognized globally as the most trusted and respected destination for luxury watch retail, where every transaction builds a lifelong relationship based on trust, authenticity, and shared passion.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Image Grid */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <img src="https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800" alt="Watch details" className="w-full h-[400px] object-cover rounded-lg grayscale hover:grayscale-0 transition-all duration-500" />
              <img src="https://images.unsplash.com/photo-1518131672697-613becd4fab5?w=800" alt="Watch workshop" className="w-full h-[400px] object-cover rounded-lg grayscale hover:grayscale-0 transition-all duration-500 mt-0 md:mt-12" />
              <img src="https://images.unsplash.com/photo-1461695008884-244cb4543d74?w=800" alt="Watch lifestyle" className="w-full h-[400px] object-cover rounded-lg grayscale hover:grayscale-0 transition-all duration-500" />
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
