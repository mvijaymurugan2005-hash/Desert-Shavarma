"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Clock, Flame, Leaf, ShieldCheck, Sparkles } from "lucide-react";
import { assetUrl } from "@/lib/assets";

const PILLARS = [
  {
    icon: Flame,
    title: "Vertical Flame Mastery",
    description:
      "Every shawarma stack is hand-layered daily and slow-roasted on open vertical flames for crisp caramelized edges and succulent centers.",
  },
  {
    icon: Sparkles,
    title: "24-Hour Desert Spice Blend",
    description:
      "Whole roasted cardamom, saffron threads, sumac, and smoked paprika ground in-house each morning for unmistakable depth.",
  },
  {
    icon: ShieldCheck,
    title: "100% Fresh Halal Poultry",
    description:
      "Never frozen. Sourced daily from certified farms, chilled naturally, and marinated to order in our temperature-controlled kitchen.",
  },
  {
    icon: Clock,
    title: "Crafted to Order",
    description:
      "Brioche buns toasted in clarified butter, fries double-cooked for lasting crunch, and garlic toum whipped fresh every two hours.",
  },
];

const QUALITY_METRICS = [
  { value: "100%", label: "Fresh Never-Frozen Chicken" },
  { value: "14", label: "Signature Whole Spices" },
  { value: "0%", label: "Artificial Preservatives" },
  { value: "20m", label: "Average Hot Delivery" },
];

export default function WhyChooseSection() {
  return (
    <>
      {/* Why Choose Desert Shavarma */}
      <section className="relative py-24 sm:py-32 bg-[#120D0A] border-t border-[#D4A853]/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="text-[11px] uppercase tracking-[0.38em] text-[#D4A853] mb-4">
                The Standard
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white uppercase tracking-[0.04em]">
                Why Choose Desert Shawarma
              </h2>
            </div>
            <p className="text-sm text-[#F5EBDD]/65 max-w-md leading-relaxed">
              We reimagined beloved street classics through the lens of modern
              luxury hospitality — obsessive sourcing, bold spices, and zero
              compromises.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className="p-8 bg-[#090909] border border-white/10 hover:border-[#D4A853]/50 transition-colors duration-400"
                >
                  <div className="w-12 h-12 border border-[#D4A853]/40 bg-[#24160F]/60 flex items-center justify-center mb-6">
                    <Icon className="w-5 h-5 text-[#D4A853]" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-white mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F5EBDD]/65 leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Food Quality & Freshness Editorial Split */}
      <section
        id="craft"
        className="relative py-24 sm:py-32 bg-[#090909] border-t border-white/5"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Editorial Photograph */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-6 relative"
            >
              <div className="relative aspect-[4/5] overflow-hidden border border-[#D4A853]/30">
                <img
                  src={assetUrl("/images/craft-spit.jpg")}
                  alt="Artisan flame-roasted shawarma craftsmanship"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 p-6 bg-[#090909]/85 backdrop-blur-md border border-[#D4A853]/30">
                  <div className="flex items-center gap-3 text-[#D4A853] mb-2">
                    <Award className="w-4 h-4" />
                    <span className="text-[10px] uppercase tracking-[0.3em] font-semibold">
                      Kitchen Guarantee
                    </span>
                  </div>
                  <p className="font-serif text-xl text-white">
                    &ldquo;Every sauce is emulsified fresh in-house. Every slice
                    is carved hot off the flame.&rdquo;
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Editorial Copy */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2 text-[#D4A853] mb-4">
                <Leaf className="w-4 h-4" />
                <span className="text-[11px] uppercase tracking-[0.38em]">
                  Quality &amp; Freshness
                </span>
              </div>

              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-white uppercase tracking-[0.03em] leading-[1.08]">
                Obsessive Ingredients.{" "}
                <span className="text-[#D4A853]">Unforgettable Aroma.</span>
              </h2>

              <p className="mt-6 text-sm sm:text-base text-[#F5EBDD]/75 leading-relaxed">
                At DESERT SHAWARMA, luxury begins long before the first flame is
                lit. Our culinary team inspects every batch of farm-fresh
                poultry, presses raw garlic for our cloud-light toum, and bakes
                brioche buns to a delicate golden sheen.
              </p>

              <p className="mt-4 text-sm sm:text-base text-[#F5EBDD]/65 leading-relaxed">
                From the crackle of our double-breaded Chicken Popcorn to the
                saffron-tahini finish of the Special Desert Burger, every dish
                is plated with precision and sealed in thermal-matte packaging
                so it arrives as vibrant as it leaves the pass.
              </p>

              <div className="mt-10 grid grid-cols-2 gap-6 pt-8 border-t border-white/10">
                {QUALITY_METRICS.map((m) => (
                  <div
                    key={m.label}
                    className="p-5 bg-[#120F0D] border border-white/8"
                  >
                    <p className="font-serif text-3xl sm:text-4xl text-[#D4A853] font-semibold">
                      {m.value}
                    </p>
                    <p className="mt-1.5 text-[11px] uppercase tracking-[0.2em] text-[#F5EBDD]/65">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
