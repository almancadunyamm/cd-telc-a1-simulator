-- 4. ve 5. güvenlik adımı: tarayıcı anahtarı yalnızca herkese açık dört tabloyu okuyabilir.
-- Geri kalan her şey sitenin sunucusundan (/api/db, /api/admin, ...) geçer.
-- ÖNCE bu commit'teki kod yayında olmalı; yoksa öğrenci, öğretmen ve admin panelleri açılmaz.
begin;
alter table public.speaking_partner_requests enable row level security;
alter table public.speaking_penalties enable row level security;
alter table public.speaking_progress enable row level security;
alter table public.speaking_sessions enable row level security;
revoke all on all tables in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;
grant select on public.announcements, public.shopier_links, public.level_test_questions, public.level_test_passages to anon;
commit;

-- Geri alma (önceki duruma döner; politikalar silinmediği için yetki vermek yeterli):
-- grant select on public.classes, public.teacher_lessons, public.orders, public.student_class_access to anon;
-- grant select (id, name, email, role, is_active, created_at, teacher_type, whatsapp) on public.users to anon;
-- grant all on public.word_progress, public.word_leaderboard, public.mastery_progress, public.fino_progress,
--   public.announcement_views, public.user_activity_ping, public.speaking_progress, public.speaking_requests,
--   public.speaking_matches, public.speaking_sessions, public.speaking_partner_requests,
--   public.speaking_sinav_talepleri, public.level_test_attempts, public.level_test_answers,
--   public.v_partner_degisiklik_talepleri to anon;
-- grant usage on all sequences in schema public to anon;
-- alter table public.speaking_progress disable row level security; (diğer üç speaking_ tablosu için de)
