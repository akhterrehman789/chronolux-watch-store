import React, { useState } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Breadcrumb from '@/components/common/Breadcrumb';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useToastContext } from '@/context/ToastContext';

const Contact = () => {
  const { showToast } = useToastContext();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("Message sent successfully. We will get back to you shortly.", "success");
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      
      <main className="flex-grow pt-[104px]">
        <div className="container mx-auto px-4 py-12">
          <Breadcrumb items={[{ label: 'Contact Us' }]} />
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h1 className="text-3xl md:text-5xl font-display font-medium text-foreground mb-6">Get in Touch</h1>
            <p className="text-muted-foreground">Whether you're inquiring about a specific timepiece, need servicing advice, or want to discuss an acquisition, our experts are at your service.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto mb-20">
            {/* Contact Info */}
            <div className="space-y-10">
              <h2 className="text-2xl font-display text-gold mb-6 border-b border-border pb-4">Boutique Information</h2>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center text-gold shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-1">Visit Us</h4>
                  <p className="text-muted-foreground leading-relaxed">123 Luxury Avenue, Business District<br/>Karachi, 75500, Pakistan</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center text-gold shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-1">Call Us</h4>
                  <p className="text-muted-foreground">+92 300 1234567<br/>+92 21 34567890</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center text-gold shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-1">Email Us</h4>
                  <p className="text-muted-foreground">concierge@chronolux.com<br/>support@chronolux.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center text-gold shrink-0">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-1">Boutique Hours</h4>
                  <p className="text-muted-foreground">Monday - Saturday: 11:00 AM - 8:00 PM<br/>Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="bg-card border border-border rounded-lg p-8 shadow-xl">
              <h2 className="text-2xl font-display text-foreground mb-6">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm text-muted-foreground mb-1">Full Name</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-background border border-border rounded px-4 py-3 focus:border-gold outline-none" 
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-1">Email Address</label>
                  <input 
                    type="email" 
                    required 
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-background border border-border rounded px-4 py-3 focus:border-gold outline-none" 
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-1">Subject</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.subject}
                    onChange={e => setFormData({...formData, subject: e.target.value})}
                    className="w-full bg-background border border-border rounded px-4 py-3 focus:border-gold outline-none" 
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-1">Message</label>
                  <textarea 
                    required 
                    rows={5}
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-background border border-border rounded px-4 py-3 focus:border-gold outline-none resize-none" 
                  ></textarea>
                </div>
                <button type="submit" className="w-full btn-gold py-4 rounded font-medium flex justify-center items-center gap-2">
                  Send Message <Send size={18} />
                </button>
              </form>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="w-full h-[400px] bg-[#111] border border-border rounded-lg flex items-center justify-center">
            <div className="text-center">
              <MapPin size={48} className="mx-auto text-gold mb-4" />
              <p className="text-muted-foreground font-display text-xl">Interactive Map</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
