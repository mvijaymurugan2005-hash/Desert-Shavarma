"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, MessageCircle, Store, Truck, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { OrderRecord } from "@/types";

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919361542052";

export default function CheckoutModal() {
  const {
    cart,
    cartSubtotal,
    isCheckoutOpen,
    setCheckoutOpen,
    placeOrder,
    clearCart,
  } = useStore();

  const [orderType, setOrderType] = useState<"delivery" | "pickup">("delivery");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const deliveryFee =
    orderType === "pickup" ? 0 : cartSubtotal >= 400 ? 0 : 30;
  const total = cartSubtotal + deliveryFee;

  const buildWhatsAppUrl = (order: OrderRecord) => {
    const lines = [
      `✨ *NEW ORDER — DESERT SHAWARMA (Taste of Oasis)* ✨`,
      `Order ID: #${order.id.slice(-6).toUpperCase()}`,
      `Type: ${order.order_type === "delivery" ? "Express Delivery" : "Lounge Pickup"}`,
      ``,
      `*Guest Details:*`,
      `Name: ${order.customer_name}`,
      `Phone: ${order.customer_phone}`,
      order.order_type === "delivery" ? `Address: ${order.delivery_address}` : "",
      order.notes ? `Notes: ${order.notes}` : "",
      ``,
      `*Order Items:*`,
      ...order.items.map(
        (i) => `• ${i.quantity}x ${i.name} — ₹${Math.round(i.price * i.quantity)}`
      ),
      ``,
      `Subtotal: ₹${Math.round(order.subtotal)}`,
      `Delivery: ${order.delivery_fee === 0 ? "FREE" : `₹${Math.round(order.delivery_fee)}`}`,
      `*Total: ₹${Math.round(order.total)}*`,
    ].filter(Boolean);

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  };

  const handleSubmit = async (
    e: React.FormEvent,
    openWhatsApp: boolean
  ) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    if (orderType === "delivery" && !address.trim()) return;

    setSubmitting(true);
    const order: OrderRecord = {
      id: `ds_${Date.now()}`,
      customer_name: name.trim(),
      customer_phone: phone.trim(),
      order_type: orderType,
      delivery_address:
        orderType === "delivery" ? address.trim() : "Flagship Lounge Pickup",
      notes: notes.trim(),
      items: cart,
      subtotal: cartSubtotal,
      delivery_fee: deliveryFee,
      total,
      status: "pending",
      created_at: new Date().toISOString(),
    };

    await placeOrder(order);
    clearCart();
    setConfirmedOrder(order);
    setSubmitting(false);

    if (openWhatsApp) {
      window.open(buildWhatsAppUrl(order), "_blank", "noopener,noreferrer");
    }
  };

  const handleClose = () => {
    setCheckoutOpen(false);
    setTimeout(() => {
      setConfirmedOrder(null);
    }, 300);
  };

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            className="relative w-full max-w-2xl bg-[#100D0B] border border-[#D4A853]/35 p-6 sm:p-8 my-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close checkout"
              className="absolute top-5 right-5 p-2 text-[#F5EBDD]/60 hover:text-[#D4A853] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {confirmedOrder ? (
              <div className="py-8 text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#D4A853]/15 border border-[#D4A853] flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-8 h-8 text-[#D4A853]" />
                </div>
                <p className="text-[11px] uppercase tracking-[0.35em] text-[#D4A853]">
                  Order Received
                </p>
                <h2 className="mt-2 font-serif text-4xl text-white">
                  Thank You, {confirmedOrder.customer_name}
                </h2>
                <p className="mt-3 text-sm text-[#F5EBDD]/70 max-w-md mx-auto">
                  Order #{confirmedOrder.id.slice(-6).toUpperCase()} for{" "}
                  <span className="text-[#D4A853] font-semibold">
                    ₹{Math.round(confirmedOrder.total)}
                  </span>{" "}
                  has been logged with our kitchen.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <a
                    href={buildWhatsAppUrl(confirmedOrder)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.22em] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send Order via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="border border-white/20 hover:border-[#D4A853] text-[#F5EBDD] px-6 py-3.5 text-xs uppercase tracking-[0.22em] transition-colors cursor-pointer"
                  >
                    Return to Menu
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={(e) => handleSubmit(e, true)}>
                <p className="text-[11px] uppercase tracking-[0.35em] text-[#D4A853]">
                  Express Checkout
                </p>
                <h2 className="mt-1 font-serif text-3xl sm:text-4xl text-white">
                  Complete Your Order
                </h2>

                {/* Fulfillment Toggle */}
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setOrderType("delivery")}
                    className={`flex items-center justify-center gap-2.5 py-3.5 border text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                      orderType === "delivery"
                        ? "bg-[#D4A853] text-[#090909] border-[#D4A853] font-bold"
                        : "bg-[#090909] text-[#F5EBDD]/70 border-white/15 hover:border-[#D4A853]/50"
                    }`}
                  >
                    <Truck className="w-4 h-4" />
                    Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderType("pickup")}
                    className={`flex items-center justify-center gap-2.5 py-3.5 border text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                      orderType === "pickup"
                        ? "bg-[#D4A853] text-[#090909] border-[#D4A853] font-bold"
                        : "bg-[#090909] text-[#F5EBDD]/70 border-white/15 hover:border-[#D4A853]/50"
                    }`}
                  >
                    <Store className="w-4 h-4" />
                    Lounge Pickup
                  </button>
                </div>

                {/* Form Fields */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.25em] text-[#D4A853] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Tariq Al-Mansoor"
                      className="w-full bg-[#090909] border border-white/15 focus:border-[#D4A853] px-4 py-3 text-sm text-white outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.25em] text-[#D4A853] mb-2">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 93615 42052"
                      className="w-full bg-[#090909] border border-white/15 focus:border-[#D4A853] px-4 py-3 text-sm text-white outline-none"
                    />
                  </div>
                </div>

                {orderType === "delivery" && (
                  <div className="mt-4">
                    <label className="block text-[10px] uppercase tracking-[0.25em] text-[#D4A853] mb-2">
                      Delivery Address *
                    </label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Building, Apartment, Street & Landmark"
                      className="w-full bg-[#090909] border border-white/15 focus:border-[#D4A853] px-4 py-3 text-sm text-white outline-none"
                    />
                  </div>
                )}

                <div className="mt-4">
                  <label className="block text-[10px] uppercase tracking-[0.25em] text-[#D4A853] mb-2">
                    Chef&apos;s Notes (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Extra garlic toum, no pickles, spice preference..."
                    className="w-full bg-[#090909] border border-white/15 focus:border-[#D4A853] px-4 py-3 text-sm text-white outline-none resize-none"
                  />
                </div>

                {/* Summary */}
                <div className="mt-6 p-4 bg-[#090909] border border-white/10 space-y-2 text-xs">
                  <div className="flex justify-between text-[#F5EBDD]/70">
                    <span>Items ({cart.reduce((a, b) => a + b.quantity, 0)})</span>
                    <span>₹{Math.round(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#F5EBDD]/70">
                    <span>Delivery Fee</span>
                    <span>
                      {deliveryFee === 0 ? "FREE" : `₹${Math.round(deliveryFee)}`}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-white/10 flex justify-between items-baseline">
                    <span className="uppercase tracking-[0.2em] text-white font-semibold">
                      Total Due
                    </span>
                    <span className="font-serif text-2xl text-[#D4A853] font-semibold">
                      ₹{Math.round(total)}
                    </span>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="submit"
                    disabled={submitting || cart.length === 0}
                    className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white py-4 px-5 text-xs font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Order via WhatsApp
                  </button>
                  <button
                    type="button"
                    disabled={submitting || cart.length === 0}
                    onClick={(e) => handleSubmit(e, false)}
                    className="inline-flex items-center justify-center gap-2 bg-[#24160F] hover:bg-[#332016] border border-[#D4A853]/50 text-[#F5EBDD] py-4 px-5 text-xs font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer disabled:opacity-50"
                  >
                    Confirm Direct Order
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
