import React from 'react';
import { reviews } from '@/data/reviews';
import RatingStars from '../product/RatingStars';
import { Quote } from 'lucide-react';

const ReviewSection = () => {
  const displayReviews = reviews.slice(0, 3);

  return (
    <section className="py-24 bg-card border-y border-border relative overflow-hidden">
      {/* Decorative large quote icon */}
      <div className="absolute top-10 left-10 text-border opacity-50 z-0">
        <Quote size={120} />
      </div>

      <div className="container mx-auto px-4 z-10 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-medium text-foreground mb-4">Client Testimonials</h2>
          <p className="text-muted-foreground">What our discerning collectors have to say.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayReviews.map((review) => (
            <div key={review.id} className="bg-background p-8 rounded-xl border border-border relative mt-6">
              {/* Avatar overlapping top border */}
              <div className="absolute -top-6 left-8 w-12 h-12 rounded-full bg-gold flex items-center justify-center text-background font-bold text-lg shadow-lg">
                {review.avatar}
              </div>
              
              <div className="mt-4 mb-4">
                <RatingStars rating={review.rating} />
              </div>
              
              <h4 className="text-lg font-medium text-foreground mb-3">{review.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">"{review.body}"</p>
              
              <div className="flex justify-between items-center border-t border-border pt-4">
                <div>
                  <p className="text-sm font-medium text-foreground">{review.name}</p>
                  <p className="text-xs text-muted-foreground">{review.location}</p>
                </div>
                {review.verified && (
                  <span className="text-[10px] text-green-500 font-medium uppercase tracking-wider">Verified Buyer</span>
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
