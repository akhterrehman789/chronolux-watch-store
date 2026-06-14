import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Breadcrumb from '@/components/common/Breadcrumb';
import EmptyState from '@/components/ui/EmptyState';
import { useCompareContext } from '@/context/CompareContext';
import { useCartContext } from '@/context/CartContext';
import { GitCompare, ShoppingBag, X } from 'lucide-react';
import { useToastContext } from '@/context/ToastContext';
import { Link } from 'wouter';

const Compare = () => {
  const { items, removeFromCompare, clearCompare } = useCompareContext();
  const { addToCart } = useCartContext();
  const { showToast } = useToastContext();

  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      
      <main className="flex-grow pt-[104px]">
        <div className="container mx-auto px-4 py-12">
          <Breadcrumb items={[{ label: 'Compare Products' }]} />
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <p className="section-eyebrow mb-3">Side by side</p>
              <h1 className="text-4xl md:text-5xl font-display font-medium text-foreground">Compare</h1>
            </div>
            {items.length > 0 && (
              <button 
                onClick={clearCompare}
                className="btn-outline-gold px-5 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                Clear All
              </button>
            )}
          </div>

          {items.length === 0 ? (
            <EmptyState 
              icon={GitCompare} 
              title="Nothing to compare" 
              description="Add up to 4 products to compare their specifications side by side."
            />
          ) : (
            <div className="overflow-x-auto pb-8 scrollbar-none">
              <div className="min-w-[800px]">
                <table className="w-full text-left border-separate border-spacing-0 luxury-surface rounded-2xl overflow-hidden">
                  <thead>
                    <tr>
                      <th className="p-4 border border-white/10 bg-background w-48 shrink-0">Product Specs</th>
                      {items.map((product: any) => (
                        <th key={product.id} className="p-4 border border-white/10 w-64 align-top relative">
                          <button 
                            onClick={() => removeFromCompare(product.id)}
                            className="absolute top-2 right-2 w-6 h-6 bg-muted text-muted-foreground hover:text-destructive rounded-full flex items-center justify-center transition-colors"
                          >
                            <X size={14} />
                          </button>
                          <Link href={`/product/${product.slug}`} className="block mb-4">
                            <div className="aspect-square bg-[#111] rounded-xl mb-4 flex items-center justify-center overflow-hidden">
                              <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                            </div>
                            <p className="text-gold text-xs font-bold uppercase mb-1">{product.brand}</p>
                            <h3 className="product-title font-medium text-foreground text-sm hover:text-gold transition-colors">{product.name}</h3>
                          </Link>
                          <p className="text-lg font-bold text-foreground mb-4">PKR {product.price.toLocaleString()}</p>
                          <button 
                            onClick={() => {
                              addToCart(product);
                              showToast(`Added to cart`, "success");
                            }}
                            className="w-full btn-outline-gold py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2"
                          >
                            <ShoppingBag size={14} /> Add to Cart
                          </button>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    <tr>
                      <td className="p-4 border border-white/10 font-medium text-muted-foreground">Rating</td>
                      {items.map((p: any) => <td key={p.id} className="p-4 border border-white/10 text-foreground">{p.rating} / 5.0</td>)}
                    </tr>
                    <tr>
                      <td className="p-4 border border-white/10 font-medium text-muted-foreground">Movement</td>
                      {items.map((p: any) => <td key={p.id} className="p-4 border border-white/10 text-foreground">{p.movement}</td>)}
                    </tr>
                    <tr>
                      <td className="p-4 border border-white/10 font-medium text-muted-foreground">Case Size</td>
                      {items.map((p: any) => <td key={p.id} className="p-4 border border-white/10 text-foreground">{p.caseSize}</td>)}
                    </tr>
                    <tr>
                      <td className="p-4 border border-white/10 font-medium text-muted-foreground">Case Material</td>
                      {items.map((p: any) => <td key={p.id} className="p-4 border border-white/10 text-foreground">{p.caseMaterial}</td>)}
                    </tr>
                    <tr>
                      <td className="p-4 border border-white/10 font-medium text-muted-foreground">Strap Material</td>
                      {items.map((p: any) => <td key={p.id} className="p-4 border border-white/10 text-foreground">{p.strapMaterial}</td>)}
                    </tr>
                    <tr>
                      <td className="p-4 border border-white/10 font-medium text-muted-foreground">Water Resistance</td>
                      {items.map((p: any) => <td key={p.id} className="p-4 border border-white/10 text-foreground">{p.waterResistance}</td>)}
                    </tr>
                    <tr>
                      <td className="p-4 border border-white/10 font-medium text-muted-foreground">Warranty</td>
                      {items.map((p: any) => <td key={p.id} className="p-4 border border-white/10 text-foreground">{p.warranty}</td>)}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Compare;
