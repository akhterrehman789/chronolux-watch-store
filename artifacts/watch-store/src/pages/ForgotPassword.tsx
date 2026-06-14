import React, { useState } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { Link } from 'wouter';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

const ForgotPassword = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      
      <main className="flex-grow pt-[104px] flex items-center justify-center py-12">
        <div className="container mx-auto px-4 max-w-md">
          <div className="bg-card border border-border rounded-lg p-8 shadow-2xl text-center">
            
            {!submitted ? (
              <>
                <h1 className="text-3xl font-display font-medium text-foreground mb-4">Reset Password</h1>
                <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
                  Enter your email address and we'll send you instructions to reset your password.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6 text-left">
                  <div>
                    <label className="block text-sm text-muted-foreground mb-1">Email Address</label>
                    <input type="email" required className="w-full bg-background border border-border rounded px-4 py-3 focus:border-gold outline-none transition-colors" />
                  </div>

                  <button type="submit" className="w-full btn-gold py-3 rounded font-medium">
                    Send Reset Link
                  </button>
                </form>
              </>
            ) : (
              <div className="py-4 animate-in zoom-in duration-300">
                <div className="w-16 h-16 bg-green-900/30 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={32} />
                </div>
                <h1 className="text-2xl font-display font-medium text-foreground mb-4">Check Your Email</h1>
                <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
                  We've sent a password reset link to your email address. Please check your inbox.
                </p>
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-border">
              <Link href="/login" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-gold transition-colors">
                <ArrowLeft size={16} /> Back to Login
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ForgotPassword;
