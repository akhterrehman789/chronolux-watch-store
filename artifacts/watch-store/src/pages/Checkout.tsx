import React, { useState } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Breadcrumb from '@/components/common/Breadcrumb';
import { useCartContext } from '@/context/CartContext';
import { useLocation } from 'wouter';
import { CheckCircle } from 'lucide-react';

const Checkout = () => {
  const { items, cartTotal, clearCart } = useCartContext();
  const [, setLocation] = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect if empty
  React.useEffect(() => {
    if (items.length === 0) {
      setLocation('/cart');
    }
  }, [items, setLocation]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      clearCart();
      setLocation('/order-success');
    }, 1500);
  };

  const total = cartTotal + (cartTotal > 5000 ? 0 : 500);

  if (items.length === 0) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      
      <main className="flex-grow pt-[104px]">
        <div className="container mx-auto px-4 py-12">
          <Breadcrumb items={[
            { label: 'Cart', href: '/cart' },
            { label: 'Checkout' }
          ]} />
          
          <h1 className="text-3xl md:text-4xl font-display font-medium text-foreground mb-8">Checkout</h1>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 xl:col-span-8 space-y-10">
              
              {/* Contact */}
              <section>
                <h2 className="text-xl font-display mb-4 border-b border-border pb-2">Contact Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-muted-foreground mb-1">First Name *</label>
                    <input type="text" required className="w-full bg-card border border-border rounded px-4 py-2 focus:border-gold outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground mb-1">Last Name *</label>
                    <input type="text" required className="w-full bg-card border border-border rounded px-4 py-2 focus:border-gold outline-none" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm text-muted-foreground mb-1">Email Address *</label>
                    <input type="email" required className="w-full bg-card border border-border rounded px-4 py-2 focus:border-gold outline-none" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm text-muted-foreground mb-1">Phone Number *</label>
                    <input type="tel" required className="w-full bg-card border border-border rounded px-4 py-2 focus:border-gold outline-none" />
                  </div>
                </div>
              </section>

              {/* Shipping */}
              <section>
                <h2 className="text-xl font-display mb-4 border-b border-border pb-2">Shipping Address</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm text-muted-foreground mb-1">Street Address *</label>
                    <input type="text" required className="w-full bg-card border border-border rounded px-4 py-2 focus:border-gold outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground mb-1">City *</label>
                    <input type="text" required className="w-full bg-card border border-border rounded px-4 py-2 focus:border-gold outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground mb-1">Postal Code *</label>
                    <input type="text" required className="w-full bg-card border border-border rounded px-4 py-2 focus:border-gold outline-none" />
                  </div>
                </div>
              </section>

              {/* Payment */}
              <section>
                <h2 className="text-xl font-display mb-4 border-b border-border pb-2">Payment Method</h2>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-4 border border-gold bg-gold/5 rounded cursor-pointer">
                    <input type="radio" name="payment" value="cod" defaultChecked className="text-gold focus:ring-gold" />
                    <span className="font-medium">Cash on Delivery (COD)</span>
                  </label>
                  <label className="flex items-center gap-3 p-4 border border-border rounded cursor-pointer hover:border-gold/50 transition-colors">
                    <input type="radio" name="payment" value="card" className="text-gold focus:ring-gold" />
                    <span className="font-medium">Credit / Debit Card</span>
                  </label>
                  <label className="flex items-center gap-3 p-4 border border-border rounded cursor-pointer hover:border-gold/50 transition-colors">
                    <input type="radio" name="payment" value="bank" className="text-gold focus:ring-gold" />
                    <span className="font-medium">Bank Transfer</span>
                  </label>
                </div>
              </section>

            </div>

            <div className="lg:col-span-5 xl:col-span-4">
              <div className="bg-card border border-border rounded-lg p-6 sticky top-32">
                <h3 className="text-xl font-display mb-6 border-b border-border pb-4">Order Summary</h3>
                
                <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2 scrollbar-none">
                  {items.map((item: any) => (
                    <div key={item.product.id} className="flex gap-4">
                      <div className="w-16 h-16 shrink-0 bg-[#111] rounded overflow-hidden relative">
                        <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                        <span className="absolute top-0 right-0 bg-gold text-background text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-bl">{item.quantity}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{item.product.name}</p>
                        <p className="text-gold text-xs font-bold tracking-widest uppercase mb-1">{item.product.brand}</p>
                        <p className="text-sm">PKR {(item.product.price * item.quantity).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-4 mb-6 pt-4 border-t border-border">
                  <div className="flex justify-between text-muted-foreground text-sm">
                    <span>Subtotal</span>
                    <span className="text-foreground font-medium">PKR {cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground text-sm">
                    <span>Shipping</span>
                    <span className="text-foreground font-medium">{cartTotal > 5000 ? 'Free' : 'PKR 500'}</span>
                  </div>
                  <div className="border-t border-border pt-4 flex justify-between">
                    <span className="font-medium text-lg">Total</span>
                    <span className="text-2xl font-bold text-gold">PKR {total.toLocaleString()}</span>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-gold py-4 rounded font-medium flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-background border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>Place Order <CheckCircle size={18} /></>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Checkout;
