"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart, Instagram } from "lucide-react";
import { GALLERY_IMAGES } from "@/data/seed";
import { assetUrl } from "@/lib/assets";

const INSTAGRAM_URL =
  "https://www.instagram.com/desertshawarma_tvm?knvt=NGcwbWxpcml1ODB6";

export default function InstagramGallery() {
  return (
    <section className="relative py-24 sm:py-32 bg-[#090909] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white mb-4 shadow-[0_6px_22px_rgba(221,42,123,0.35)] hover:brightness-110 transition-all"
            >
              <Instagram className="w-4 h-4" />
              <span className="text-[11px] font-bold uppercase tracking-[0.24em]">
                @desertshawarma_tvm
              </span>
            </a>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-white uppercase tracking-[0.04em]">
              From The Pass
            </h2>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:brightness-110 text-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.22em] shadow-[0_8px_26px_rgba(221,42,123,0.35)] transition-all duration-300 self-start md:self-auto"
          >
            <Instagram className="w-4 h-4" />
            Follow @desertshawarma_tvm
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {GALLERY_IMAGES.map((img, idx) => (
            <motion.a
              key={img.id}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group relative aspect-square overflow-hidden bg-[#12100E] border border-white/10"
            >
              <img
                src={assetUrl(img.src)}
                alt={img.caption}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#090909]/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center">
                <div className="inline-flex items-center gap-1.5 text-[#D4A853] text-xs font-semibold mb-2">
                  <Heart className="w-3.5 h-3.5 fill-[#D4A853]" />
                  <span>{img.likes}</span>
                </div>
                <p className="text-[11px] text-[#F5EBDD] leading-snug">
                  {img.caption}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
