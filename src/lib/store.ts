import { INITIAL_OFFERS, INITIAL_PRODUCTS } from "@/data/seed";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { ComboOffer, OrderRecord, Product } from "@/types";

const PRODUCTS_KEY = "desert_shavarma_products_v2";
const OFFERS_KEY = "desert_shavarma_offers_v2";
const ORDERS_KEY = "desert_shavarma_orders_v1";

function readLocal<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

export async function fetchProducts(): Promise<Product[]> {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("sort_order", { ascending: true });
    if (!error && data && data.length > 0) {
      writeLocal(PRODUCTS_KEY, data);
      return data as Product[];
    }
  }
  const local = readLocal<Product[]>(PRODUCTS_KEY, INITIAL_PRODUCTS);
  return local.length > 0 ? local : INITIAL_PRODUCTS;
}

export async function upsertProduct(product: Product): Promise<Product[]> {
  const supabase = getSupabaseClient();
  if (supabase) {
    await supabase.from("products").upsert(product);
  }
  const current = readLocal<Product[]>(PRODUCTS_KEY, INITIAL_PRODUCTS);
  const exists = current.some((p) => p.id === product.id);
  const updated = exists
    ? current.map((p) => (p.id === product.id ? product : p))
    : [...current, product];
  writeLocal(PRODUCTS_KEY, updated);
  return updated;
}

export async function deleteProduct(id: string): Promise<Product[]> {
  const supabase = getSupabaseClient();
  if (supabase) {
    await supabase.from("products").delete().eq("id", id);
  }
  const current = readLocal<Product[]>(PRODUCTS_KEY, INITIAL_PRODUCTS);
  const updated = current.filter((p) => p.id !== id);
  writeLocal(PRODUCTS_KEY, updated);
  return updated;
}

export async function fetchOffers(): Promise<ComboOffer[]> {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("offers")
      .select("*")
      .order("created_at", { ascending: true });
    if (!error && data && data.length > 0) {
      writeLocal(OFFERS_KEY, data);
      return data as ComboOffer[];
    }
  }
  const local = readLocal<ComboOffer[]>(OFFERS_KEY, INITIAL_OFFERS);
  return local.length > 0 ? local : INITIAL_OFFERS;
}

export async function upsertOffer(offer: ComboOffer): Promise<ComboOffer[]> {
  const supabase = getSupabaseClient();
  if (supabase) {
    await supabase.from("offers").upsert(offer);
  }
  const current = readLocal<ComboOffer[]>(OFFERS_KEY, INITIAL_OFFERS);
  const exists = current.some((o) => o.id === offer.id);
  const updated = exists
    ? current.map((o) => (o.id === offer.id ? offer : o))
    : [...current, offer];
  writeLocal(OFFERS_KEY, updated);
  return updated;
}

export async function deleteOffer(id: string): Promise<ComboOffer[]> {
  const supabase = getSupabaseClient();
  if (supabase) {
    await supabase.from("offers").delete().eq("id", id);
  }
  const current = readLocal<ComboOffer[]>(OFFERS_KEY, INITIAL_OFFERS);
  const updated = current.filter((o) => o.id !== id);
  writeLocal(OFFERS_KEY, updated);
  return updated;
}

export async function fetchOrders(): Promise<OrderRecord[]> {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) {
      writeLocal(ORDERS_KEY, data);
      return data as OrderRecord[];
    }
  }
  return readLocal<OrderRecord[]>(ORDERS_KEY, []);
}

export async function createOrder(order: OrderRecord): Promise<OrderRecord[]> {
  const supabase = getSupabaseClient();
  if (supabase) {
    await supabase.from("orders").insert(order);
  }
  const current = readLocal<OrderRecord[]>(ORDERS_KEY, []);
  const updated = [order, ...current];
  writeLocal(ORDERS_KEY, updated);
  return updated;
}

export async function updateOrderStatus(
  id: string,
  status: OrderRecord["status"]
): Promise<OrderRecord[]> {
  const supabase = getSupabaseClient();
  if (supabase) {
    await supabase.from("orders").update({ status }).eq("id", id);
  }
  const current = readLocal<OrderRecord[]>(ORDERS_KEY, []);
  const updated = current.map((o) => (o.id === id ? { ...o, status } : o));
  writeLocal(ORDERS_KEY, updated);
  return updated;
}

export async function seedSupabaseDatabase(): Promise<{
  ok: boolean;
  message: string;
}> {
  if (!isSupabaseConfigured) {
    return {
      ok: false,
      message:
        "Supabase credentials are not configured in .env.local. Running in local storage mode.",
    };
  }
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, message: "Unable to initialize Supabase client." };
  }
  const { error: prodErr } = await supabase
    .from("products")
    .upsert(INITIAL_PRODUCTS);
  if (prodErr) {
    return { ok: false, message: `Products sync failed: ${prodErr.message}` };
  }
  const { error: offErr } = await supabase.from("offers").upsert(INITIAL_OFFERS);
  if (offErr) {
    return { ok: false, message: `Offers sync failed: ${offErr.message}` };
  }
  return {
    ok: true,
    message: "Successfully synced all 15 menu items and combo offers to Supabase.",
  };
}
