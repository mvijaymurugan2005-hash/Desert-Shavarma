"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { assetUrl } from "@/lib/assets";

export default function OffersSection() {
  const { offers, addToCart, setCartOpen } = useStore();
  const activeOffers = offers.filter((o) => o.is_active);

  return (
    <section
      id="offers"
      className="relative py-24 sm:py-32 bg-[#090909] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-[11px] uppercase tracking-[0.38em] text-[#D4A853] mb-4">
            Exclusive Curations
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white uppercase tracking-[0.04em]">
            Special Combo Offers
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#F5EBDD]/65 leading-relaxed">
            Complete tasting boxes pairing our signature burgers, flame-carved
            shawarma, artisanal fries, and house dips at privileged pricing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {activeOffers.map((offer, idx) => {
            const savings = Math.max(0, offer.original_price - offer.offer_price);
            return (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group flex flex-col bg-[#120F0D] border border-[#D4A853]/25 hover:border-[#D4A853]/75 transition-all duration-500 overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={assetUrl(offer.image_url)}
                    alt={offer.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-106"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#120F0D] via-[#120F0D]/20 to-transparent" />
                  <span className="absolute top-4 left-4 bg-gradient-to-r from-[#D4A853] to-[#F97316] text-[#090909] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.24em]">
                    {offer.badge}
                  </span>
                  {savings > 0 && (
                    <span className="absolute top-4 right-4 bg-[#090909]/85 border border-[#D4A853]/40 text-[#D4A853] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]">
                      Save ₹{Math.round(savings)}
                    </span>
                  )}
                </div>

                <div className="p-7 flex flex-col flex-1">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4A853]/85">
                    {offer.subtitle}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-semibold text-white">
                    {offer.title}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-[#F5EBDD]/65 leading-relaxed">
                    {offer.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 flex-1">
                    {offer.items.map((line) => (
                      <li
                        key={line}
                        className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F5EBDD]/85"
                      >
                        <Check className="w-4 h-4 text-[#D4A853] shrink-0" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-6 border-t border-white/10 flex items-end justify-between gap-4">
                    <div>
                      <span className="block text-xs text-[#F5EBDD]/40 line-through">
                        ₹{Math.round(offer.original_price)}
                      </span>
                      <span className="font-serif text-3xl font-semibold text-[#D4A853]">
                        ₹{Math.round(offer.offer_price)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        addToCart({
                          id: offer.id,
                          name: offer.title,
                          price: offer.offer_price,
                          image_url: offer.image_url,
                          category: "Special Combo",
                          isCombo: true,
                        });
                        setCartOpen(true);
                      }}
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-[#D4A853] to-[#F97316] hover:brightness-110 text-[#090909] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.22em] transition-all cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      Order Combo
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
