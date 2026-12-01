"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { assetUrl } from "@/lib/assets";

const NAV_LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "Bestsellers", href: "#bestsellers" },
  { label: "Combos", href: "#offers" },
  { label: "Craft", href: "#craft" },
  { label: "Contact", href: "#location" },
];

export default function Navbar() {
  const { cartCount, setCartOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#090909]/92 backdrop-blur-md border-b border-[#D4A853]/15 py-3.5"
            : "bg-gradient-to-b from-[#090909]/90 via-[#090909]/50 to-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
          {/* Brand Mark */}
          <Link href="/" className="group flex items-center gap-3 shrink-0">
            <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#D4A853]/75 bg-white p-0.5 shadow-[0_0_20px_rgba(212,168,83,0.2)] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#D4A853] shrink-0">
              <img
                src={assetUrl("/images/logo.jpg")}
                alt="Desert Shawarma - Taste of Oasis Logo"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-base xl:text-lg font-semibold tracking-[0.14em] text-white leading-none whitespace-nowrap">
                DESERT SHAWARMA
              </span>
              <span className="text-[9px] uppercase tracking-[0.28em] text-[#D4A853]/90 mt-1 whitespace-nowrap">
                Taste of Oasis
              </span>
            </div>
          </Link>

          {/* Right Group: Nav shifted toward right + Order button */}
          <div className="flex items-center gap-6 lg:gap-9 ml-auto">
            <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#F5EBDD]/85 hover:text-[#D4A853] transition-colors duration-300 whitespace-nowrap leading-none py-1"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => setCartOpen(true)}
                aria-label="Open shopping bag"
                className="relative inline-flex items-center gap-2.5 bg-gradient-to-r from-[#D4A853] to-[#F97316] hover:brightness-110 text-[#090909] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] shadow-[0_6px_22px_rgba(249,115,22,0.25)] transition-all duration-300 cursor-pointer whitespace-nowrap"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">Order</span>
                {cartCount > 0 && (
                  <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#090909] text-[#D4A853] text-[11px] font-bold">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden p-2 text-[#F5EBDD] hover:text-[#D4A853] transition-colors cursor-pointer"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#090909]/95 backdrop-blur-xl lg:hidden flex flex-col justify-between p-8"
          >
            <div className="flex items-center justify-between border-b border-[#D4A853]/20 pb-6">
              <div className="flex items-center gap-3">
                <img
                  src={assetUrl("/images/logo.jpg")}
                  alt="Desert Shawarma Logo"
                  className="w-10 h-10 rounded-full object-contain bg-white p-0.5 border border-[#D4A853]"
                />
                <div>
                  <span className="block font-serif text-lg tracking-[0.2em] text-white leading-none">
                    DESERT SHAWARMA
                  </span>
                  <span className="block text-[9px] uppercase tracking-[0.32em] text-[#D4A853] mt-1">
                    Taste of Oasis
                  </span>
                </div>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 text-[#D4A853]"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col gap-6 my-auto">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="font-serif text-3xl tracking-[0.12em] text-[#F5EBDD] hover:text-[#D4A853] transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="text-xs uppercase tracking-[0.25em] text-[#F5EBDD]/50">
              Open Daily · 11:00 AM – 02:00 AM
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
