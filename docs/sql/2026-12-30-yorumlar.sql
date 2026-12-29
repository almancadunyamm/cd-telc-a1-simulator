-- Öğrenci yorumları: herkes yazar, yalnızca yöneticinin onayladığı yayınlanır.
-- Tarayıcı anahtarı bu tabloya erişemez; okuma ve yazma sitenin sunucusundan (/api/yorumlar, /api/admin/yorumlar).
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 60),
  level text check (level in ('A1', 'A2', 'B1')),
  rating smallint not null check (rating between 1 and 5),
  body text not null check (char_length(body) between 10 and 800),
  user_email text,
  is_student boolean not null default false,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  decided_at timestamptz
);
create index if not exists reviews_status_created_idx on public.reviews (status, created_at desc);
alter table public.reviews enable row level security;
revoke all on public.reviews from anon, authenticated;
grant select, insert, update, delete on public.reviews to service_role;
-- Geri alma: drop table public.reviews;
