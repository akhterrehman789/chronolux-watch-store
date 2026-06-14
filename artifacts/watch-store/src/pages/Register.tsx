import React, { useState } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { Link, useLocation } from 'wouter';
import { useToastContext } from '@/context/ToastContext';

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [, setLocation] = useLocation();
  const { showToast } = useToastContext();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      showToast("Passwords do not match", "error");
      return;
    }
    showToast("Account created successfully", "success");
    setLocation('/account');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      
      <main className="flex-grow pt-[104px] flex items-center justify-center py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-24">
          <img src="https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=1800&auto=format&fit=crop" alt="Luxury watch" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/75"></div>
        </div>
        <div className="container mx-auto px-4 max-w-md">
          <div className="luxury-surface rounded-2xl p-8 shadow-2xl relative z-10">
            <div className="text-center mb-8">
              <p className="section-eyebrow mb-3">Join the vault</p>
              <h1 className="text-4xl font-display font-medium text-[#F7F0E3] mb-2">Create Account</h1>
              <p className="text-muted-foreground text-sm">Join the ChronoLux collector's club</p>
            </div>

            <form onSubmit={handleRegister} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-muted-foreground mb-1">First Name</label>
                  <input type="text" required className="w-full premium-input px-4 py-3" />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-1">Last Name</label>
                  <input type="text" required className="w-full premium-input px-4 py-3" />
                </div>
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-1">Email Address</label>
                <input type="email" required className="w-full premium-input px-4 py-3" />
              </div>
              
              <div>
                <label className="block text-sm text-muted-foreground mb-1">Password</label>
                <input type="password" required minLength={8} onChange={(e) => setFormData({...formData, password: e.target.value})} className="w-full premium-input px-4 py-3" />
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-1">Confirm Password</label>
                <input type="password" required minLength={8} onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} className="w-full premium-input px-4 py-3" />
              </div>

              <div className="flex items-start gap-2 pt-2">
                <input type="checkbox" id="terms" required className="mt-1 rounded border-border text-gold focus:ring-gold bg-background" />
                <label htmlFor="terms" className="text-xs text-muted-foreground leading-relaxed">
                  I agree to the <Link href="/terms-conditions" className="text-gold">Terms & Conditions</Link> and <Link href="/privacy-policy" className="text-gold">Privacy Policy</Link>.
                </label>
              </div>

              <button type="submit" className="w-full btn-gold py-3.5 rounded-xl font-medium mt-2">
                Create Account
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-white/10 text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account? <Link href="/login" className="text-gold hover:text-[#F7F0E3] transition-colors font-medium">Sign in</Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Register;
