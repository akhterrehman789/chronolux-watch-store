import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Breadcrumb from '@/components/common/Breadcrumb';
import { Package, User, Heart, MapPin, LogOut, Search, ExternalLink } from 'lucide-react';
import { Link, useRoute } from 'wouter';

export const AccountOrders = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      <main className="flex-grow pt-[104px]">
        <div className="container mx-auto px-4 py-12">
          <Breadcrumb items={[{ label: 'My Account', href: '/account' }, { label: 'My Orders' }]} />
          
          <h1 className="text-3xl md:text-4xl font-display font-medium text-foreground mb-8">My Orders</h1>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1 hidden lg:block">
              <AccountSidebar active="orders" />
            </div>

            {/* Content */}
            <div className="lg:col-span-3">
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex justify-between items-center mb-6">
                  <div className="relative w-64">
                    <input type="text" placeholder="Search orders..." className="w-full bg-background border border-border rounded px-4 py-2 pl-10 focus:border-gold outline-none text-sm text-foreground" />
                    <Search size={16} className="absolute left-3 top-2.5 text-muted-foreground" />
                  </div>
                </div>

                <div className="space-y-4">
                  {[1, 2, 3].map(order => (
                    <div key={order} className="border border-border rounded-lg p-6 flex flex-col md:flex-row gap-6 md:items-center justify-between">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-bold text-foreground">Order #CL-2025000{order}</h3>
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${order === 1 ? 'bg-green-900/30 text-green-500' : 'bg-muted text-muted-foreground'}`}>
                            {order === 1 ? 'Delivered' : 'Completed'}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">Placed on Oct 24, 2025</p>
                        <p className="text-sm font-medium text-foreground">Total: PKR {(125000 * order).toLocaleString()}</p>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <Link href={`/account/orders/${order}`} className="btn-outline-gold px-4 py-2 rounded text-sm font-medium">View Details</Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export const AccountOrderDetail = () => {
  const [, params] = useRoute('/account/orders/:id');
  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      <main className="flex-grow pt-[104px]">
        <div className="container mx-auto px-4 py-12">
          <Breadcrumb items={[{ label: 'My Account', href: '/account' }, { label: 'Orders', href: '/account/orders' }, { label: `Order #CL-2025000${params?.id}` }]} />
          
          <div className="flex justify-between items-end mb-8 border-b border-border pb-6">
            <div>
              <h1 className="text-3xl font-display font-medium text-foreground mb-2">Order #CL-2025000{params?.id}</h1>
              <p className="text-muted-foreground text-sm">Placed on October 24, 2025</p>
            </div>
            <span className="px-3 py-1 rounded bg-green-900/30 text-green-500 text-sm font-medium">Delivered</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-display text-lg mb-4 border-b border-border pb-2">Items</h3>
                <div className="space-y-4">
                  <div className="flex gap-4 py-4 border-b border-border last:border-0 last:pb-0">
                    <div className="w-20 h-20 bg-[#111] rounded overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600" alt="Watch" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="text-gold text-xs font-bold uppercase mb-1">Seiko</p>
                      <h4 className="font-medium text-foreground text-sm mb-1">Seiko Presage Automatic</h4>
                      <p className="text-sm text-muted-foreground">Qty: 1</p>
                    </div>
                    <div className="text-right font-medium">PKR 85,000</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="font-display text-lg mb-4 border-b border-border pb-2">Shipping Address</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">John Doe</strong><br/>
                    123 Luxury Avenue<br/>
                    Business District<br/>
                    Karachi, 75500<br/>
                    Pakistan
                  </p>
                </div>
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="font-display text-lg mb-4 border-b border-border pb-2">Payment Info</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Payment Method:</strong> Cash on Delivery<br/>
                    <strong className="text-foreground">Status:</strong> Paid
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-display text-lg mb-4 border-b border-border pb-2">Order Summary</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Subtotal</span>
                    <span className="text-foreground">PKR 85,000</span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Shipping</span>
                    <span className="text-foreground">Free</span>
                  </div>
                  <div className="flex justify-between font-medium pt-3 border-t border-border text-lg">
                    <span>Total</span>
                    <span className="text-gold">PKR 85,000</span>
                  </div>
                </div>
                <Link href="/track-order" className="w-full btn-gold py-3 rounded text-sm font-medium flex items-center justify-center gap-2">
                  Track Package <ExternalLink size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export const AccountAddresses = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      <main className="flex-grow pt-[104px]">
        <div className="container mx-auto px-4 py-12">
          <Breadcrumb items={[{ label: 'My Account', href: '/account' }, { label: 'Addresses' }]} />
          
          <h1 className="text-3xl md:text-4xl font-display font-medium text-foreground mb-8">My Addresses</h1>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1 hidden lg:block">
              <AccountSidebar active="addresses" />
            </div>

            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                <div className="border border-border rounded-lg p-6 bg-card relative">
                  <span className="absolute top-4 right-4 text-[10px] font-bold uppercase tracking-wider bg-gold text-background px-2 py-1 rounded">Default</span>
                  <h3 className="font-medium text-foreground mb-2">Home</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    <strong className="text-foreground">John Doe</strong><br/>
                    123 Luxury Avenue<br/>
                    Business District<br/>
                    Karachi, 75500<br/>
                    Pakistan<br/>
                    +92 300 1234567
                  </p>
                  <div className="flex gap-4 border-t border-border pt-4">
                    <button className="text-sm font-medium text-gold hover:text-[#F7F0E3] transition-colors">Edit</button>
                    <button className="text-sm font-medium text-destructive hover:text-[#F7F0E3] transition-colors">Delete</button>
                  </div>
                </div>

                <button className="border-2 border-dashed border-border rounded-lg p-6 bg-transparent hover:border-gold hover:text-gold transition-colors text-muted-foreground flex flex-col items-center justify-center min-h-[240px]">
                  <span className="text-4xl mb-2">+</span>
                  <span className="font-medium">Add New Address</span>
                </button>

              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export const AccountSidebar = ({ active }: { active: string }) => {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <nav className="flex flex-col">
        <Link href="/account" className={`flex items-center gap-3 px-6 py-4 text-sm font-medium border-l-2 transition-colors ${active === 'dashboard' ? 'border-gold text-gold bg-background' : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-background hover:border-border'}`}>
          <User size={18} /> Dashboard
        </Link>
        <Link href="/account/orders" className={`flex items-center gap-3 px-6 py-4 text-sm font-medium border-l-2 transition-colors ${active === 'orders' ? 'border-gold text-gold bg-background' : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-background hover:border-border'}`}>
          <Package size={18} /> My Orders
        </Link>
        <Link href="/wishlist" className="flex items-center gap-3 px-6 py-4 text-sm font-medium border-l-2 transition-colors border-transparent text-muted-foreground hover:text-foreground hover:bg-background hover:border-border">
          <Heart size={18} /> Wishlist
        </Link>
        <Link href="/account/addresses" className={`flex items-center gap-3 px-6 py-4 text-sm font-medium border-l-2 transition-colors ${active === 'addresses' ? 'border-gold text-gold bg-background' : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-background hover:border-border'}`}>
          <MapPin size={18} /> Addresses
        </Link>
        <Link href="/login" className="flex items-center gap-3 px-6 py-4 text-sm font-medium border-l-2 transition-colors border-transparent text-destructive hover:bg-background text-left">
          <LogOut size={18} /> Sign Out
        </Link>
      </nav>
    </div>
  );
};
