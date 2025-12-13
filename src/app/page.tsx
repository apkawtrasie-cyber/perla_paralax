'use client';

import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero-section';
import ProductSection from '@/components/sections/product-section';
import IngredientsSection from '@/components/sections/ingredients-section';
import NutritionSection from '@/components/sections/nutrition-section';
import ReviewsSection from '@/components/sections/reviews-section';
import FaqSection from '@/components/sections/faq-section';
import ContactSection from '@/components/sections/contact-section';
import CtaImageSection from '@/components/sections/cta-image-section';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <div className="bg-black">
          <ProductSection />
          <IngredientsSection />
          <NutritionSection />
          <ReviewsSection />
          <FaqSection />
          <CtaImageSection />
          <ContactSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
