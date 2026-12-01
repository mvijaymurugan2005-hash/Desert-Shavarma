"use client";

import React from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919361542052";

const GOOGLE_MAPS_URL =
  "https://www.google.co.in/maps/place/DESERT+SHAWARMA%F0%9F%A5%99/@12.2361463,79.0712619,17z/data=!4m6!3m5!1s0x3bacc08ea0f0ade5:0x7d07acb6aa23f8f3!8m2!3d12.2361055!4d79.0713557!16s%2Fg%2F11l6tm7hq2";

const GOOGLE_MAPS_EMBED =
  "https://maps.google.com/maps?q=12.2361055,79.0713557&z=17&output=embed";

export default function LocationSection() {
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hello DESERT SHAWARMA (Taste of Oasis)! I would like to place an order."
  )}`;

  return (
    <section
      id="location"
      className="relative py-24 sm:py-32 bg-[#120D0A] border-t border-[#D4A853]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-10 bg-[#090909] border border-white/10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.38em] text-[#D4A853] mb-4">
                Flagship Lounge
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-white uppercase tracking-[0.04em]">
                Location &amp; Contact
              </h2>
              <p className="mt-4 text-sm text-[#F5EBDD]/65 leading-relaxed">
                Dine in our obsidian-and-gold flagship lounge or enjoy express
                thermal-sealed delivery straight to your door.
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#D4A853] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-[#D4A853]">
                      Address
                    </p>
                    <p className="text-sm text-[#F5EBDD] mt-1">
                      DESERT SHAWARMA, Tiruvannamalai, Tamil Nadu
                    </p>
                    <a
                      href={GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-[11px] uppercase tracking-[0.2em] text-[#D4A853] hover:underline mt-1.5"
                    >
                      View on Google Maps →
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-[#D4A853] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-[#D4A853]">
                      Hours
                    </p>
                    <p className="text-sm text-[#F5EBDD] mt-1">
                      Daily · 11:00 AM – 02:00 AM (Late-Night Kitchen)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#D4A853] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-[#D4A853]">
                      Call &amp; WhatsApp Orders
                    </p>
                    <a
                      href="tel:+919361542052"
                      className="inline-block text-sm text-[#F5EBDD] hover:text-[#D4A853] transition-colors mt-1 font-medium tracking-wide"
                    >
                      +91 93615 42052
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[#D4A853] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-[#D4A853]">
                      Private Events &amp; Catering
                    </p>
                    <p className="text-sm text-[#F5EBDD] mt-1">
                      concierge@desertshawarma.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/10">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1EBE5D] text-white px-6 py-4 text-xs font-bold uppercase tracking-[0.24em] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Order Directly on WhatsApp
              </a>
            </div>
          </div>

          {/* Interactive Google Map Card */}
          <div className="lg:col-span-7 relative min-h-[420px] bg-[#090909] border border-[#D4A853]/25 overflow-hidden flex flex-col">
            <div className="p-4 sm:px-6 bg-[#0E0B09] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#D4A853]">
                <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
                Live Map · DESERT SHAWARMA
              </span>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center border border-[#D4A853]/60 hover:bg-[#D4A853] text-[#D4A853] hover:text-[#090909] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors"
              >
                Open in Google Maps
              </a>
            </div>

            <div className="relative flex-1 min-h-[360px]">
              <iframe
                title="DESERT SHAWARMA Location Map"
                src={GOOGLE_MAPS_EMBED}
                className="w-full h-full min-h-[360px] border-0 grayscale-[20%] contrast-[1.05]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
