import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Breadcrumb from '@/components/common/Breadcrumb';

const PolicyPage = ({ title, lastUpdated, children }: { title: string, lastUpdated: string, children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      
      <main className="flex-grow pt-[104px]">
        <div className="container mx-auto px-4 py-12 max-w-4xl">
          <Breadcrumb items={[{ label: title }]} />
          
          <h1 className="text-3xl md:text-5xl font-display font-medium text-foreground mb-4">{title}</h1>
          <p className="text-muted-foreground mb-12 pb-8 border-b border-border text-sm">Last Updated: {lastUpdated}</p>

          <div className="prose prose-invert max-w-none prose-headings:font-display prose-headings:font-medium prose-a:text-gold hover:prose-a:text-gold-light">
            {children}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export const ShippingPolicy = () => (
  <PolicyPage title="Shipping Policy" lastUpdated="January 1, 2025">
    <h3>Domestic Shipping (Pakistan)</h3>
    <p>We provide secure, fully insured delivery for all orders across Pakistan. Standard shipping is complimentary on orders over PKR 5,000. Orders typically arrive within 3-5 business days.</p>
    <h3>International Shipping</h3>
    <p>ChronoLux ships globally to over 50 countries using DHL Express and FedEx. International shipping rates vary by destination and will be calculated at checkout. Please note that international shipments may be subject to customs duties and taxes, which are the responsibility of the recipient.</p>
    <h3>Order Processing</h3>
    <p>Orders are processed Monday through Friday, excluding public holidays. Orders placed before 1:00 PM PKT are typically processed the same day.</p>
    <h3>Tracking Your Order</h3>
    <p>Once your order has been dispatched, you will receive a confirmation email containing your tracking number and a link to trace the delivery progress.</p>
  </PolicyPage>
);

export const ReturnPolicy = () => (
  <PolicyPage title="Return Policy" lastUpdated="January 1, 2025">
    <h3>14-Day Return Window</h3>
    <p>We accept returns for unworn, unused watches within 14 days of the delivery date. The timepiece must be in its original condition, with all protective plastics, tags, box, and paperwork intact.</p>
    <h3>How to Initiate a Return</h3>
    <p>To initiate a return, please contact our concierge team at support@chronolux.com with your order number. We will provide you with a return authorization number and a secure shipping label.</p>
    <h3>Refunds</h3>
    <p>Once we receive and inspect the returned item, a refund will be issued to the original payment method within 5-7 business days. Please note that shipping costs are non-refundable.</p>
  </PolicyPage>
);

export const WarrantyPolicy = () => (
  <PolicyPage title="Warranty Policy" lastUpdated="January 1, 2025">
    <h3>International Manufacturer Warranty</h3>
    <p>As an authorized retailer, all new watches purchased from ChronoLux come with the full international manufacturer's warranty, which typically ranges from 2 to 5 years depending on the brand.</p>
    <h3>What is Covered</h3>
    <p>The warranty covers manufacturing defects and movement issues under normal use. It ensures that your timepiece meets the manufacturer's strict standards for reliability and accuracy.</p>
    <h3>What is Not Covered</h3>
    <p>The warranty does not cover:
      <ul>
        <li>Normal wear and tear (e.g., scratched crystals, worn straps)</li>
        <li>Damage resulting from accidents, mishandling, or improper use</li>
        <li>Water damage caused by failure to secure crowns/pushers or exceeding depth ratings</li>
        <li>Unauthorized repairs or modifications</li>
      </ul>
    </p>
  </PolicyPage>
);

export const PrivacyPolicy = () => (
  <PolicyPage title="Privacy Policy" lastUpdated="January 1, 2025">
    <h3>Data Collection</h3>
    <p>We collect personal information necessary to process your orders, provide customer support, and enhance your shopping experience. This includes your name, email address, shipping/billing address, and payment details.</p>
    <h3>How We Use Your Data</h3>
    <p>Your information is used strictly for order fulfillment, communication regarding your purchases, and, if you opt-in, sending you marketing communications about new arrivals and exclusive offers.</p>
    <h3>Data Security</h3>
    <p>We implement industry-standard encryption and security protocols to protect your personal and payment information. We do not sell, rent, or share your personal data with third parties for their marketing purposes.</p>
  </PolicyPage>
);

export const TermsConditions = () => (
  <PolicyPage title="Terms & Conditions" lastUpdated="January 1, 2025">
    <h3>Acceptance of Terms</h3>
    <p>By accessing and using the ChronoLux website, you agree to comply with and be bound by these Terms & Conditions. If you do not agree, please refrain from using our services.</p>
    <h3>Pricing & Availability</h3>
    <p>All prices are subject to change without notice. While we strive for accuracy, errors in pricing or availability may occur. ChronoLux reserves the right to cancel any orders resulting from such errors.</p>
    <h3>Intellectual Property</h3>
    <p>All content on this site, including images, text, logos, and graphics, is the property of ChronoLux or its content suppliers and is protected by copyright laws.</p>
  </PolicyPage>
);

export const AuthenticityGuarantee = () => (
  <PolicyPage title="Authenticity Guarantee" lastUpdated="January 1, 2025">
    <h3>100% Genuine Timepieces</h3>
    <p>ChronoLux guarantees the absolute authenticity of every watch we sell. We are an authorized retailer for all new watches listed on our platform.</p>
    <h3>Verification Process</h3>
    <p>Every timepiece is rigorously inspected by our certified watchmakers. Watches are delivered with their original manufacturer boxes, warranty cards, serial numbers, and all accompanying documentation.</p>
    <h3>Our Promise</h3>
    <p>If any watch purchased from ChronoLux is proven to be inauthentic, we will provide a full refund, including all shipping and verification costs. We have zero tolerance for counterfeit goods.</p>
  </PolicyPage>
);

export const PaymentPolicy = () => (
  <PolicyPage title="Payment Policy" lastUpdated="January 1, 2025">
    <h3>Accepted Methods</h3>
    <p>We accept major credit and debit cards (Visa, MasterCard), Cash on Delivery (COD) within Pakistan, Bank Transfers, and mobile wallets like JazzCash and Easypaisa.</p>
    <h3>Secure Transactions</h3>
    <p>All online transactions are encrypted using advanced SSL technology to ensure your payment details remain secure and confidential.</p>
    <h3>Verification</h3>
    <p>For high-value orders, we may require additional verification before processing the shipment to prevent fraudulent activity.</p>
  </PolicyPage>
);

export const CookiePolicy = () => (
  <PolicyPage title="Cookie Policy" lastUpdated="January 1, 2025">
    <h3>What Are Cookies?</h3>
    <p>Cookies are small text files stored on your device that help us improve your browsing experience by remembering your preferences and session information.</p>
    <h3>How We Use Them</h3>
    <p>We use essential cookies to keep items in your cart and maintain your login state. Analytics cookies help us understand how visitors interact with our site, enabling us to optimize performance and content.</p>
    <h3>Managing Cookies</h3>
    <p>You can adjust your browser settings to refuse cookies or alert you when they are being sent. However, disabling cookies may limit your ability to use certain features of the ChronoLux website.</p>
  </PolicyPage>
);
