-- DESERT SHAVARMA — Supabase Database Schema
-- Run this SQL in your Supabase SQL Editor to enable full cloud persistence.

create table if not exists public.products (
  id text primary key,
  name text not null,
  category text not null check (category in ('Burgers', 'Shawarma', 'French Fries', 'Chicken Popcorn')),
  description text not null,
  price numeric(10, 2) not null,
  image_url text not null,
  is_bestseller boolean default false,
  is_special boolean default false,
  is_available boolean default true,
  spice_level text default 'Mild' check (spice_level in ('Mild', 'Medium', 'Spicy')),
  calories integer default 540,
  sort_order integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.offers (
  id text primary key,
  title text not null,
  subtitle text not null,
  description text not null,
  items text[] not null default '{}',
  original_price numeric(10, 2) not null,
  offer_price numeric(10, 2) not null,
  badge text not null default 'LIMITED OFFER',
  image_url text not null,
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.orders (
  id text primary key,
  customer_name text not null,
  customer_phone text not null,
  order_type text not null check (order_type in ('delivery', 'pickup')),
  delivery_address text,
  notes text,
  items jsonb not null,
  subtotal numeric(10, 2) not null,
  delivery_fee numeric(10, 2) not null default 0,
  total numeric(10, 2) not null,
  status text not null default 'pending' check (status in ('pending', 'preparing', 'completed', 'cancelled')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table public.products enable row level security;
alter table public.offers enable row level security;
alter table public.orders enable row level security;

-- Public read/write policies for storefront & admin dashboard
-- (In production, restrict write policies on products/offers to authenticated admin users)
create policy "Allow public read products" on public.products for select using (true);
create policy "Allow public write products" on public.products for all using (true) with check (true);

create policy "Allow public read offers" on public.offers for select using (true);
create policy "Allow public write offers" on public.offers for all using (true) with check (true);

create policy "Allow public read orders" on public.orders for select using (true);
create policy "Allow public insert orders" on public.orders for insert with check (true);
create policy "Allow public update orders" on public.orders for update using (true);
