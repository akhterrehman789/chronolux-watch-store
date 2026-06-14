import React, { useState } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Breadcrumb from '@/components/common/Breadcrumb';
import { Search, CheckCircle2, Circle } from 'lucide-react';

const TrackOrder = () => {
  const [searched, setSearched] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      
      <main className="flex-grow pt-[104px]">
        <div className="bg-[#050505] py-16 border-b border-border">
          <div className="container mx-auto px-4 text-center max-w-2xl">
            <h1 className="text-3xl md:text-4xl font-display font-medium text-foreground mb-4">Track Your Order</h1>
            <p className="text-muted-foreground mb-8">Enter your order number and email address to see the current status of your shipment.</p>
            
            <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-4">
              <input type="text" placeholder="Order ID (e.g. CL-20250001)" required className="flex-1 bg-card border border-border rounded px-4 py-3 focus:border-gold outline-none text-foreground" />
              <input type="email" placeholder="Billing Email" required className="flex-1 bg-card border border-border rounded px-4 py-3 focus:border-gold outline-none text-foreground" />
              <button type="submit" className="btn-gold px-8 py-3 rounded font-medium flex items-center justify-center gap-2 shrink-0">
                <Search size={18} /> Track
              </button>
            </form>
          </div>
        </div>

        {searched && (
          <div className="container mx-auto px-4 py-16 max-w-3xl animate-in slide-in-from-bottom-8">
            <div className="bg-card border border-border rounded-lg p-8">
              <div className="flex justify-between items-start mb-8 pb-8 border-b border-border">
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Order Number</p>
                  <h3 className="text-xl font-bold text-foreground">CL-20250001</h3>
                </div>
                <div className="text-right">
                  <p className="text-muted-foreground text-sm mb-1">Estimated Delivery</p>
                  <h3 className="text-xl font-bold text-gold">Oct 28, 2025</h3>
                </div>
              </div>

              {/* Timeline */}
              <div className="relative pl-6 md:pl-0">
                {/* Desktop Track Line */}
                <div className="hidden md:block absolute top-5 left-8 right-8 h-1 bg-border z-0">
                  <div className="h-full bg-gold w-[60%]"></div>
                </div>
                {/* Mobile Track Line */}
                <div className="md:hidden absolute top-0 bottom-0 left-3.5 w-1 bg-border z-0">
                  <div className="w-full bg-gold h-[60%]"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 relative z-10">
                  
                  {/* Step 1 */}
                  <div className="flex md:flex-col items-center gap-4 md:text-center">
                    <div className="w-8 h-8 rounded-full bg-gold text-background flex items-center justify-center shrink-0 shadow-[0_0_0_4px_rgba(201,168,76,0.2)]">
                      <CheckCircle2 size={18} />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground text-sm">Order Placed</h4>
                      <p className="text-xs text-muted-foreground mt-1">Oct 24, 09:30 AM</p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex md:flex-col items-center gap-4 md:text-center">
                    <div className="w-8 h-8 rounded-full bg-gold text-background flex items-center justify-center shrink-0 shadow-[0_0_0_4px_rgba(201,168,76,0.2)]">
                      <CheckCircle2 size={18} />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground text-sm">Processing</h4>
                      <p className="text-xs text-muted-foreground mt-1">Oct 25, 11:15 AM</p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="flex md:flex-col items-center gap-4 md:text-center">
                    <div className="w-8 h-8 rounded-full bg-background border-2 border-gold text-gold flex items-center justify-center shrink-0">
                      <div className="w-2.5 h-2.5 rounded-full bg-gold animate-pulse"></div>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground text-sm">Shipped</h4>
                      <p className="text-xs text-gold font-medium mt-1">In Transit</p>
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div className="flex md:flex-col items-center gap-4 md:text-center opacity-50">
                    <div className="w-8 h-8 rounded-full bg-card border-2 border-border text-border flex items-center justify-center shrink-0">
                      <Circle size={10} fill="currentColor" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground text-sm">Delivered</h4>
                      <p className="text-xs text-muted-foreground mt-1">Pending</p>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default TrackOrder;
