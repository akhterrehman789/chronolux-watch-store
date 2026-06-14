import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Breadcrumb from '@/components/common/Breadcrumb';
import { products } from '@/data/products';
import { useCartContext } from '@/context/CartContext';
import { Link, useLocation } from 'wouter';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useToastContext } from '@/context/ToastContext';

const Cart = () => {
  const { items, updateQuantity, removeFromCart, cartTotal } = useCartContext();
  const { showToast } = useToastContext();
  const [, setLocation] = useLocation();

  const handleCheckout = () => {
    if (items.length === 0) {
      showToast("Your cart is empty", "error");
      return;
    }
    setLocation('/checkout');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      
      <main className="flex-grow pt-[104px]">
        <div className="container mx-auto px-4 py-12">
          <Breadcrumb items={[{ label: 'Shopping Cart' }]} />
          
          <p className="section-eyebrow mb-3">Your selection</p>
          <h1 className="text-4xl md:text-5xl font-display font-medium text-foreground mb-8">Shopping Cart</h1>

          {items.length === 0 ? (
            <div className="text-center py-20 luxury-surface rounded-2xl">
              <ShoppingBag size={48} className="mx-auto text-muted-foreground mb-6" />
              <h2 className="text-2xl font-display mb-4">Your cart is currently empty</h2>
              <p className="text-muted-foreground mb-8">Discover our collection of premium timepieces.</p>
              <Link href="/shop" className="btn-gold px-8 py-3 rounded-lg inline-flex items-center gap-2">
                Continue Shopping <ArrowRight size={18} />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-6">
                <div className="hidden md:grid grid-cols-6 gap-4 pb-4 border-b border-white/10 text-sm font-medium text-muted-foreground">
                  <div className="col-span-3">Product</div>
                  <div className="col-span-1 text-center">Price</div>
                  <div className="col-span-1 text-center">Quantity</div>
                  <div className="col-span-1 text-right">Total</div>
                </div>

                {items.map((item: any) => (
                  <div key={item.product.id} className="grid grid-cols-1 md:grid-cols-6 gap-4 items-center p-4 md:p-6 luxury-surface rounded-2xl">
                    <div className="col-span-3 flex gap-4">
                      <Link href={`/product/${item.product.slug}`} className="w-24 h-24 shrink-0 bg-[#111] rounded-xl overflow-hidden">
                        <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                      </Link>
                      <div className="flex flex-col justify-center">
                        <p className="text-gold text-xs font-bold tracking-widest uppercase mb-1">{item.product.brand}</p>
                        <Link href={`/product/${item.product.slug}`} className="product-title font-medium text-foreground hover:text-gold transition-colors">
                          {item.product.name}
                        </Link>
                        <button 
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-xs text-muted-foreground hover:text-destructive text-left mt-2 transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    
                    <div className="cart-cell col-span-1 text-center font-medium" data-label="Price">
                      PKR {item.product.price.toLocaleString()}
                    </div>
                    
                    <div className="cart-cell col-span-1 flex justify-center" data-label="Quantity">
                      <div className="flex items-center border border-white/12 rounded-lg bg-background">
                        <button 
                          onClick={() => updateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                          className="w-8 h-8 flex items-center justify-center hover:text-gold"
                        >-</button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center hover:text-gold"
                        >+</button>
                      </div>
                    </div>
                    
                    <div className="cart-cell col-span-1 text-right font-medium text-gold" data-label="Total">
                      PKR {(item.product.price * item.quantity).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-1">
                <div className="luxury-surface rounded-2xl p-6 sticky top-32">
                  <h3 className="text-xl font-display mb-6 border-b border-white/10 pb-4">Order Summary</h3>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Subtotal</span>
                      <span className="text-foreground font-medium">PKR {cartTotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Shipping</span>
                      <span className="text-foreground font-medium">{cartTotal > 5000 ? 'Free' : 'PKR 500'}</span>
                    </div>
                    <div className="border-t border-white/10 pt-4 flex justify-between">
                      <span className="font-medium">Total</span>
                      <span className="text-xl font-bold text-gold">PKR {(cartTotal + (cartTotal > 5000 ? 0 : 500)).toLocaleString()}</span>
                    </div>
                  </div>

                  <button 
                    onClick={handleCheckout}
                    className="w-full btn-gold py-4 rounded-lg font-medium flex items-center justify-center gap-2"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Cart;
