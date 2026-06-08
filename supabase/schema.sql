create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text not null,
  car_model text not null,
  service text not null,
  booking_date date not null,
  booking_time text not null,
  notes text,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled')),
  confirmation_email_status text not null default 'ready' check (confirmation_email_status in ('ready', 'sent', 'failed')),
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  message text not null,
  source text not null default 'website_contact',
  created_at timestamptz not null default now()
);

create table if not exists public.services (
  id text primary key,
  title text not null,
  category text not null,
  price text not null,
  duration text not null,
  description text not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
