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
      
      <main className="flex-grow pt-[104px] flex items-center justify-center py-12">
        <div className="container mx-auto px-4 max-w-md">
          <div className="bg-card border border-border rounded-lg p-8 shadow-2xl">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-display font-medium text-foreground mb-2">Create Account</h1>
              <p className="text-muted-foreground text-sm">Join the ChronoLux collector's club</p>
            </div>

            <form onSubmit={handleRegister} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-muted-foreground mb-1">First Name</label>
                  <input type="text" required className="w-full bg-background border border-border rounded px-4 py-3 focus:border-gold outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-1">Last Name</label>
                  <input type="text" required className="w-full bg-background border border-border rounded px-4 py-3 focus:border-gold outline-none transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-1">Email Address</label>
                <input type="email" required className="w-full bg-background border border-border rounded px-4 py-3 focus:border-gold outline-none transition-colors" />
              </div>
              
              <div>
                <label className="block text-sm text-muted-foreground mb-1">Password</label>
                <input type="password" required minLength={8} onChange={(e) => setFormData({...formData, password: e.target.value})} className="w-full bg-background border border-border rounded px-4 py-3 focus:border-gold outline-none transition-colors" />
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-1">Confirm Password</label>
                <input type="password" required minLength={8} onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} className="w-full bg-background border border-border rounded px-4 py-3 focus:border-gold outline-none transition-colors" />
              </div>

              <div className="flex items-start gap-2 pt-2">
                <input type="checkbox" id="terms" required className="mt-1 rounded border-border text-gold focus:ring-gold bg-background" />
                <label htmlFor="terms" className="text-xs text-muted-foreground leading-relaxed">
                  I agree to the <Link href="/terms-conditions" className="text-gold">Terms & Conditions</Link> and <Link href="/privacy-policy" className="text-gold">Privacy Policy</Link>.
                </label>
              </div>

              <button type="submit" className="w-full btn-gold py-3 rounded font-medium mt-2">
                Create Account
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-border text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account? <Link href="/login" className="text-gold hover:underline font-medium">Sign in</Link>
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
