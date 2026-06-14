import React, { useState } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { Link, useLocation } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { useToastContext } from '@/context/ToastContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [, setLocation] = useLocation();
  const { showToast } = useToastContext();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      showToast("Logged in successfully", "success");
      setLocation('/account');
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      
      <main className="flex-grow pt-[104px] flex items-center justify-center py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-28">
          <img src="https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=1800&auto=format&fit=crop" alt="Luxury watch" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>
        <div className="container mx-auto px-4 max-w-md">
          <div className="luxury-surface rounded-2xl p-8 shadow-2xl relative z-10">
            <div className="text-center mb-8">
              <p className="section-eyebrow mb-3">Collector access</p>
              <h1 className="text-4xl font-display font-medium text-[#F7F0E3] mb-2">Welcome Back</h1>
              <p className="text-muted-foreground text-sm">Sign in to your ChronoLux account</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-sm text-muted-foreground mb-1">Email Address</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full premium-input px-4 py-3" 
                  required 
                />
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-sm text-muted-foreground">Password</label>
                  <Link href="/forgot-password" className="text-xs text-gold hover:text-[#F7F0E3] transition-colors">Forgot password?</Link>
                </div>
                <input 
                  type="password" 
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full premium-input px-4 py-3" 
                  required 
                />
              </div>

              <div className="flex items-center gap-2">
                <input type="checkbox" id="remember" className="rounded border-border text-gold focus:ring-gold bg-background" />
                <label htmlFor="remember" className="text-sm text-muted-foreground">Remember me</label>
              </div>

              <button type="submit" className="w-full btn-gold py-3.5 rounded-xl font-medium flex justify-center items-center gap-2">
                Sign In <ArrowRight size={18} />
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-white/10 text-center">
              <p className="text-sm text-muted-foreground">
                Don't have an account? <Link href="/register" className="text-gold hover:text-[#F7F0E3] transition-colors font-medium">Register here</Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Login;
