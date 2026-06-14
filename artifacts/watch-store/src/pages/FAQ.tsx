import React, { useState } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Breadcrumb from '@/components/common/Breadcrumb';
import { faqs } from '@/data/faqs';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openCategory, setOpenCategory] = useState<string>('Orders');
  const [openId, setOpenId] = useState<number | null>(null);

  const categories = Array.from(new Set(faqs.map(faq => faq.category)));

  const toggleAccordion = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      
      <main className="flex-grow pt-[104px]">
        <div className="container mx-auto px-4 py-12 max-w-4xl">
          <Breadcrumb items={[{ label: 'FAQ' }]} />
          
          <h1 className="text-3xl md:text-5xl font-display font-medium text-foreground mb-4 text-center">Frequently Asked Questions</h1>
          <p className="text-muted-foreground text-center mb-12">Find answers to common questions about our products, shipping, returns, and more.</p>

          <div className="flex flex-col md:flex-row gap-8">
            {/* Categories */}
            <div className="md:w-1/4 shrink-0">
              <div className="bg-card border border-border rounded-lg overflow-hidden flex flex-row md:flex-col overflow-x-auto scrollbar-none">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setOpenCategory(cat)}
                    className={`px-4 py-3 text-sm font-medium text-left whitespace-nowrap md:border-l-2 transition-colors ${openCategory === cat ? 'bg-background text-gold md:border-gold' : 'text-muted-foreground md:border-transparent hover:text-foreground hover:bg-background/50'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Questions */}
            <div className="md:w-3/4">
              <div className="space-y-4">
                {faqs.filter(faq => faq.category === openCategory).map(faq => (
                  <div key={faq.id} className="border border-border rounded-lg bg-card overflow-hidden transition-all">
                    <button 
                      onClick={() => toggleAccordion(faq.id)}
                      className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none"
                    >
                      <span className="font-medium text-foreground pr-4">{faq.question}</span>
                      <span className="text-gold shrink-0">
                        {openId === faq.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </span>
                    </button>
                    {openId === faq.id && (
                      <div className="px-6 pb-4 pt-0 text-muted-foreground text-sm leading-relaxed animate-in slide-in-from-top-2">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FAQ;
