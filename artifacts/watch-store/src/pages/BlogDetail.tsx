import React, { useEffect } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Breadcrumb from '@/components/common/Breadcrumb';
import { blogs } from '@/data/blogs';
import { useRoute, Link } from 'wouter';
import { Calendar, User, Clock, Share2, ArrowLeft } from 'lucide-react';

const BlogDetail = () => {
  const [, params] = useRoute('/blog/:slug');
  const post = blogs.find(b => b.slug === params?.slug) || blogs[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [post]);

  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      
      <main className="flex-grow pt-[104px]">
        {/* Featured Image Header */}
        <div className="relative h-[50vh] min-h-[400px] w-full bg-[#111]">
          <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover opacity-50 mix-blend-luminosity" />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
          
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="container mx-auto max-w-4xl pb-8">
              <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-gold-light transition-colors mb-6">
                <ArrowLeft size={16} /> Back to Journal
              </Link>
              <div className="text-gold text-sm font-bold tracking-widest uppercase mb-4">{post.category}</div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-white mb-6 leading-tight">{post.title}</h1>
              
              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300">
                <span className="flex items-center gap-2"><User size={16} /> {post.author}</span>
                <span className="flex items-center gap-2"><Calendar size={16} /> {post.date}</span>
                <span className="flex items-center gap-2"><Clock size={16} /> {post.readTime}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12 max-w-4xl">
          <div className="flex items-center justify-between mb-8 border-b border-border pb-8">
            <div className="flex gap-2">
              {post.tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-card border border-border text-xs font-medium rounded-full text-muted-foreground">{tag}</span>
              ))}
            </div>
            <button className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-gold transition-colors">
              <Share2 size={16} /> Share
            </button>
          </div>

          <article className="prose prose-invert prose-lg max-w-none prose-headings:font-display prose-headings:font-medium prose-a:text-gold hover:prose-a:text-gold-light mb-16">
            <p className="lead text-xl text-foreground font-medium mb-8">
              {post.excerpt}
            </p>
            <p>
              In the world of horology, the debate between automatic and quartz movements is a tale as old as the quartz crisis itself. On one hand, you have the romantic, sweeping seconds hand of a mechanical marvel, powered entirely by the kinetic energy of your wrist. On the other, the stark, pinpoint accuracy of a battery-powered oscillator.
            </p>
            <h2>The Romance of Mechanics</h2>
            <p>
              Mechanical watches represent centuries of human ingenuity. The hundreds of microscopic components—gears, springs, jewels—working in perfect harmony without a single electronic component is nothing short of magical.
            </p>
            <img src="https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=1000" alt="Watch Movement" className="rounded-xl border border-border my-8 w-full" />
            <h2>The Practicality of Quartz</h2>
            <p>
              Introduced in the late 1960s, quartz technology revolutionized timekeeping. By running an electrical current through a quartz crystal, these watches achieve an accuracy that even the most expensive mechanical chronometers struggle to match. They are robust, affordable, and require minimal maintenance beyond a battery change every few years.
            </p>
            <blockquote>
              "A watch is not just about telling time. If it was, we'd all just look at our phones. It's about how you tell the time."
            </blockquote>
            <p>
              Ultimately, the choice between automatic and quartz depends on what you value more: the emotional connection to micro-engineering, or the practical reliability of modern technology. Many seasoned collectors find room for both in their watch boxes.
            </p>
          </article>

          <div className="bg-card border border-border rounded-xl p-8 mb-16">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-full bg-[#111] border border-border shrink-0 flex items-center justify-center font-display text-2xl text-gold">
                {post.author.charAt(0)}
              </div>
              <div>
                <h3 className="text-xl font-display text-foreground mb-2">Written by {post.author}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Senior editor and horological expert with over a decade of experience in the luxury watch industry. Passionate about vintage chronographs and independent watchmaking.
                </p>
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BlogDetail;
