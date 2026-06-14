import React, { useState } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Breadcrumb from '@/components/common/Breadcrumb';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useToastContext } from '@/context/ToastContext';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Us',
    lines: ['123 Luxury Avenue, Business District', 'Karachi, 75500, Pakistan'],
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['+92 300 1234567', '+92 21 34567890'],
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['concierge@chronolux.com', 'support@chronolux.com'],
  },
  {
    icon: Clock,
    title: 'Boutique Hours',
    lines: ['Mon – Sat: 11:00 AM – 8:00 PM', 'Sunday: Closed'],
  },
];

const Contact = () => {
  const { showToast } = useToastContext();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Message sent successfully. We will get back to you shortly.', 'success');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (field: keyof typeof formData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setFormData({ ...formData, [field]: e.target.value });

  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />

      <main className="flex-grow pt-[104px]">
        {/* Page Banner */}
        <div className="relative pt-16 pb-14 border-b border-white/10 overflow-hidden text-center">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />
            <div className="absolute left-1/2 top-12 -translate-x-1/2 w-[600px] h-[300px] bg-gold/5 rounded-full blur-[80px]" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <Breadcrumb items={[{ label: 'Contact Us' }]} />
            <p className="section-eyebrow mb-4">We'd love to hear from you</p>
            <h1 className="text-4xl md:text-6xl font-display font-medium text-[#F7F0E3] mb-5">
              Get in Touch
            </h1>
            <p className="text-[#C2BFB8] max-w-2xl mx-auto text-lg leading-relaxed">
              Whether you're inquiring about a specific timepiece, need servicing advice, or want to discuss an acquisition, our experts are at your service.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 max-w-6xl mx-auto mb-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-display text-gold mb-8 pb-4 border-b border-white/10">
                Boutique Information
              </h2>
              <div className="space-y-8">
                {contactInfo.map(({ icon: Icon, title, lines }) => (
                  <div key={title} className="flex items-start gap-5">
                    <span className="trust-badge-icon mt-0.5" style={{ width: '48px', height: '48px', minWidth: '48px' }}>
                      <Icon size={20} />
                    </span>
                    <div>
                      <h4 className="font-semibold text-[#F7F0E3] mb-1.5 text-base">{title}</h4>
                      {lines.map((line, i) => (
                        <p key={i} className="text-[#C2BFB8] text-sm leading-relaxed">{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="luxury-surface rounded-2xl p-7 sm:p-9 shadow-[0_24px_80px_rgba(0,0,0,0.4)]">
              <h2 className="text-2xl font-display text-[#F7F0E3] mb-7">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-[#d2d2d2] mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange('name')}
                    className="w-full premium-input px-4 py-3 rounded-lg"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#d2d2d2] mb-1.5">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange('email')}
                    className="w-full premium-input px-4 py-3 rounded-lg"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#d2d2d2] mb-1.5">Subject</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={handleChange('subject')}
                    className="w-full premium-input px-4 py-3 rounded-lg"
                    placeholder="How can we help?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#d2d2d2] mb-1.5">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange('message')}
                    className="w-full premium-input px-4 py-3 rounded-lg resize-none"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full btn-gold py-4 rounded-xl font-semibold flex justify-center items-center gap-2 text-base"
                >
                  Send Message <Send size={18} />
                </button>
              </form>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="w-full h-[360px] luxury-surface rounded-2xl flex items-center justify-center overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0f0e0b] to-[#161410]" />
            <div className="relative z-10 text-center">
              <div className="trust-badge-icon mx-auto mb-5" style={{ width: '64px', height: '64px', minWidth: '64px' }}>
                <MapPin size={28} />
              </div>
              <p className="text-[#F7F0E3] font-display text-2xl mb-2">Find Our Boutique</p>
              <p className="text-[#C2BFB8] text-sm">123 Luxury Avenue, Business District, Karachi</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
