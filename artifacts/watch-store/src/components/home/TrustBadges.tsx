import React from 'react';
import { ShieldCheck, Truck, RefreshCw, Clock } from 'lucide-react';

const TrustBadges = () => {
  const features = [
    {
      icon: Truck,
      title: "Free Shipping",
      description: "On all orders over PKR 5,000"
    },
    {
      icon: ShieldCheck,
      title: "100% Authentic",
      description: "Guaranteed genuine products"
    },
    {
      icon: Clock,
      title: "2 Year Warranty",
      description: "International manufacturer warranty"
    },
    {
      icon: RefreshCw,
      title: "Easy Returns",
      description: "14-day hassle-free return policy"
    }
  ];

  return (
    <section className="py-12 bg-background border-b border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center justify-center gap-4 group">
              <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-background transition-colors">
                <feature.icon size={24} />
              </div>
              <div>
                <h4 className="text-foreground font-medium text-sm">{feature.title}</h4>
                <p className="text-muted-foreground text-xs">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
