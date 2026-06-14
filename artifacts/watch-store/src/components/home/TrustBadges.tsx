import React from 'react';
import { ShieldCheck, Truck, RefreshCw, Clock } from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: '100% Authentic',
    description: 'Every timepiece is certified genuine and fully documented.',
  },
  {
    icon: Clock,
    title: '2-Year Warranty',
    description: 'International manufacturer warranty on all watches.',
  },
  {
    icon: RefreshCw,
    title: 'Easy Returns',
    description: '14-day hassle-free returns — no questions asked.',
  },
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'Insured free delivery on all orders over PKR 5,000.',
  },
];

const TrustBadges = () => {
  return (
    <section className="py-10 bg-[#0b0a08] border-y border-white/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group luxury-surface rounded-xl p-5 flex items-center gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)] glow-card"
            >
              <span className="trust-badge-icon">
                <feature.icon size={22} />
              </span>
              <div className="min-w-0">
                <p className="trust-badge-title">{feature.title}</p>
                <p className="trust-badge-desc">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
