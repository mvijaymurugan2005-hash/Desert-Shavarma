"use client";

import React from "react";
import { motion } from "framer-motion";
import { Crown, Plus } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { assetUrl } from "@/lib/assets";

export default function BestsellersSection() {
  const { products, addToCart } = useStore();
  const bestsellers = products.filter((p) => p.is_bestseller).slice(0, 4);

  return (
    <section
      id="bestsellers"
      className="relative py-24 sm:py-32 bg-[#120D0A] border-t border-[#D4A853]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 text-[#D4A853] mb-4">
              <Crown className="w-4 h-4" />
              <span className="text-[11px] uppercase tracking-[0.38em]">
                Most Coveted
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white uppercase tracking-[0.04em]">
              Desert Bestsellers
            </h2>
          </div>
          <p className="text-sm text-[#F5EBDD]/65 max-w-md leading-relaxed">
            The signature dishes ordered night after night — celebrated for
            their unmistakable crunch, smoky flame-kissed depth, and golden
            finishes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {bestsellers.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group grid grid-cols-1 sm:grid-cols-12 bg-[#090909] border border-white/10 hover:border-[#D4A853]/60 transition-all duration-500 overflow-hidden"
            >
              <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto overflow-hidden">
                <img
                  src={assetUrl(item.image_url)}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <span className="absolute top-3 left-3 bg-[#090909]/85 border border-[#D4A853]/50 text-[#D4A853] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em]">
                  #0{idx + 1} Bestseller
                </span>
              </div>

              <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4A853]/85">
                    {item.category}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-white">
                    {item.name}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-[#F5EBDD]/65 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
                  <span className="font-serif text-3xl text-[#D4A853] font-semibold">
                    ₹{Math.round(item.price)}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      addToCart({
                        id: item.id,
                        name: item.name,
                        price: item.price,
                        image_url: item.image_url,
                        category: item.category,
                      })
                    }
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-[#D4A853] to-[#F97316] hover:brightness-110 text-[#090909] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.22em] transition-all cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add to Bag
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
