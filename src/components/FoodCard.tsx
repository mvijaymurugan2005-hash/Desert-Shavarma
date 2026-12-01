"use client";

import React from "react";
import { motion } from "framer-motion";
import { Flame, Plus, Sparkles, Star } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { Product } from "@/types";
import { assetUrl } from "@/lib/assets";

interface FoodCardProps {
  product: Product;
  index?: number;
}

export default function FoodCard({ product, index = 0 }: FoodCardProps) {
  const { addToCart } = useStore();

  const handleAdd = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image_url: product.image_url,
      category: product.category,
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.3) }}
      className="group relative flex flex-col bg-[#110F0D] border border-white/10 hover:border-[#D4A853]/55 transition-all duration-500 overflow-hidden"
    >
      {/* Large Commercial Photograph */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#090909]">
        <img
          src={assetUrl(product.image_url)}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#110F0D] via-transparent to-[#090909]/30 opacity-85" />

        {/* Badges */}
        <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
          {product.is_bestseller && (
            <span className="inline-flex items-center gap-1 bg-gradient-to-r from-[#D4A853] to-[#F97316] text-[#090909] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em]">
              <Star className="w-3 h-3 fill-current" />
              Bestseller
            </span>
          )}
          {product.is_special && (
            <span className="inline-flex items-center gap-1 bg-[#24160F]/95 border border-[#F97316]/70 text-[#F97316] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em]">
              <Sparkles className="w-3 h-3" />
              Chef&apos;s Special
            </span>
          )}
        </div>

        {/* Spice tag */}
        {product.spice_level === "Spicy" && (
          <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 bg-[#090909]/85 backdrop-blur-sm border border-[#F97316]/50 text-[#F97316] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]">
            <Flame className="w-3 h-3 text-[#F97316]" />
            Spicy
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#D4A853]/80 mb-1.5">
              {product.category}
            </p>
            <h3 className="font-serif text-2xl font-semibold text-white tracking-[0.02em] leading-snug group-hover:text-[#F5EBDD] transition-colors">
              {product.name}
            </h3>
          </div>
          <div className="text-right shrink-0">
            <span className="font-serif text-2xl font-semibold text-[#D4A853]">
              ₹{Math.round(product.price)}
            </span>
          </div>
        </div>

        <p className="mt-3 text-xs sm:text-sm text-[#F5EBDD]/65 leading-relaxed line-clamp-2 flex-1">
          {product.description}
        </p>

        <div className="mt-6 pt-4 border-t border-white/8 flex items-center justify-between gap-3">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#F5EBDD]/40">
            {product.calories ? `${product.calories} kcal` : "Made Fresh"}
          </span>

          <button
            type="button"
            disabled={!product.is_available}
            onClick={handleAdd}
            className="inline-flex items-center gap-2 bg-[#24160F] hover:bg-gradient-to-r hover:from-[#D4A853] hover:to-[#F97316] border border-[#F97316]/50 hover:border-[#F97316] text-[#F5EBDD] hover:text-[#090909] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] transition-all duration-300 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{product.is_available ? "Add to Cart" : "Sold Out"}</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
