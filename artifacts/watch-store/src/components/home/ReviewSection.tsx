import React from 'react';
import { reviews } from '@/data/reviews';
import RatingStars from '../product/RatingStars';
import { Quote } from 'lucide-react';

const ReviewSection = () => {
  const displayReviews = reviews.slice(0, 3);

  return (
    <section className="py-24 bg-[#0d0b08] border-y border-white/10 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-10 left-10 text-[#D4AF37]/10 z-0 pointer-events-none">
        <Quote size={140} />
      </div>
      <div className="absolute bottom-10 right-10 text-[#D4AF37]/6 z-0 pointer-events-none rotate-180">
        <Quote size={100} />
      </div>

      <div className="container mx-auto px-4 z-10 relative">
        <div className="text-center mb-16">
          <p className="section-eyebrow mb-4">Collector notes</p>
          <h2 className="text-3xl md:text-5xl font-display font-medium text-[#F7F0E3] mb-4">
            Client Testimonials
          </h2>
          <p className="text-[#C2BFB8] max-w-lg mx-auto">
            What our discerning collectors have to say.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayReviews.map((review) => (
            <div
              key={review.id}
              className="luxury-surface p-8 rounded-2xl relative mt-6 transition-all duration-300 hover:-translate-y-2 glow-card"
            >
              {/* Avatar */}
              <div className="absolute -top-6 left-8 w-12 h-12 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8860B] flex items-center justify-center text-[#0b0906] font-bold text-lg shadow-[0_8px_24px_rgba(212,175,55,0.35)]">
                {review.avatar}
              </div>

              <div className="mt-5 mb-4">
                <RatingStars rating={review.rating} />
              </div>

              <h4 className="text-lg font-semibold text-[#F7F0E3] mb-3">{review.title}</h4>
              <p className="text-[#C2BFB8] text-sm leading-relaxed mb-6 italic">"{review.body}"</p>

              <div className="flex justify-between items-center border-t border-white/10 pt-4">
                <div>
                  <p className="text-sm font-semibold text-[#F7F0E3]">{review.name}</p>
                  <p className="text-xs text-[#C2BFB8]">{review.location}</p>
                </div>
                {review.verified && (
                  <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider bg-emerald-400/10 px-2 py-1 rounded-full border border-emerald-400/20">
                    Verified Buyer
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
