"use client";

import React from "react";
import Link from "next/link";
import { Instagram, MessageCircle, ShieldCheck } from "lucide-react";
import { assetUrl } from "@/lib/assets";

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919361542052";

export default function Footer() {
  return (
    <footer className="bg-[#090909] border-t border-[#D4A853]/20 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#D4A853]/75 bg-white p-0.5">
                <img
                  src={assetUrl("/images/logo.jpg")}
                  alt="Desert Shawarma - Taste of Oasis Logo"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div>
                <span className="block font-serif text-2xl font-semibold tracking-[0.2em] text-white leading-none">
                  DESERT SHAWARMA
                </span>
                <span className="block text-[10px] uppercase tracking-[0.34em] text-[#D4A853] mt-1">
                  Taste of Oasis
                </span>
              </div>
            </div>
            <p className="text-sm text-[#F5EBDD]/60 max-w-sm leading-relaxed">
              Crave the Taste. Experience the Desert. Ultra-luxury gourmet
              chicken burgers, authentic flame-carved shawarma, and irresistible
              bites crafted daily.
            </p>
            <p className="mt-4 text-xs text-[#D4A853]/90 tracking-wider">
              Order Hotline:{" "}
              <a href="tel:+919361542052" className="hover:underline font-semibold">
                +91 93615 42052
              </a>
            </p>
          </div>

          {/* Menu Links */}
          <div className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#D4A853] mb-5">
              Explore
            </p>
            <ul className="space-y-3 text-sm text-[#F5EBDD]/70">
              <li>
                <a href="#collections" className="hover:text-[#D4A853] transition-colors">
                  Signature Collections
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#D4A853] transition-colors">
                  Full Food Menu
                </a>
              </li>
              <li>
                <a href="#bestsellers" className="hover:text-[#D4A853] transition-colors">
                  Bestsellers
                </a>
              </li>
              <li>
                <a href="#offers" className="hover:text-[#D4A853] transition-colors">
                  Special Combo Offers
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#D4A853] mb-5">
              Concierge &amp; Management
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] border border-[#25D366] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href="https://www.instagram.com/desertshawarma_tvm?knvt=NGcwbWxpcml1ODB6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:brightness-110 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-[0_6px_20px_rgba(221,42,123,0.3)] transition-all"
              >
                <Instagram className="w-4 h-4" />
                Instagram
              </a>
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 border border-[#D4A853]/35 hover:border-[#D4A853] px-4 py-2.5 text-xs uppercase tracking-[0.2em] text-[#D4A853] transition-colors"
              >
                <ShieldCheck className="w-4 h-4" />
                Admin Panel
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5EBDD]/45">
          <p>
            © {new Date().getFullYear()} DESERT SHAWARMA · Taste of Oasis. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.25em] text-[10px] text-[#D4A853]/70">
            Crafted with Flame · Served in Gold
          </p>
        </div>
      </div>
    </footer>
  );
}
