"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { assetUrl } from "@/lib/assets";

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setCartOpen,
    setCheckoutOpen,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
  } = useStore();

  const deliveryFee = cartSubtotal > 0 ? (cartSubtotal >= 400 ? 0 : 30) : 0;
  const total = cartSubtotal + deliveryFee;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#0E0C0A] border-l border-[#D4A853]/25 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-[#D4A853]" />
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-white tracking-wide">
                    Your Order Bag
                  </h2>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#D4A853]/80">
                    Desert Shawarma · Taste of Oasis
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
                className="p-2 text-[#F5EBDD]/60 hover:text-[#D4A853] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <div className="w-16 h-16 border border-[#D4A853]/30 flex items-center justify-center mb-5 bg-[#24160F]/40">
                    <ShoppingBag className="w-7 h-7 text-[#D4A853]/70" />
                  </div>
                  <p className="font-serif text-2xl text-white">
                    Your bag is empty
                  </p>
                  <p className="mt-2 text-xs text-[#F5EBDD]/55 max-w-xs leading-relaxed">
                    Explore our signature burgers, flame-carved shawarma, and
                    golden fries to begin your order.
                  </p>
                  <button
                    type="button"
                    onClick={() => setCartOpen(false)}
                    className="mt-6 border border-[#D4A853] text-[#D4A853] hover:bg-[#D4A853] hover:text-[#090909] px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] transition-colors cursor-pointer"
                  >
                    Explore Menu
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-3.5 bg-[#15120F] border border-white/8"
                  >
                    <img
                      src={assetUrl(item.image_url)}
                      alt={item.name}
                      className="w-20 h-20 object-cover shrink-0 border border-white/10"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.22em] text-[#D4A853]/75">
                            {item.category}
                          </p>
                          <h3 className="font-serif text-lg text-white leading-tight truncate">
                            {item.name}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#F5EBDD]/40 hover:text-red-400 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-white/15 bg-[#090909]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            aria-label="Decrease quantity"
                            className="p-1.5 text-[#F5EBDD]/75 hover:text-[#D4A853] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-semibold text-white">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            aria-label="Increase quantity"
                            className="p-1.5 text-[#F5EBDD]/75 hover:text-[#D4A853] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-serif text-xl text-[#D4A853] font-semibold">
                          ₹{Math.round(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-[#090909] space-y-4">
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-[#F5EBDD]/70">
                    <span>Subtotal</span>
                    <span>₹{Math.round(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#F5EBDD]/70">
                    <span>
                      Delivery{" "}
                      {deliveryFee === 0 && (
                        <span className="text-[#D4A853]">(Complimentary)</span>
                      )}
                    </span>
                    <span>
                      {deliveryFee === 0 ? "FREE" : `₹${Math.round(deliveryFee)}`}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-white/10 flex justify-between items-baseline">
                    <span className="uppercase tracking-[0.22em] text-white font-semibold">
                      Total
                    </span>
                    <span className="font-serif text-3xl text-[#D4A853] font-semibold">
                      ₹{Math.round(total)}
                    </span>
                  </div>
                </div>

                {cartSubtotal < 400 && (
                  <p className="text-[11px] text-[#D4A853]/80 text-center">
                    Add ₹{Math.round(400 - cartSubtotal)} more for complimentary
                    express delivery.
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setCartOpen(false);
                    setCheckoutOpen(true);
                  }}
                  className="w-full bg-[#D4A853] hover:bg-[#E5BC6E] text-[#090909] py-4 text-xs font-bold uppercase tracking-[0.25em] transition-colors cursor-pointer"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
