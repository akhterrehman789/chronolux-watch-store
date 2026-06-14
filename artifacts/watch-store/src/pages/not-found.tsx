import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { Link } from "wouter";
import { ArrowLeft, Watch } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      <main className="site-main flex-grow flex items-center justify-center">
        <div className="container mx-auto px-4 py-20">
          <div className="luxury-surface mx-auto max-w-2xl p-8 sm:p-12 text-center">
            <div className="premium-icon mx-auto mb-7"><Watch size={30} /></div>
            <p className="section-eyebrow mb-4">Lost in time</p>
            <h1 className="premium-page-title text-5xl sm:text-7xl mb-5">404</h1>
            <p className="text-lg text-foreground mb-3">This page is no longer in the collection.</p>
            <p className="text-muted-foreground mb-8">Return to the storefront and continue exploring curated timepieces.</p>
            <Link href="/" className="btn-gold inline-flex items-center justify-center gap-2 px-7 py-3">
              <ArrowLeft size={17} /> Return Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
