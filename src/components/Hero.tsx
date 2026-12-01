"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { assetUrl } from "@/lib/assets";

export default function Hero() {
  const { setCartOpen, cartCount, addToCart, products } = useStore();

  const handleOrderNow = () => {
    if (cartCount > 0) {
      setCartOpen(true);
      return;
    }
    const flagship = products.find((p) => p.id === "burger-desert") || products[0];
    if (flagship) {
      addToCart({
        id: flagship.id,
        name: flagship.name,
        price: flagship.price,
        image_url: flagship.image_url,
        category: flagship.category,
      });
    }
    setCartOpen(true);
  };

  return (
    <section className="relative min-h-screen w-full flex items-center overflow-hidden bg-[#090909]">
      {/* Full-bleed cinematic background photography */}
      <motion.div
        initial={{ scale: 1.08, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0"
      >
        <img
          src={assetUrl("/images/hero-feast.jpg")}
          alt="Desert Shavarma gourmet chicken burger and authentic shawarma feast"
          className="w-full h-full object-cover object-center"
        />
        {/* Luxury editorial dark vignette for legibility without muddy gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#090909] via-[#090909]/78 to-[#090909]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-[#090909]/40" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-20 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="inline-flex items-center gap-3 border border-[#D4A853]/40 bg-[#090909]/75 backdrop-blur-sm pl-2 pr-4 py-1.5 mb-8"
          >
            <img
              src={assetUrl("/images/logo.jpg")}
              alt="Desert Shawarma Logo"
              className="w-7 h-7 rounded-full object-contain bg-white p-0.5 border border-[#D4A853]/70"
            />
            <span className="text-[11px] uppercase tracking-[0.32em] text-[#D4A853] font-medium">
              DESERT SHAWARMA · TASTE OF OASIS
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl sm:text-6xl lg:text-[76px] font-semibold leading-[1.02] tracking-[0.02em] text-white uppercase"
          >
            Crave The Taste.{" "}
            <span className="block bg-gradient-to-r from-[#D4A853] via-[#F59E0B] to-[#F97316] bg-clip-text text-transparent mt-1">
              Experience The Desert.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.38 }}
            className="mt-7 text-base sm:text-lg text-[#F5EBDD]/85 font-light tracking-wide max-w-xl leading-relaxed"
          >
            Premium Burgers. Authentic Shawarma. Irresistible Bites.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.52 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#menu"
              className="group inline-flex items-center gap-3 bg-gradient-to-r from-[#D4A853] via-[#E88D2A] to-[#F97316] hover:brightness-110 text-[#090909] px-8 py-4 text-xs font-bold uppercase tracking-[0.24em] shadow-[0_8px_30px_rgba(249,115,22,0.28)] transition-all duration-300"
            >
              <span>Explore Menu</span>
              <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <button
              onClick={handleOrderNow}
              className="inline-flex items-center gap-3 border border-[#F97316]/75 hover:border-[#F97316] bg-[#090909]/65 hover:bg-[#F97316]/15 text-[#F5EBDD] px-8 py-4 text-xs font-semibold uppercase tracking-[0.24em] transition-all duration-300 cursor-pointer"
            >
              Order Now
            </button>
          </motion.div>

          {/* Luxury editorial metrics bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.72 }}
            className="mt-16 pt-8 border-t border-white/10 grid grid-cols-3 gap-6 max-w-lg"
          >
            <div>
              <p className="font-serif text-2xl sm:text-3xl text-[#D4A853]">
                24h
              </p>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#F5EBDD]/60 mt-1">
                Spice Marination
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl text-[#D4A853]">
                100%
              </p>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#F5EBDD]/60 mt-1">
                Fresh Halal Poultry
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl text-[#D4A853]">
                4.9★
              </p>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#F5EBDD]/60 mt-1">
                Guest Rating
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle scroll cue */}
      <div className="absolute bottom-8 right-8 hidden md:flex flex-col items-center gap-3 z-10">
        <span className="text-[10px] uppercase tracking-[0.35em] text-[#F5EBDD]/50 [writing-mode:vertical-rl]">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-[#D4A853] to-transparent" />
      </div>
    </section>
  );
}
