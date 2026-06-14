import React from 'react';
import { Link } from 'wouter';
import { Facebook, Twitter, Instagram, Youtube, Phone as PhoneIcon, MapPin, Mail } from 'lucide-react';
import { SiVisa, SiMastercard } from 'react-icons/si';

const Footer = () => {
  return (
    <footer className="bg-card pt-16 pb-8 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Info */}
          <div>
            <Link href="/" className="text-2xl font-display font-bold tracking-wider inline-block mb-4">
              <span className="text-gold">CHRONO</span>
              <span className="text-foreground">LUX</span>
            </Link>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
              Premium luxury watch store for discerning collectors and enthusiasts who appreciate precision craftsmanship. The experience feels like walking into an exclusive Geneva boutique.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:text-gold hover:border-gold transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:text-gold hover:border-gold transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:text-gold hover:border-gold transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:text-gold hover:border-gold transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/shop" className="text-sm text-muted-foreground hover:text-gold transition-colors">Shop All</Link></li>
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-gold transition-colors">About Us</Link></li>
              <li><Link href="/blog" className="text-sm text-muted-foreground hover:text-gold transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-gold transition-colors">Contact Us</Link></li>
              <li><Link href="/faq" className="text-sm text-muted-foreground hover:text-gold transition-colors">FAQs</Link></li>
            </ul>
          </div>

          {/* Customer Service & Policies */}
          <div>
            <h4 className="font-display text-lg text-foreground mb-4">Customer Care</h4>
            <ul className="space-y-2">
              <li><Link href="/track-order" className="text-sm text-muted-foreground hover:text-gold transition-colors">Track Order</Link></li>
              <li><Link href="/shipping-policy" className="text-sm text-muted-foreground hover:text-gold transition-colors">Shipping Policy</Link></li>
              <li><Link href="/return-policy" className="text-sm text-muted-foreground hover:text-gold transition-colors">Returns & Exchanges</Link></li>
              <li><Link href="/warranty-policy" className="text-sm text-muted-foreground hover:text-gold transition-colors">Warranty Information</Link></li>
              <li><Link href="/authenticity-guarantee" className="text-sm text-muted-foreground hover:text-gold transition-colors">Authenticity Guarantee</Link></li>
              <li><Link href="/privacy-policy" className="text-sm text-muted-foreground hover:text-gold transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="font-display text-lg text-foreground mb-4">Contact Us</h4>
            <ul className="space-y-4 mb-6">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin size={18} className="text-gold shrink-0 mt-0.5" />
                <span>123 Luxury Avenue, Business District, Karachi, Pakistan</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <PhoneIcon size={18} className="text-gold shrink-0" />
                <span>+92 300 1234567</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail size={18} className="text-gold shrink-0" />
                <span>contact@chronolux.com</span>
              </li>
            </ul>
            
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-background border border-border text-foreground px-4 py-3 rounded-md focus:outline-none focus:border-gold text-sm transition-colors"
                required
              />
              <button 
                type="submit" 
                className="absolute right-1 top-1 bottom-1 px-4 bg-gold text-background rounded font-medium text-sm hover:bg-gold-light transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} ChronoLux. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-muted-foreground">
             <SiVisa size={32} />
             <SiMastercard size={32} />
             <span className="text-xs font-bold px-2 py-1 border border-muted-foreground rounded">JazzCash</span>
             <span className="text-xs font-bold px-2 py-1 border border-muted-foreground rounded">Easypaisa</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
