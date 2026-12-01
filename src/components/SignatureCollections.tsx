"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ProductCategory } from "@/types";
import { assetUrl } from "@/lib/assets";

interface SignatureCollectionsProps {
  onSelectCategory: (category: ProductCategory) => void;
}

const COLLECTIONS: {
  category: ProductCategory;
  number: string;
  tagline: string;
  image: string;
}[] = [
  {
    category: "Burgers",
    number: "01",
    tagline: "Brioche-cradled crispy chicken & saffron-tahini glazes",
    image: "/images/burger-double.jpg",
  },
  {
    category: "Shawarma",
    number: "02",
    tagline: "24-hour marinated vertical flame-carved artisan wraps",
    image: "/images/collection-shawarma.jpg",
  },
  {
    category: "French Fries",
    number: "03",
    tagline: "Hand-cut golden fries, smoked peri-peri & molten cheddar",
    image: "/images/fries-cheese.jpg",
  },
  {
    category: "Chicken Popcorn",
    number: "04",
    tagline: "Double-dredged shatteringly crisp golden chicken bites",
    image: "/images/popcorn-classic.jpg",
  },
];

export default function SignatureCollections({
  onSelectCategory,
}: SignatureCollectionsProps) {
  const handlePick = (category: ProductCategory) => {
    onSelectCategory(category);
    const el = document.getElementById("menu");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="collections"
      className="relative py-24 sm:py-32 bg-[#090909] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[11px] uppercase tracking-[0.38em] text-[#D4A853] mb-4">
              Curated Chapters
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white uppercase tracking-[0.04em]">
              Signature Collections
            </h2>
          </div>
          <p className="text-sm text-[#F5EBDD]/65 max-w-md leading-relaxed">
            Four distinct expressions of flame, spice, and crunch — meticulously
            engineered for unmistakable depth of flavor.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COLLECTIONS.map((col, index) => (
            <motion.button
              key={col.category}
              type="button"
              onClick={() => handlePick(col.category)}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, delay: index * 0.08 }}
              className="group relative text-left overflow-hidden bg-[#12100E] border border-white/10 hover:border-[#D4A853]/60 transition-colors duration-500 cursor-pointer"
            >
              <div className="aspect-[3/4] w-full overflow-hidden relative">
                <img
                  src={assetUrl(col.image)}
                  alt={col.category}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/45 to-transparent" />

                <div className="absolute top-5 left-5 flex items-center justify-between right-5">
                  <span className="font-serif text-sm tracking-[0.25em] text-[#D4A853]">
                    {col.number}
                  </span>
                  <span className="w-9 h-9 rounded-full border border-white/20 group-hover:border-[#D4A853] group-hover:bg-[#D4A853] flex items-center justify-center text-white group-hover:text-[#090909] transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white uppercase tracking-[0.06em] group-hover:text-[#D4A853] transition-colors">
                    {col.category}
                  </h3>
                  <p className="mt-2 text-xs text-[#F5EBDD]/70 leading-relaxed">
                    {col.tagline}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
