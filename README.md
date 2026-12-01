# DESERT SHAVARMA — Ultra-Luxury Food Brand Website

An ultra-luxury international restaurant web application built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Supabase**.

## Features

- **Luxury Brand Identity**: Obsidian Black (`#090909`), Rich Gold (`#D4A853`), Dark Chocolate (`#24160F`), Warm Cream (`#F5EBDD`), and editorial serif typography (`Cormorant Garamond` + `Plus Jakarta Sans`).
- **Complete 15-Item Signature Menu**:
  - **Burgers**: Classic Chicken Burger, Double Chicken Burger, Cheese Chicken Burger, Special Desert Burger
  - **Shawarma**: Classic Chicken Shawarma, Special Chicken Shawarma, Cheese Shawarma, Loaded Shawarma
  - **French Fries**: Classic French Fries, Peri Peri Fries, Cheese Fries, Loaded Fries
  - **Chicken Popcorn**: Classic Chicken Popcorn, Spicy Chicken Popcorn, Crunchy Chicken Popcorn
- **Interactive Ordering**: Shopping cart drawer with quantity controls, complimentary delivery threshold, Delivery/Pickup checkout modal, and direct **WhatsApp Order Integration** (including a floating WhatsApp quick-order button).
- **Admin Dashboard (`/admin`)**:
  - Manage products, prices, spice levels, availability, and Bestseller / Chef's Special badges
  - Manage food images (URL, local gallery presets, or direct image upload)
  - Manage Special Combo Offers
  - Track live orders and update order status
  - One-click **Supabase** database synchronization (works immediately out of the box with local persistence and automatically connects to Supabase when `.env.local` is configured).

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. (Optional) Configure Supabase & WhatsApp by copying `.env.local.example` to `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   NEXT_PUBLIC_WHATSAPP_NUMBER=971501234567
   ```
   Then run `supabase/schema.sql` in your Supabase SQL Editor and click **Sync Supabase** in `/admin`.

3. Run the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) for the storefront and [http://localhost:3000/admin](http://localhost:3000/admin) for the Admin Dashboard.
