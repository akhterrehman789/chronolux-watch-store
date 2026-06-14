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
      
      <main className="flex-grow pt-[104px] flex items-center justify-center py-12">
        <div className="container mx-auto px-4 max-w-md">
          <div className="bg-card border border-border rounded-lg p-8 shadow-2xl">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-display font-medium text-foreground mb-2">Welcome Back</h1>
              <p className="text-muted-foreground text-sm">Sign in to your ChronoLux account</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-sm text-muted-foreground mb-1">Email Address</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-background border border-border rounded px-4 py-3 focus:border-gold outline-none transition-colors" 
                  required 
                />
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-sm text-muted-foreground">Password</label>
                  <Link href="/forgot-password" className="text-xs text-gold hover:underline">Forgot password?</Link>
                </div>
                <input 
                  type="password" 
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full bg-background border border-border rounded px-4 py-3 focus:border-gold outline-none transition-colors" 
                  required 
                />
              </div>

              <div className="flex items-center gap-2">
                <input type="checkbox" id="remember" className="rounded border-border text-gold focus:ring-gold bg-background" />
                <label htmlFor="remember" className="text-sm text-muted-foreground">Remember me</label>
              </div>

              <button type="submit" className="w-full btn-gold py-3 rounded font-medium flex justify-center items-center gap-2">
                Sign In <ArrowRight size={18} />
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-border text-center">
              <p className="text-sm text-muted-foreground">
                Don't have an account? <Link href="/register" className="text-gold hover:underline font-medium">Register here</Link>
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
