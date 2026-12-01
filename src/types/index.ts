export type ProductCategory =
  | "Burgers"
  | "Shawarma"
  | "French Fries"
  | "Chicken Popcorn";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  price: number;
  image_url: string;
  is_bestseller: boolean;
  is_special: boolean;
  is_available: boolean;
  spice_level?: "Mild" | "Medium" | "Spicy";
  calories?: number;
  sort_order?: number;
}

export interface ComboOffer {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  items: string[];
  original_price: number;
  offer_price: number;
  badge: string;
  image_url: string;
  is_active: boolean;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image_url: string;
  category: string;
  quantity: number;
  isCombo?: boolean;
}

export interface OrderRecord {
  id: string;
  customer_name: string;
  customer_phone: string;
  order_type: "delivery" | "pickup";
  delivery_address: string;
  notes: string;
  items: CartItem[];
  subtotal: number;
  delivery_fee: number;
  total: number;
  status: "pending" | "preparing" | "completed" | "cancelled";
  created_at: string;
}
