"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Database,
  Edit3,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Lock,
  LogOut,
  Package,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { CATEGORIES } from "@/data/seed";
import { useStore } from "@/context/StoreContext";
import { seedSupabaseDatabase } from "@/lib/store";
import { isSupabaseConfigured } from "@/lib/supabase";
import { ComboOffer, OrderRecord, Product, ProductCategory } from "@/types";
import { assetUrl } from "@/lib/assets";

const PRESET_IMAGES = [
  "/images/burger-classic.jpg",
  "/images/burger-double.jpg",
  "/images/burger-cheese.jpg",
  "/images/burger-desert.jpg",
  "/images/shawarma-classic.jpg",
  "/images/shawarma-special.jpg",
  "/images/shawarma-cheese.jpg",
  "/images/shawarma-loaded.jpg",
  "/images/fries-classic.jpg",
  "/images/fries-periperi.jpg",
  "/images/fries-cheese.jpg",
  "/images/fries-loaded.jpg",
  "/images/popcorn-classic.jpg",
  "/images/popcorn-spicy.jpg",
  "/images/popcorn-crunchy.jpg",
  "/images/combo-feast.jpg",
];

type AdminTab = "products" | "offers" | "orders";

const EMPTY_PRODUCT: Product = {
  id: "",
  name: "",
  category: "Burgers",
  description: "",
  price: 120,
  image_url: "/images/burger-desert.jpg",
  is_bestseller: false,
  is_special: false,
  is_available: true,
  spice_level: "Mild",
  calories: 580,
};

const EMPTY_OFFER: ComboOffer = {
  id: "",
  title: "",
  subtitle: "SIGNATURE COMBO",
  description: "",
  items: ["1× Special Desert Burger", "1× Peri Peri Fries"],
  original_price: 380,
  offer_price: 310,
  badge: "LIMITED OFFER",
  image_url: "/images/combo-feast.jpg",
  is_active: true,
};

const ADMIN_USER = process.env.NEXT_PUBLIC_ADMIN_USER || "admin";
const ADMIN_PASS = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "desert@2026";
const AUTH_SESSION_KEY = "desert_shawarma_admin_auth_v1";

export default function AdminDashboardPage() {
  const {
    products,
    offers,
    orders,
    saveProduct,
    removeProduct,
    saveOffer,
    removeOffer,
    changeOrderStatus,
    toastMessage,
  } = useStore();

  const [isAuthed, setIsAuthed] = useState(false);
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(AUTH_SESSION_KEY) === "true") {
        setIsAuthed(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      loginUser.trim().toLowerCase() === ADMIN_USER.toLowerCase() &&
      loginPass === ADMIN_PASS
    ) {
      setIsAuthed(true);
      setLoginError(null);
      try {
        window.sessionStorage.setItem(AUTH_SESSION_KEY, "true");
      } catch {
        // ignore
      }
    } else {
      setLoginError("Invalid username or password. Please try again.");
    }
  };

  const handleLogout = () => {
    setIsAuthed(false);
    setLoginUser("");
    setLoginPass("");
    try {
      window.sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch {
      // ignore
    }
  };

  const [activeTab, setActiveTab] = useState<AdminTab>("products");
  const [filterCategory, setFilterCategory] = useState<"All" | ProductCategory>(
    "All"
  );
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingOffer, setEditingOffer] = useState<ComboOffer | null>(null);
  const [offerItemsText, setOfferItemsText] = useState("");
  const [syncStatus, setSyncStatus] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);

  const filteredProducts = useMemo(() => {
    if (filterCategory === "All") return products;
    return products.filter((p) => p.category === filterCategory);
  }, [products, filterCategory]);

  const totalRevenue = useMemo(
    () => orders.reduce((acc, o) => acc + Number(o.total || 0), 0),
    [orders]
  );

  const openNewProduct = () => {
    setEditingProduct({
      ...EMPTY_PRODUCT,
      id: `prod_${Date.now()}`,
      sort_order: products.length + 1,
    });
  };

  const openEditProduct = (product: Product) => {
    setEditingProduct({ ...product });
  };

  const handleProductFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingProduct) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setEditingProduct({ ...editingProduct, image_url: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct || !editingProduct.name.trim()) return;
    await saveProduct({
      ...editingProduct,
      price: Number(editingProduct.price) || 0,
      calories: Number(editingProduct.calories) || 500,
    });
    setEditingProduct(null);
  };

  const openNewOffer = () => {
    const fresh = { ...EMPTY_OFFER, id: `offer_${Date.now()}` };
    setEditingOffer(fresh);
    setOfferItemsText(fresh.items.join("\n"));
  };

  const openEditOffer = (offer: ComboOffer) => {
    setEditingOffer({ ...offer });
    setOfferItemsText(offer.items.join("\n"));
  };

  const handleSaveOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingOffer || !editingOffer.title.trim()) return;
    const parsedItems = offerItemsText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    await saveOffer({
      ...editingOffer,
      items: parsedItems,
      original_price: Number(editingOffer.original_price) || 0,
      offer_price: Number(editingOffer.offer_price) || 0,
    });
    setEditingOffer(null);
  };

  const handleSyncSupabase = async () => {
    setSyncing(true);
    const res = await seedSupabaseDatabase();
    setSyncStatus(res.message);
    setSyncing(false);
  };

  if (!isAuthed) {
    return (
      <div className="min-h-screen bg-[#090909] text-[#F5EBDD] flex items-center justify-center p-5">
        <div className="w-full max-w-md bg-[#110E0C] border border-[#D4A853]/35 p-8 sm:p-10 shadow-2xl">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#D4A853] bg-white p-0.5 mb-4 shadow-[0_0_24px_rgba(212,168,83,0.25)]">
              <img
                src={assetUrl("/images/logo.jpg")}
                alt="Desert Shawarma Logo"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#D4A853]">
              DESERT SHAWARMA · TASTE OF OASIS
            </p>
            <h1 className="mt-2 font-serif text-3xl text-white tracking-wide">
              Admin Login
            </h1>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.25em] text-[#D4A853] mb-2">
                Username
              </label>
              <input
                type="text"
                required
                autoComplete="username"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                placeholder="Enter admin username"
                className="w-full bg-[#090909] border border-white/15 focus:border-[#D4A853] px-4 py-3 text-sm text-white outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.25em] text-[#D4A853] mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  placeholder="Enter password"
                  className="w-full bg-[#090909] border border-white/15 focus:border-[#D4A853] pl-4 pr-11 py-3 text-sm text-white outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#F5EBDD]/55 hover:text-[#D4A853] cursor-pointer"
                >
                  {showPass ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {loginError && (
              <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/30 px-3.5 py-2.5">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#D4A853] to-[#F97316] hover:brightness-110 text-[#090909] py-3.5 text-xs font-bold uppercase tracking-[0.24em] transition-all cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              Sign In to Dashboard
            </button>
          </form>

          <div className="mt-7 pt-5 border-t border-white/10 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#F5EBDD]/60 hover:text-[#D4A853] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090909] text-[#F5EBDD]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#090909]/95 backdrop-blur-md border-b border-[#D4A853]/20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#F5EBDD]/70 hover:text-[#D4A853] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Storefront
            </Link>
            <span className="text-white/15">|</span>
            <div className="flex items-center gap-3">
              <img
                src={assetUrl("/images/logo.jpg")}
                alt="Desert Shawarma Logo"
                className="w-9 h-9 rounded-full object-contain bg-white p-0.5 border border-[#D4A853]/80"
              />
              <div>
                <h1 className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.14em] text-white uppercase leading-none">
                  DESERT SHAWARMA · Admin
                </h1>
                <p className="text-[9px] uppercase tracking-[0.3em] text-[#D4A853] mt-1">
                  Taste of Oasis
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`inline-flex items-center gap-2 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] border ${
                isSupabaseConfigured
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                  : "border-[#D4A853]/40 bg-[#24160F]/70 text-[#D4A853]"
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              {isSupabaseConfigured ? "Supabase Live" : "Local Storage Mode"}
            </span>

            <button
              type="button"
              onClick={handleSyncSupabase}
              disabled={syncing}
              className="border border-white/15 hover:border-[#D4A853] px-3.5 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[#F5EBDD] hover:text-[#D4A853] transition-colors cursor-pointer disabled:opacity-50"
            >
              {syncing ? "Syncing..." : "Sync Supabase"}
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 border border-red-500/35 hover:border-red-400 bg-red-500/10 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.22em] text-red-300 hover:text-red-200 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
        {syncStatus && (
          <div className="mb-6 p-4 bg-[#14100D] border border-[#D4A853]/40 flex items-center justify-between gap-4 text-xs text-[#F5EBDD]">
            <span>{syncStatus}</span>
            <button
              type="button"
              onClick={() => setSyncStatus(null)}
              className="text-[#D4A853] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          <div className="p-6 bg-[#110F0D] border border-white/10">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#D4A853]">
              Menu Products
            </p>
            <p className="mt-2 font-serif text-4xl text-white">
              {products.length}
            </p>
          </div>
          <div className="p-6 bg-[#110F0D] border border-white/10">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#D4A853]">
              Active Combos
            </p>
            <p className="mt-2 font-serif text-4xl text-white">
              {offers.filter((o) => o.is_active).length}
            </p>
          </div>
          <div className="p-6 bg-[#110F0D] border border-white/10">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#D4A853]">
              Total Orders
            </p>
            <p className="mt-2 font-serif text-4xl text-white">
              {orders.length}
            </p>
          </div>
          <div className="p-6 bg-[#110F0D] border border-white/10">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#D4A853]">
              Order Volume
            </p>
            <p className="mt-2 font-serif text-4xl text-[#D4A853]">
              ₹{Math.round(totalRevenue)}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5 mb-8">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "products", label: "Products & Images", icon: Package },
                { id: "offers", label: "Combo Offers", icon: Tag },
                { id: "orders", label: "Live Orders", icon: ShoppingBag },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-[0.22em] border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#D4A853] text-[#090909] border-[#D4A853] font-bold"
                      : "bg-[#110F0D] text-[#F5EBDD]/75 border-white/10 hover:border-[#D4A853]/50"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activeTab === "products" && (
            <button
              type="button"
              onClick={openNewProduct}
              className="inline-flex items-center gap-2 bg-[#D4A853] hover:bg-[#E5BC6E] text-[#090909] px-5 py-3 text-xs font-bold uppercase tracking-[0.22em] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add Product
            </button>
          )}

          {activeTab === "offers" && (
            <button
              type="button"
              onClick={openNewOffer}
              className="inline-flex items-center gap-2 bg-[#D4A853] hover:bg-[#E5BC6E] text-[#090909] px-5 py-3 text-xs font-bold uppercase tracking-[0.22em] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add Combo Offer
            </button>
          )}
        </div>

        {/* PRODUCTS TAB */}
        {activeTab === "products" && (
          <div>
            <div className="flex flex-wrap gap-2 mb-6">
              {(["All", ...CATEGORIES] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilterCategory(cat)}
                  className={`px-4 py-2 text-[11px] uppercase tracking-[0.2em] border cursor-pointer transition-colors ${
                    filterCategory === cat
                      ? "border-[#D4A853] text-[#D4A853] bg-[#24160F]/70"
                      : "border-white/10 text-[#F5EBDD]/60 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-[#110F0D] border border-white/10 overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-[#090909]">
                    <img
                      src={assetUrl(product.image_url)}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 flex gap-1.5">
                      {product.is_bestseller && (
                        <span className="bg-[#D4A853] text-[#090909] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.18em]">
                          Bestseller
                        </span>
                      )}
                      {product.is_special && (
                        <span className="bg-[#090909]/85 border border-[#D4A853]/50 text-[#D4A853] px-2 py-0.5 text-[9px] uppercase tracking-[0.18em]">
                          Special
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.25em] text-[#D4A853]/80">
                            {product.category}
                          </p>
                          <h3 className="font-serif text-xl text-white mt-0.5">
                            {product.name}
                          </h3>
                        </div>
                        <span className="font-serif text-2xl text-[#D4A853] font-semibold">
                          ₹{Math.round(product.price)}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-[#F5EBDD]/60 line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                      <span
                        className={`text-[10px] uppercase tracking-[0.2em] ${
                          product.is_available
                            ? "text-emerald-400"
                            : "text-red-400"
                        }`}
                      >
                        {product.is_available ? "Available" : "Sold Out"}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditProduct(product)}
                          className="inline-flex items-center gap-1.5 border border-white/15 hover:border-[#D4A853] px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#F5EBDD] hover:text-[#D4A853] cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => removeProduct(product.id)}
                          aria-label={`Delete ${product.name}`}
                          className="border border-white/15 hover:border-red-500/60 p-1.5 text-[#F5EBDD]/60 hover:text-red-400 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* OFFERS TAB */}
        {activeTab === "offers" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offers.map((offer) => (
              <div
                key={offer.id}
                className="bg-[#110F0D] border border-white/10 overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[16/10]">
                  <img
                    src={assetUrl(offer.image_url)}
                    alt={offer.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-[#D4A853] text-[#090909] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em]">
                    {offer.badge}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#D4A853]/80">
                      {offer.subtitle}
                    </p>
                    <h3 className="font-serif text-2xl text-white mt-1">
                      {offer.title}
                    </h3>
                    <p className="mt-2 text-xs text-[#F5EBDD]/60">
                      {offer.description}
                    </p>
                    <div className="mt-4 flex items-baseline gap-3">
                      <span className="font-serif text-2xl text-[#D4A853] font-semibold">
                        ₹{Math.round(offer.offer_price)}
                      </span>
                      <span className="text-xs text-[#F5EBDD]/40 line-through">
                        ₹{Math.round(offer.original_price)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                    <span
                      className={`text-[10px] uppercase tracking-[0.2em] ${
                        offer.is_active ? "text-emerald-400" : "text-white/40"
                      }`}
                    >
                      {offer.is_active ? "Active" : "Hidden"}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditOffer(offer)}
                        className="inline-flex items-center gap-1.5 border border-white/15 hover:border-[#D4A853] px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#F5EBDD] hover:text-[#D4A853] cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => removeOffer(offer.id)}
                        className="border border-white/15 hover:border-red-500/60 p-1.5 text-[#F5EBDD]/60 hover:text-red-400 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ORDERS TAB */}
        {activeTab === "orders" && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="p-16 text-center bg-[#110F0D] border border-white/10">
                <Sparkles className="w-8 h-8 text-[#D4A853]/60 mx-auto mb-3" />
                <p className="font-serif text-2xl text-white">No orders yet</p>
                <p className="mt-2 text-xs text-[#F5EBDD]/60">
                  Orders placed from the storefront checkout will appear here
                  instantly.
                </p>
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className="p-6 bg-[#110F0D] border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-serif text-xl text-[#D4A853]">
                        #{order.id.slice(-6).toUpperCase()}
                      </span>
                      <span className="text-sm font-semibold text-white">
                        {order.customer_name}
                      </span>
                      <span className="text-xs text-[#F5EBDD]/60">
                        {order.customer_phone}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.2em] px-2.5 py-0.5 bg-[#24160F] text-[#D4A853] border border-[#D4A853]/30">
                        {order.order_type}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-[#F5EBDD]/65">
                      {order.delivery_address}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {order.items.map((item) => (
                        <span
                          key={item.id}
                          className="text-xs bg-[#090909] border border-white/10 px-2.5 py-1 text-[#F5EBDD]/85"
                        >
                          {item.quantity}× {item.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-5 shrink-0">
                    <div className="text-right">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#F5EBDD]/45">
                        Total
                      </p>
                      <p className="font-serif text-2xl text-[#D4A853] font-semibold">
                        ₹{Math.round(Number(order.total))}
                      </p>
                    </div>

                    <select
                      value={order.status}
                      onChange={(e) =>
                        changeOrderStatus(
                          order.id,
                          e.target.value as OrderRecord["status"]
                        )
                      }
                      className="bg-[#090909] border border-[#D4A853]/40 px-3 py-2 text-xs uppercase tracking-[0.18em] text-[#F5EBDD] outline-none cursor-pointer"
                    >
                      <option value="pending">Pending</option>
                      <option value="preparing">Preparing</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* PRODUCT EDITOR MODAL */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={handleSaveProduct}
            className="relative w-full max-w-2xl bg-[#100D0B] border border-[#D4A853]/40 p-6 sm:p-8 my-8 space-y-5"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="font-serif text-3xl text-white">
                {products.some((p) => p.id === editingProduct.id)
                  ? "Edit Menu Product"
                  : "Add New Product"}
              </h2>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="text-[#F5EBDD]/60 hover:text-[#D4A853] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.25em] text-[#D4A853] mb-1.5">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={editingProduct.name}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      name: e.target.value,
                    })
                  }
                  className="w-full bg-[#090909] border border-white/15 focus:border-[#D4A853] px-3.5 py-2.5 text-sm text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.25em] text-[#D4A853] mb-1.5">
                  Category
                </label>
                <select
                  value={editingProduct.category}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      category: e.target.value as ProductCategory,
                    })
                  }
                  className="w-full bg-[#090909] border border-white/15 focus:border-[#D4A853] px-3.5 py-2.5 text-sm text-white outline-none"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.25em] text-[#D4A853] mb-1.5">
                  Price (₹ INR) *
                </label>
                <input
                  type="number"
                  step="5"
                  min="0"
                  required
                  value={editingProduct.price}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      price: parseFloat(e.target.value) || 0,
                    })
                  }
                  className="w-full bg-[#090909] border border-white/15 focus:border-[#D4A853] px-3.5 py-2.5 text-sm text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.25em] text-[#D4A853] mb-1.5">
                  Spice Level
                </label>
                <select
                  value={editingProduct.spice_level || "Mild"}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      spice_level: e.target.value as Product["spice_level"],
                    })
                  }
                  className="w-full bg-[#090909] border border-white/15 focus:border-[#D4A853] px-3.5 py-2.5 text-sm text-white outline-none"
                >
                  <option value="Mild">Mild</option>
                  <option value="Medium">Medium</option>
                  <option value="Spicy">Spicy</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.25em] text-[#D4A853] mb-1.5">
                  Calories
                </label>
                <input
                  type="number"
                  value={editingProduct.calories || 550}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      calories: parseInt(e.target.value, 10) || 0,
                    })
                  }
                  className="w-full bg-[#090909] border border-white/15 focus:border-[#D4A853] px-3.5 py-2.5 text-sm text-white outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.25em] text-[#D4A853] mb-1.5">
                Description
              </label>
              <textarea
                rows={2}
                value={editingProduct.description}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    description: e.target.value,
                  })
                }
                className="w-full bg-[#090909] border border-white/15 focus:border-[#D4A853] px-3.5 py-2.5 text-sm text-white outline-none resize-none"
              />
            </div>

            {/* Food Image Manager */}
            <div className="space-y-3 p-4 bg-[#090909] border border-white/10">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-[#D4A853]">
                  <ImageIcon className="w-3.5 h-3.5" />
                  Food Image URL or Upload
                </span>
                <label className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#F5EBDD] hover:text-[#D4A853] cursor-pointer border border-white/15 px-2.5 py-1">
                  <Upload className="w-3 h-3" />
                  Upload File
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleProductFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="flex items-center gap-4">
                <img
                  src={assetUrl(editingProduct.image_url)}
                  alt="Preview"
                  className="w-20 h-16 object-cover border border-[#D4A853]/30 shrink-0"
                />
                <input
                  type="text"
                  value={editingProduct.image_url}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      image_url: e.target.value,
                    })
                  }
                  placeholder="/images/burger-desert.jpg or https://..."
                  className="flex-1 bg-[#14100D] border border-white/15 focus:border-[#D4A853] px-3 py-2 text-xs text-white outline-none"
                />
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1">
                {PRESET_IMAGES.map((img) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() =>
                      setEditingProduct({ ...editingProduct, image_url: img })
                    }
                    className={`w-12 h-10 shrink-0 overflow-hidden border cursor-pointer ${
                      editingProduct.image_url === img
                        ? "border-[#D4A853]"
                        : "border-white/10 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={assetUrl(img)}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Toggles */}
            <div className="flex flex-wrap gap-6 pt-1">
              <label className="inline-flex items-center gap-2 text-xs text-[#F5EBDD] cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingProduct.is_bestseller}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      is_bestseller: e.target.checked,
                    })
                  }
                  className="accent-[#D4A853]"
                />
                Bestseller Badge
              </label>

              <label className="inline-flex items-center gap-2 text-xs text-[#F5EBDD] cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingProduct.is_special}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      is_special: e.target.checked,
                    })
                  }
                  className="accent-[#D4A853]"
                />
                Chef&apos;s Special Badge
              </label>

              <label className="inline-flex items-center gap-2 text-xs text-[#F5EBDD] cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingProduct.is_available}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      is_available: e.target.checked,
                    })
                  }
                  className="accent-[#D4A853]"
                />
                Available for Order
              </label>
            </div>

            <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="border border-white/15 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[#F5EBDD] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-[#D4A853] hover:bg-[#E5BC6E] text-[#090909] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.22em] cursor-pointer"
              >
                Save Product
              </button>
            </div>
          </form>
        </div>
      )}

      {/* OFFER EDITOR MODAL */}
      {editingOffer && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={handleSaveOffer}
            className="relative w-full max-w-2xl bg-[#100D0B] border border-[#D4A853]/40 p-6 sm:p-8 my-8 space-y-5"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="font-serif text-3xl text-white">
                {offers.some((o) => o.id === editingOffer.id)
                  ? "Edit Combo Offer"
                  : "Create Combo Offer"}
              </h2>
              <button
                type="button"
                onClick={() => setEditingOffer(null)}
                className="text-[#F5EBDD]/60 hover:text-[#D4A853] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.25em] text-[#D4A853] mb-1.5">
                  Offer Title *
                </label>
                <input
                  type="text"
                  required
                  value={editingOffer.title}
                  onChange={(e) =>
                    setEditingOffer({ ...editingOffer, title: e.target.value })
                  }
                  className="w-full bg-[#090909] border border-white/15 focus:border-[#D4A853] px-3.5 py-2.5 text-sm text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.25em] text-[#D4A853] mb-1.5">
                  Badge Label
                </label>
                <input
                  type="text"
                  value={editingOffer.badge}
                  onChange={(e) =>
                    setEditingOffer({ ...editingOffer, badge: e.target.value })
                  }
                  className="w-full bg-[#090909] border border-white/15 focus:border-[#D4A853] px-3.5 py-2.5 text-sm text-white outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.25em] text-[#D4A853] mb-1.5">
                  Subtitle
                </label>
                <input
                  type="text"
                  value={editingOffer.subtitle}
                  onChange={(e) =>
                    setEditingOffer({
                      ...editingOffer,
                      subtitle: e.target.value,
                    })
                  }
                  className="w-full bg-[#090909] border border-white/15 focus:border-[#D4A853] px-3.5 py-2.5 text-sm text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.25em] text-[#D4A853] mb-1.5">
                  Original Price
                </label>
                <input
                  type="number"
                  step="0.25"
                  value={editingOffer.original_price}
                  onChange={(e) =>
                    setEditingOffer({
                      ...editingOffer,
                      original_price: parseFloat(e.target.value) || 0,
                    })
                  }
                  className="w-full bg-[#090909] border border-white/15 focus:border-[#D4A853] px-3.5 py-2.5 text-sm text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.25em] text-[#D4A853] mb-1.5">
                  Offer Price *
                </label>
                <input
                  type="number"
                  step="0.25"
                  required
                  value={editingOffer.offer_price}
                  onChange={(e) =>
                    setEditingOffer({
                      ...editingOffer,
                      offer_price: parseFloat(e.target.value) || 0,
                    })
                  }
                  className="w-full bg-[#090909] border border-white/15 focus:border-[#D4A853] px-3.5 py-2.5 text-sm text-white outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.25em] text-[#D4A853] mb-1.5">
                Description
              </label>
              <textarea
                rows={2}
                value={editingOffer.description}
                onChange={(e) =>
                  setEditingOffer({
                    ...editingOffer,
                    description: e.target.value,
                  })
                }
                className="w-full bg-[#090909] border border-white/15 focus:border-[#D4A853] px-3.5 py-2.5 text-sm text-white outline-none resize-none"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.25em] text-[#D4A853] mb-1.5">
                Included Items (one per line)
              </label>
              <textarea
                rows={4}
                value={offerItemsText}
                onChange={(e) => setOfferItemsText(e.target.value)}
                className="w-full bg-[#090909] border border-white/15 focus:border-[#D4A853] px-3.5 py-2.5 text-sm text-white outline-none resize-none"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.25em] text-[#D4A853] mb-1.5">
                Image URL
              </label>
              <input
                type="text"
                value={editingOffer.image_url}
                onChange={(e) =>
                  setEditingOffer({
                    ...editingOffer,
                    image_url: e.target.value,
                  })
                }
                className="w-full bg-[#090909] border border-white/15 focus:border-[#D4A853] px-3.5 py-2.5 text-sm text-white outline-none"
              />
            </div>

            <label className="inline-flex items-center gap-2 text-xs text-[#F5EBDD] cursor-pointer">
              <input
                type="checkbox"
                checked={editingOffer.is_active}
                onChange={(e) =>
                  setEditingOffer({
                    ...editingOffer,
                    is_active: e.target.checked,
                  })
                }
                className="accent-[#D4A853]"
              />
              Display Offer on Storefront
            </label>

            <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingOffer(null)}
                className="border border-white/15 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[#F5EBDD] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-[#D4A853] hover:bg-[#E5BC6E] text-[#090909] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.22em] cursor-pointer"
              >
                Save Offer
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-[#14100D] border border-[#D4A853]/60 px-5 py-3 shadow-2xl">
          <Check className="w-4 h-4 text-[#D4A853]" />
          <span className="text-xs text-[#F5EBDD]">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
