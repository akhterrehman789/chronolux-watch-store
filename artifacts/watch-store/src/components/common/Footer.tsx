import React from 'react';
import { Link } from 'wouter';
import { Facebook, Twitter, Instagram, Youtube, Phone as PhoneIcon, MapPin, Mail, Sparkles } from 'lucide-react';
import { SiVisa, SiMastercard } from 'react-icons/si';
import { useToastContext } from '@/context/ToastContext';

const quickLinks = [
  { href: '/shop', label: 'Shop All Watches' },
  { href: '/about', label: 'About Us' },
  { href: '/blog', label: 'Journal' },
  { href: '/contact', label: 'Contact Us' },
  { href: '/faq', label: 'FAQs' },
];

const customerLinks = [
  { href: '/track-order', label: 'Track Order' },
  { href: '/shipping-policy', label: 'Shipping Policy' },
  { href: '/return-policy', label: 'Returns & Exchanges' },
  { href: '/warranty-policy', label: 'Warranty Information' },
  { href: '/authenticity-guarantee', label: 'Authenticity Guarantee' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
];

const socials = [
  { icon: Facebook, label: 'Facebook', className: 'social-facebook' },
  { icon: Twitter, label: 'Twitter', className: 'social-twitter' },
  { icon: Instagram, label: 'Instagram', className: 'social-instagram' },
  { icon: Youtube, label: 'YouTube', className: 'social-youtube' },
];

const Footer = () => {
  const { showToast } = useToastContext();

  const handleNewsletter = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get('email') || '');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }
    event.currentTarget.reset();
    showToast('You are subscribed to ChronoLux updates', 'success');
  };

  return (
    <footer className="relative bg-[#070706] pt-20 pb-8 border-t border-[#D4AF37]/20 overflow-hidden">
      {/* Top gold line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent" />
      {/* Subtle background glow */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[700px] h-[300px] bg-[#D4AF37]/[0.025] rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2 mb-6 group">
              <span className="w-8 h-8 rounded-full border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] group-hover:bg-gold group-hover:text-background transition-colors shrink-0">
                <Sparkles size={15} />
              </span>
              <span className="text-2xl font-display font-bold tracking-wider">
                <span className="text-[#D4AF37]">CHRONO</span>
                <span className="text-[#F7F0E3]">LUX</span>
              </span>
            </Link>
            <p className="text-[#C2BFB8] text-sm mb-7 leading-relaxed max-w-xs">
              Premium luxury watch store for discerning collectors who appreciate precision, provenance, and refined craftsmanship.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label, className }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className={`social-icon ${className} w-10 h-10 rounded-full border border-white/15 flex items-center justify-center transition-colors`}
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="section-eyebrow mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="premium-link text-sm inline-block">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="section-eyebrow mb-5">Customer Care</h4>
            <ul className="space-y-3">
              {customerLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="premium-link text-sm inline-block">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="section-eyebrow mb-5">Contact Us</h4>
            <ul className="space-y-4 mb-6">
              <li className="flex items-start gap-3 text-sm text-[#C2BFB8]">
                <MapPin size={17} className="text-[#D4AF37] shrink-0 mt-0.5" />
                <span>123 Luxury Avenue, Business District, Karachi, Pakistan</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-[#C2BFB8]">
                <PhoneIcon size={17} className="text-[#D4AF37] shrink-0" />
                <span>+92 300 1234567</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-[#C2BFB8]">
                <Mail size={17} className="text-[#D4AF37] shrink-0" />
                <span>contact@chronolux.com</span>
              </li>
            </ul>

            <p className="text-xs text-[#C2BFB8] mb-3 font-medium uppercase tracking-wider">Newsletter</p>
            <form
              className="flex rounded-xl border border-white/15 bg-white/[0.03] p-1 focus-within:border-[#D4AF37]/60 transition-colors"
              onSubmit={handleNewsletter}
            >
              <input
                name="email"
                type="email"
                placeholder="Your email address"
                className="min-w-0 flex-1 bg-transparent text-[#F7F0E3] px-4 py-2.5 outline-none text-sm placeholder:text-[#7f7d78]"
                required
              />
              <button
                type="submit"
                className="btn-gold px-4 sm:px-5 py-2.5 rounded-lg font-semibold text-sm whitespace-nowrap"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-5">
          <p className="text-sm text-[#C2BFB8]">
            &copy; {new Date().getFullYear()} ChronoLux. All rights reserved.
          </p>
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <SiVisa size={30} className="payment-visa" aria-label="Visa" />
            <SiMastercard size={30} className="payment-mastercard" aria-label="Mastercard" />
            <span className="text-xs font-bold px-2 py-1 border border-[#C2BFB8]/40 text-[#C2BFB8] rounded">
              JazzCash
            </span>
            <span className="text-xs font-bold px-2 py-1 border border-[#C2BFB8]/40 text-[#C2BFB8] rounded">
              Easypaisa
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
