-- Tabla de productos asociada a auth.users y protegida con RLS.
create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null,
  price numeric not null check (price > 0),
  stock integer not null check (stock >= 0),
  category text not null,
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;

-- Cada usuario solo puede insertar productos a su nombre.
create policy "insertar mis productos"
  on public.products for insert
  to authenticated
  with check (auth.uid() = user_id);

-- Cada usuario solo ve sus propios productos.
create policy "ver mis productos"
  on public.products for select
  to authenticated
  using (auth.uid() = user_id);
