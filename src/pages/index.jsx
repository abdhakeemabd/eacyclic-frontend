import React from 'react';
import HomeBanner from '../component/home-banner';
import HomeProduct from '../component/home-product';
import SEO from '../component/SEO';
import { STORE_FAQS } from '../data/faqs';

export default function Home() {
  return (
    <main className="w-full bg-white">
      <SEO 
        title="Eacyclic – Official Online Shopping Store | Home, Lifestyle & Everyday Finds" 
        description="Eacyclic (eacyclic.com) is your neighbourhood online shopping store for thoughtful home decor, utilities, furniture, plants, and everyday essentials. Cash on Delivery & free delivery across Kerala & India." 
        keywords="Eacyclic, eacyclic.com, Eacyclic online shopping, Eacyclic store, home decor, utilities, appliances, Kerala, India"
        canonical="https://eacyclic.com/"
        pageType="WebPage"
        faqItems={STORE_FAQS}
      />

      {/* Hero Banner + Trust Features Strip (Screenshot 1) */}
      <HomeBanner />

      {/* Category Discovery + Curated Product Showcase (Screenshot 2 & 4) */}
      <HomeProduct />
    </main>
  );
}