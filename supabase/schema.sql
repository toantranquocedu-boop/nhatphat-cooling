-- =====================================================================
-- ĐIỆN LẠNH NHẬT PHÁT (nhatphatcooling.com) - SUPABASE POSTGRES SCHEMA
-- Copy toàn bộ file này và chạy trong Supabase SQL Editor (Run).
-- Hỗ trợ chạy lại an toàn (idempotent) ngay cả khi bảng đã tồn tại.
-- =====================================================================

create extension if not exists "pgcrypto";

-- 1. Products (52+ SKUs, Bilingual VI/EN + Structured Technical Specs + Beer Coolers)
create table if not exists public.products (
  id text primary key,
  slug text unique not null,
  model text unique not null,
  category text not null check (category in ('upright-inox','counter-inox','counter-glass','saladette','customize','beer-cabinet')),
  name_vi text not null,
  name_en text not null,
  summary_vi text not null default '',
  summary_en text not null default '',
  image text not null default '/images/products/upright-inox.jpg',
  gallery jsonb default '[]'::jsonb,
  featured boolean default false,
  is_active boolean not null default true,
  dimensions text not null,
  capacity_liters integer not null default 0,
  weight_kg text not null default '',
  temp_range text not null,
  temp_mode text not null check (temp_mode in ('freezer','chiller','dual','specialty')),
  total_power text not null default '',
  compressor text not null default '',
  refrigerant_voltage text not null default 'R290 | 220V/50Hz',
  material_and_coil_vi text not null default '',
  material_and_coil_en text not null default '',
  door_type text not null check (door_type in ('inox','glass-low-e','sliding-glass')),
  door_count integer not null default 2,
  cooling_type text not null check (cooling_type in ('fan','direct')),
  cool_down_time_vi text not null default '',
  cool_down_time_en text not null default '',
  design_highlights_vi jsonb not null default '[]'::jsonb,
  design_highlights_en jsonb not null default '[]'::jsonb,
  operation_features_vi jsonb not null default '[]'::jsonb,
  operation_features_en jsonb not null default '[]'::jsonb,
  capacity_display_vi text,
  capacity_display_en text,
  door_config_display_vi text,
  door_config_display_en text,
  accessories jsonb default '[]'::jsonb,
  operation_guide_vi jsonb default '[]'::jsonb,
  operation_guide_en jsonb default '[]'::jsonb,
  warranty_note_vi jsonb default '[]'::jsonb,
  warranty_note_en jsonb default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- Nâng cấp an toàn nếu bảng products đã tạo từ phiên bản cũ
alter table public.products drop constraint if exists products_category_check;
alter table public.products
  add constraint products_category_check
  check (category in ('upright-inox','counter-inox','counter-glass','saladette','customize','beer-cabinet'));
alter table public.products add column if not exists is_active boolean not null default true;
alter table public.products add column if not exists capacity_display_vi text;
alter table public.products add column if not exists capacity_display_en text;
alter table public.products add column if not exists door_config_display_vi text;
alter table public.products add column if not exists door_config_display_en text;
alter table public.products add column if not exists accessories jsonb default '[]'::jsonb;
alter table public.products add column if not exists operation_guide_vi jsonb default '[]'::jsonb;
alter table public.products add column if not exists operation_guide_en jsonb default '[]'::jsonb;
alter table public.products add column if not exists warranty_note_vi jsonb default '[]'::jsonb;
alter table public.products add column if not exists warranty_note_en jsonb default '[]'::jsonb;

create index if not exists idx_products_category on public.products (category);
create index if not exists idx_products_temp_mode on public.products (temp_mode);
create index if not exists idx_products_active on public.products (is_active);

-- 2. OEM / Dealer / Project & General Contact Inquiries
create table if not exists public.oem_inquiries (
  id text primary key,
  code text unique not null,
  inquiry_type text not null check (inquiry_type in ('oem-custom','dealer','project','general')),
  customer_name text not null,
  phone text not null,
  email text not null default '',
  company text not null default '',
  province text not null default '',
  estimated_volume text not null default '',
  spec_notes text not null default '',
  attachment_ref text,
  locale text not null default 'vi',
  status text not null default 'new' check (status in ('new','contacted','consulting','closed')),
  created_at timestamptz not null default now()
);

alter table public.oem_inquiries drop constraint if exists oem_inquiries_status_check;
alter table public.oem_inquiries
  add constraint oem_inquiries_status_check
  check (status in ('new','contacted','consulting','closed'));

-- 3. SEO News & Technical Knowledge Articles
create table if not exists public.articles (
  id text primary key,
  slug text unique not null,
  category_vi text not null,
  category_en text not null,
  title_vi text not null,
  title_en text not null,
  excerpt_vi text not null,
  excerpt_en text not null,
  content_vi text not null,
  content_en text not null,
  cover_image text not null default '/images/factory/oem-factory.jpg',
  published_at date not null default current_date,
  read_time_minutes integer not null default 5,
  featured boolean not null default false
);

-- 5. Deployed Projects (Dự án tiêu biểu - Bilingual VI/EN)
create table if not exists public.projects (
  id text primary key,
  slug text unique not null,
  title_vi text not null,
  title_en text not null,
  client_type_vi text not null default '',
  client_type_en text not null default '',
  location_vi text not null default '',
  location_en text not null default '',
  summary_vi text not null default '',
  summary_en text not null default '',
  equipment_list_vi jsonb not null default '[]'::jsonb,
  equipment_list_en jsonb not null default '[]'::jsonb,
  image text not null default '/images/factory/hero-industrial.jpg',
  year text not null default '2026',
  created_at timestamptz not null default now()
);

-- 6. Site Settings (Cài đặt chung: Hotline, Zalo, Email, Địa chỉ, Banner)
create table if not exists public.site_settings (
  id text primary key default 'default',
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Row Level Security (Service role bypasses RLS for server routes & Admin)
alter table public.products enable row level security;
alter table public.oem_inquiries enable row level security;
alter table public.articles enable row level security;
alter table public.projects enable row level security;
alter table public.site_settings enable row level security;

drop policy if exists "Public read products" on public.products;
create policy "Public read products" on public.products for select using (true);

drop policy if exists "Public read articles" on public.articles;
create policy "Public read articles" on public.articles for select using (true);

drop policy if exists "Public read projects" on public.projects;
create policy "Public read projects" on public.projects for select using (true);

drop policy if exists "Public read site_settings" on public.site_settings;
create policy "Public read site_settings" on public.site_settings for select using (true);

-- 7. Supabase Storage Bucket cho ảnh upload từ /admin
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media',
  'media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public read media bucket" on storage.objects;
create policy "Public read media bucket"
  on storage.objects for select
  using (bucket_id = 'media');
