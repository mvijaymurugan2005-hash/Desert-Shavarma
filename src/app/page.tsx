"use client";

import React, { useState } from "react";
import BestsellersSection from "@/components/BestsellersSection";
import CartDrawer from "@/components/CartDrawer";
import CheckoutModal from "@/components/CheckoutModal";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import InstagramGallery from "@/components/InstagramGallery";
import LocationSection from "@/components/LocationSection";
import MenuSection from "@/components/MenuSection";
import Navbar from "@/components/Navbar";
import OffersSection from "@/components/OffersSection";
import SignatureCollections from "@/components/SignatureCollections";
import TestimonialsSection from "@/components/TestimonialsSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import { ProductCategory } from "@/types";

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProductCategory>(
    "All"
  );

  return (
    <main className="min-h-screen bg-[#090909] text-[#F5EBDD]">
      <Navbar />
      <Hero />
      <SignatureCollections
        onSelectCategory={(cat) => setActiveCategory(cat)}
      />
      <MenuSection
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
      <BestsellersSection />
      <OffersSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <InstagramGallery />
      <LocationSection />
      <Footer />

      <CartDrawer />
      <CheckoutModal />
      <FloatingWhatsApp />
    </main>
  );
}
