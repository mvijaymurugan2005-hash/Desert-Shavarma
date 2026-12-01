"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { CATEGORIES } from "@/data/seed";
import { useStore } from "@/context/StoreContext";
import { ProductCategory } from "@/types";
import FoodCard from "./FoodCard";

interface MenuSectionProps {
  activeCategory: "All" | ProductCategory;
  onCategoryChange: (cat: "All" | ProductCategory) => void;
}

export default function MenuSection({
  activeCategory,
  onCategoryChange,
}: MenuSectionProps) {
  const { products } = useStore();
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchesCat =
        activeCategory === "All" || item.category === activeCategory;
      const matchesQuery =
        query.trim() === "" ||
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [products, activeCategory, query]);

  return (
    <section
      id="menu"
      className="relative py-24 sm:py-32 bg-[#090909] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-[11px] uppercase tracking-[0.38em] text-[#D4A853] mb-4">
            The Culinary Collection
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white uppercase tracking-[0.04em]">
            Signature Food Menu
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#F5EBDD]/65 leading-relaxed">
            Every creation is crafted to order — from blistered saj shawarma
            carved off the vertical flame to double-dredged golden chicken
            burgers.
          </p>
        </div>

        {/* Filter Bar + Search */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-12 pb-6 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-2">
            {(["All", ...CATEGORIES] as const).map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onCategoryChange(cat)}
                  className={`px-5 py-2.5 text-xs uppercase tracking-[0.22em] transition-all duration-300 cursor-pointer border ${
                    active
                      ? "bg-gradient-to-r from-[#D4A853] to-[#F97316] text-[#090909] border-[#F97316] font-bold"
                      : "bg-transparent text-[#F5EBDD]/75 border-white/10 hover:border-[#F97316]/60 hover:text-[#F97316]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#D4A853]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search burgers, shawarma..."
              className="w-full bg-[#12100E] border border-white/12 focus:border-[#D4A853] text-sm text-[#F5EBDD] placeholder:text-[#F5EBDD]/35 pl-10 pr-4 py-2.5 outline-none transition-colors"
            />
          </div>
        </div>

        {/* Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product, i) => (
              <FoodCard key={product.id} product={product} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-white/10 bg-[#110F0D]">
            <p className="font-serif text-2xl text-white">
              No dishes matched your search.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                onCategoryChange("All");
              }}
              className="mt-4 text-xs uppercase tracking-[0.25em] text-[#D4A853] underline underline-offset-4 cursor-pointer"
            >
              Reset Menu Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
