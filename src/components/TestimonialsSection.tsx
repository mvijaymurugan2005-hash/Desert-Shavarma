"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/seed";

export default function TestimonialsSection() {
  return (
    <section className="relative py-24 sm:py-32 bg-[#120D0A] border-t border-[#D4A853]/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-[11px] uppercase tracking-[0.38em] text-[#D4A853] mb-4">
            Guest Impressions
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white uppercase tracking-[0.04em]">
            Voices of the Desert
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="flex flex-col justify-between p-8 bg-[#090909] border border-white/10 hover:border-[#D4A853]/45 transition-colors duration-400"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 text-[#D4A853] fill-[#D4A853]"
                      />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[#D4A853]/30" />
                </div>

                <p className="font-serif text-xl sm:text-2xl text-[#F5EBDD] leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-sm font-semibold text-white tracking-wide">
                  {t.name}
                </p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4A853]/80 mt-1">
                  {t.role} · {t.dish}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
