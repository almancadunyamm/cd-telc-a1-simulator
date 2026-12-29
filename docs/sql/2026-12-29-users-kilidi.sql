-- 1. güvenlik adımı: users tablosu tarayıcı anahtarıyla yalnızca okunabilir, şifre sütunu hiç okunamaz.
-- ÖNCE bu commit'teki kod yayında olmalı; yoksa kayıt, profil ve admin ekranları bozulur.
begin;
drop policy if exists "allow anon insert users" on public.users;
drop policy if exists "allow anon update users" on public.users;
revoke all on public.users from anon, authenticated;
grant select (id, name, email, role, is_active, created_at, teacher_type, whatsapp) on public.users to anon;
commit;

-- Geri alma:
-- grant select, insert, update on public.users to anon;
-- create policy "allow anon insert users" on public.users for insert to anon with check (true);
-- create policy "allow anon update users" on public.users for update to anon using (true) with check (true);
