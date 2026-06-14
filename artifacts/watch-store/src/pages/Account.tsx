import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Breadcrumb from '@/components/common/Breadcrumb';
import { Package, MapPin, User, LogOut, Heart } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { useToastContext } from '@/context/ToastContext';

const Account = () => {
  const [, setLocation] = useLocation();
  const { showToast } = useToastContext();

  const handleLogout = () => {
    showToast("Logged out successfully", "success");
    setLocation('/login');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      
      <main className="flex-grow pt-[104px]">
        <div className="container mx-auto px-4 py-12">
          <Breadcrumb items={[{ label: 'My Account' }]} />
          
          <h1 className="text-3xl md:text-4xl font-display font-medium text-foreground mb-8">My Account</h1>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                <div className="p-6 border-b border-border bg-[#111]">
                  <div className="w-16 h-16 bg-gold text-background rounded-full flex items-center justify-center text-xl font-bold mb-4">
                    JD
                  </div>
                  <h3 className="font-medium text-foreground">John Doe</h3>
                  <p className="text-sm text-muted-foreground">john.doe@example.com</p>
                </div>
                <nav className="flex flex-col">
                  <Link href="/account" className="flex items-center gap-3 px-6 py-4 text-sm font-medium text-gold bg-background border-l-2 border-gold">
                    <User size={18} /> Dashboard
                  </Link>
                  <Link href="/account/orders" className="flex items-center gap-3 px-6 py-4 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-background border-l-2 border-transparent hover:border-border transition-colors">
                    <Package size={18} /> My Orders
                  </Link>
                  <Link href="/wishlist" className="flex items-center gap-3 px-6 py-4 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-background border-l-2 border-transparent hover:border-border transition-colors">
                    <Heart size={18} /> Wishlist
                  </Link>
                  <Link href="/account/addresses" className="flex items-center gap-3 px-6 py-4 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-background border-l-2 border-transparent hover:border-border transition-colors">
                    <MapPin size={18} /> Addresses
                  </Link>
                  <button onClick={handleLogout} className="flex items-center gap-3 px-6 py-4 text-sm font-medium text-destructive hover:bg-background border-l-2 border-transparent text-left transition-colors">
                    <LogOut size={18} /> Sign Out
                  </button>
                </nav>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6">
              
              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-card border border-border p-6 rounded-lg text-center">
                  <Package size={32} className="mx-auto text-gold mb-3" />
                  <div className="text-2xl font-bold text-foreground mb-1">3</div>
                  <div className="text-sm text-muted-foreground">Total Orders</div>
                </div>
                <div className="bg-card border border-border p-6 rounded-lg text-center">
                  <Heart size={32} className="mx-auto text-gold mb-3" />
                  <div className="text-2xl font-bold text-foreground mb-1">12</div>
                  <div className="text-sm text-muted-foreground">Wishlist Items</div>
                </div>
                <div className="bg-card border border-border p-6 rounded-lg text-center">
                  <MapPin size={32} className="mx-auto text-gold mb-3" />
                  <div className="text-2xl font-bold text-foreground mb-1">2</div>
                  <div className="text-sm text-muted-foreground">Saved Addresses</div>
                </div>
              </div>

              {/* Recent Orders Overview */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-display text-foreground">Recent Orders</h2>
                  <Link href="/account/orders" className="text-sm text-gold hover:text-[#F7F0E3] transition-colors">View All</Link>
                </div>
                
                <div className="overflow-x-auto scrollbar-none">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-border text-muted-foreground">
                        <th className="pb-3 font-medium">Order ID</th>
                        <th className="pb-3 font-medium">Date</th>
                        <th className="pb-3 font-medium">Status</th>
                        <th className="pb-3 font-medium">Total</th>
                        <th className="pb-3 font-medium text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      <tr>
                        <td className="py-4 text-foreground">#CL-20250001</td>
                        <td className="py-4 text-muted-foreground">Oct 24, 2025</td>
                        <td className="py-4"><span className="px-2 py-1 rounded bg-green-900/30 text-green-500 text-xs font-medium">Delivered</span></td>
                        <td className="py-4 text-foreground font-medium">PKR 125,000</td>
                        <td className="py-4 text-right"><Link href="/account/orders/1" className="text-gold hover:text-[#F7F0E3] transition-colors">View</Link></td>
                      </tr>
                      <tr>
                        <td className="py-4 text-foreground">#CL-20240982</td>
                        <td className="py-4 text-muted-foreground">Sep 12, 2024</td>
                        <td className="py-4"><span className="px-2 py-1 rounded bg-green-900/30 text-green-500 text-xs font-medium">Delivered</span></td>
                        <td className="py-4 text-foreground font-medium">PKR 85,000</td>
                        <td className="py-4 text-right"><Link href="/account/orders/2" className="text-gold hover:text-[#F7F0E3] transition-colors">View</Link></td>
                      </tr>
                    </tbody>
                  </table>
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

export default Account;
