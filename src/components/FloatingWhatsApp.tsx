"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, MessageCircle } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919361542052";

export default function FloatingWhatsApp() {
  const { toastMessage, cart, cartSubtotal } = useStore();

  const quickMessage =
    cart.length > 0
      ? `Hello DESERT SHAWARMA (Taste of Oasis)! I'd like to order:\n${cart
          .map((i) => `• ${i.quantity}x ${i.name}`)
          .join("\n")}\nTotal: ₹${Math.round(cartSubtotal)}`
      : "Hello DESERT SHAWARMA (Taste of Oasis)! I would like to place an order.";

  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    quickMessage
  )}`;

  return (
    <>
      {/* Subtle Luxury Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed bottom-24 right-5 sm:right-8 z-40 flex items-center gap-3 bg-[#14100D] border border-[#D4A853]/60 px-5 py-3 shadow-2xl"
          >
            <span className="w-5 h-5 rounded-full bg-[#D4A853] text-[#090909] flex items-center justify-center">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </span>
            <span className="text-xs tracking-wide text-[#F5EBDD]">
              {toastMessage}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Order Pill */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order on WhatsApp"
        className="fixed bottom-6 right-5 sm:right-8 z-40 group inline-flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] border border-[#25D366] text-white px-5 py-3.5 shadow-[0_10px_30px_rgba(37,211,102,0.35)] hover:shadow-[0_12px_36px_rgba(37,211,102,0.5)] transition-all duration-300"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
        </span>
        <MessageCircle className="w-4 h-4 fill-white/15" />
        <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
          WhatsApp Order
        </span>
      </a>
    </>
  );
}
