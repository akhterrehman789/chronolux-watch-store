import React, { useState } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Breadcrumb from '@/components/common/Breadcrumb';
import { blogs } from '@/data/blogs';
import { Link } from 'wouter';
import { Search, Calendar, User, Clock } from 'lucide-react';
import Pagination from '@/components/shop/Pagination';

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  
  const categories = ['All', 'Guides', 'Education', 'News', 'Lifestyle'];

  const featuredPost = blogs[0];
  const regularPosts = blogs.slice(1);

  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      
      <main className="flex-grow pt-[104px]">
        <div className="container mx-auto px-4 py-12">
          <Breadcrumb items={[{ label: 'Journal' }]} />
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
            <div>
              <h1 className="text-3xl md:text-5xl font-display font-medium text-foreground mb-4">The Journal</h1>
              <p className="text-muted-foreground max-w-2xl">Horological insights, buying guides, and news from the world of luxury watches.</p>
            </div>
            <div className="w-full md:w-auto relative">
              <input 
                type="text" 
                placeholder="Search articles..." 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full md:w-64 bg-card border border-border rounded-full px-4 py-2 pl-10 focus:border-gold outline-none text-sm"
              />
              <Search size={16} className="absolute left-4 top-2.5 text-muted-foreground" />
            </div>
          </div>

          <div className="flex overflow-x-auto gap-2 mb-10 pb-2 scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors border ${activeCategory === cat ? 'bg-gold text-background border-gold' : 'border-border text-muted-foreground hover:text-foreground hover:border-muted-foreground'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Featured Post */}
          {(!searchTerm && activeCategory === 'All') && featuredPost && (
            <Link href={`/blog/${featuredPost.slug}`} className="group block mb-16 relative rounded-xl overflow-hidden bg-card border border-border">
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="aspect-[4/3] md:aspect-auto overflow-hidden">
                  <img src={featuredPost.featuredImage} alt={featuredPost.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="text-gold text-xs font-bold tracking-widest uppercase mb-4">{featuredPost.category}</div>
                  <h2 className="text-3xl md:text-4xl font-display font-medium text-foreground mb-4 group-hover:text-gold transition-colors">{featuredPost.title}</h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed text-lg">{featuredPost.excerpt}</p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mt-auto">
                    <span className="flex items-center gap-1.5"><User size={14} /> {featuredPost.author}</span>
                    <span className="flex items-center gap-1.5"><Calendar size={14} /> {featuredPost.date}</span>
                    <span className="flex items-center gap-1.5"><Clock size={14} /> {featuredPost.readTime}</span>
                  </div>
                </div>
              </div>
            </Link>
          )}

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map(post => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="group flex flex-col bg-card border border-border rounded-xl overflow-hidden hover:border-gold/50 transition-colors">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="text-gold text-xs font-bold tracking-widest uppercase mb-3">{post.category}</div>
                  <h3 className="text-xl font-display font-medium text-foreground mb-3 group-hover:text-gold transition-colors">{post.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-border pt-4">
                    <span className="flex items-center gap-1.5"><Calendar size={14} /> {post.date}</span>
                    <span className="flex items-center gap-1.5"><Clock size={14} /> {post.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <Pagination currentPage={1} totalPages={3} onPageChange={() => {}} />

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
