"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { INITIAL_OFFERS, INITIAL_PRODUCTS } from "@/data/seed";
import {
  createOrder,
  deleteOffer,
  deleteProduct,
  fetchOffers,
  fetchOrders,
  fetchProducts,
  updateOrderStatus,
  upsertOffer,
  upsertProduct,
} from "@/lib/store";
import { CartItem, ComboOffer, OrderRecord, Product } from "@/types";

interface StoreContextValue {
  products: Product[];
  offers: ComboOffer[];
  orders: OrderRecord[];
  cart: CartItem[];
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  cartCount: number;
  cartSubtotal: number;
  toastMessage: string | null;
  setCartOpen: (open: boolean) => void;
  setCheckoutOpen: (open: boolean) => void;
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  saveProduct: (product: Product) => Promise<void>;
  removeProduct: (id: string) => Promise<void>;
  saveOffer: (offer: ComboOffer) => Promise<void>;
  removeOffer: (id: string) => Promise<void>;
  placeOrder: (order: OrderRecord) => Promise<void>;
  changeOrderStatus: (
    id: string,
    status: OrderRecord["status"]
  ) => Promise<void>;
  showToast: (msg: string) => void;
}

const CART_STORAGE_KEY = "desert_shavarma_cart_v2";

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [offers, setOffers] = useState<ComboOffer[]>(INITIAL_OFFERS);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [isCheckoutOpen, setCheckoutOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 2800);
    return () => clearTimeout(t);
  }, [toastMessage]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const [prods, offs, ords] = await Promise.all([
        fetchProducts(),
        fetchOffers(),
        fetchOrders(),
      ]);
      if (!mounted) return;
      setProducts(prods);
      setOffers(offs);
      setOrders(ords);
    })();

    try {
      const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch {
      // ignore
    }

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  const addToCart = useCallback(
    (item: Omit<CartItem, "quantity">) => {
      setCart((prev) => {
        const existing = prev.find((i) => i.id === item.id);
        if (existing) {
          return prev.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
          );
        }
        return [...prev, { ...item, quantity: 1 }];
      });
      showToast(`Added ${item.name} to your bag`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const saveProduct = useCallback(
    async (product: Product) => {
      const updated = await upsertProduct(product);
      setProducts(updated);
      showToast(`Saved "${product.name}"`);
    },
    [showToast]
  );

  const removeProduct = useCallback(
    async (id: string) => {
      const updated = await deleteProduct(id);
      setProducts(updated);
      showToast("Product removed");
    },
    [showToast]
  );

  const saveOffer = useCallback(
    async (offer: ComboOffer) => {
      const updated = await upsertOffer(offer);
      setOffers(updated);
      showToast(`Saved offer "${offer.title}"`);
    },
    [showToast]
  );

  const removeOffer = useCallback(
    async (id: string) => {
      const updated = await deleteOffer(id);
      setOffers(updated);
      showToast("Offer removed");
    },
    [showToast]
  );

  const placeOrder = useCallback(
    async (order: OrderRecord) => {
      const updated = await createOrder(order);
      setOrders(updated);
      showToast(`Order #${order.id.slice(-6).toUpperCase()} confirmed`);
    },
    [showToast]
  );

  const changeOrderStatus = useCallback(
    async (id: string, status: OrderRecord["status"]) => {
      const updated = await updateOrderStatus(id, status);
      setOrders(updated);
      showToast(`Order status updated to ${status}`);
    },
    [showToast]
  );

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [cart]
  );

  const value = useMemo(
    () => ({
      products,
      offers,
      orders,
      cart,
      isCartOpen,
      isCheckoutOpen,
      cartCount,
      cartSubtotal,
      toastMessage,
      setCartOpen,
      setCheckoutOpen,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      saveProduct,
      removeProduct,
      saveOffer,
      removeOffer,
      placeOrder,
      changeOrderStatus,
      showToast,
    }),
    [
      products,
      offers,
      orders,
      cart,
      isCartOpen,
      isCheckoutOpen,
      cartCount,
      cartSubtotal,
      toastMessage,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      saveProduct,
      removeProduct,
      saveOffer,
      removeOffer,
      placeOrder,
      changeOrderStatus,
      showToast,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}
