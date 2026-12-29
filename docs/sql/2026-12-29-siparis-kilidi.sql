-- 2. güvenlik adımı: siparişler ve sınıf erişimi tarayıcı anahtarıyla yalnızca okunabilir.
-- ÖNCE bu commit'teki kod yayında olmalı; yoksa kayıt, ödeme ve admin ekranları bozulur.
begin;
drop policy if exists "allow all orders" on public.orders;
drop policy if exists "allow anon insert orders" on public.orders;
drop policy if exists "allow all student class access" on public.student_class_access;
create policy "anon read student class access" on public.student_class_access for select to anon using (true);
revoke all on public.orders, public.student_class_access from anon, authenticated;
grant select on public.orders, public.student_class_access to anon;
commit;

-- Geri alma:
-- grant all on public.orders, public.student_class_access to anon;
-- create policy "allow all orders" on public.orders for all to anon using (true) with check (true);
-- create policy "allow all student class access" on public.student_class_access for all to anon using (true) with check (true);
