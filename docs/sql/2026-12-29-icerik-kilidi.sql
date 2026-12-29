-- 3. güvenlik adımı: içerik tabloları tarayıcı anahtarıyla yalnızca okunabilir;
-- deneme başvuruları (ad + telefon) hiç okunamaz. ÖNCE bu commit'teki kod yayında olmalı.
begin;
drop policy if exists "allow anon insert classes" on public.classes;
drop policy if exists "allow anon update classes" on public.classes;
drop policy if exists "allow anon delete classes" on public.classes;
drop policy if exists "allow all teacher lessons" on public.teacher_lessons;
drop policy if exists "Anyone can insert announcements" on public.announcements;
drop policy if exists "Anyone can update announcements" on public.announcements;
drop policy if exists "Anyone can delete announcements" on public.announcements;
drop policy if exists "shopier_links_write_all" on public.shopier_links;
drop policy if exists "level_test_questions_all" on public.level_test_questions;
drop policy if exists "level_test_passages_all" on public.level_test_passages;
drop policy if exists "trial_leads_insert" on public.trial_leads;
drop policy if exists "trial_leads_select" on public.trial_leads;
drop policy if exists "trial_leads_update" on public.trial_leads;
create policy "read teacher lessons" on public.teacher_lessons for select to anon using (true);
create policy "read level test questions" on public.level_test_questions for select to anon using (true);
create policy "read level test passages" on public.level_test_passages for select to anon using (true);
revoke all on public.classes, public.teacher_lessons, public.announcements, public.shopier_links, public.level_test_questions, public.level_test_passages, public.trial_leads from anon, authenticated;
grant select on public.classes, public.teacher_lessons, public.announcements, public.shopier_links, public.level_test_questions, public.level_test_passages to anon;
commit;

-- Geri alma (tablo başına): grant all on public.<tablo> to anon;
-- create policy "geri al" on public.<tablo> for all to anon using (true) with check (true);
