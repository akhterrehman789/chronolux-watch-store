import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { Link } from 'wouter';
import { CheckCircle2, Package, ArrowRight } from 'lucide-react';

const OrderSuccess = () => {
  const orderNumber = "CL-" + Math.floor(10000000 + Math.random() * 90000000);

  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      
      <main className="flex-grow pt-[104px] flex items-center justify-center">
        <div className="container mx-auto px-4 py-16 max-w-2xl text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gold/10 text-gold mb-8 animate-in zoom-in duration-500">
            <CheckCircle2 size={48} />
          </div>
          
          <h1 className="text-4xl font-display font-medium text-foreground mb-4">Thank You for Your Order!</h1>
          <p className="text-muted-foreground text-lg mb-8">
            Your order has been received and is currently being processed. We've sent a confirmation email with your order details.
          </p>

          <div className="bg-card border border-border rounded-lg p-8 mb-10 text-left">
            <h2 className="text-xl font-display mb-4 border-b border-border pb-4">Order Details</h2>
            
            <div className="grid grid-cols-2 gap-y-4 text-sm">
              <div className="text-muted-foreground">Order Number:</div>
              <div className="font-medium text-foreground">{orderNumber}</div>
              
              <div className="text-muted-foreground">Date:</div>
              <div className="font-medium text-foreground">{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
              
              <div className="text-muted-foreground">Estimated Delivery:</div>
              <div className="font-medium text-foreground">3-5 Business Days</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/track-order" className="btn-gold px-8 py-3 rounded font-medium inline-flex items-center justify-center gap-2">
              <Package size={18} /> Track Order
            </Link>
            <Link href="/shop" className="btn-outline-gold px-8 py-3 rounded font-medium inline-flex items-center justify-center gap-2">
              Continue Shopping <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default OrderSuccess;
