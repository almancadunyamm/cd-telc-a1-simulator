-- Kurs tamamlama sertifikası (Zertifikat / Sertifika) + belge sınavı denemeleri — 3 Aralık 2026
-- Supabase → SQL Editor'da BİR KEZ çalıştırın. Mevcut tablolara dokunmaz.
--
-- GÜVENLİK: student_documents gibi RLS açık ve HİÇBİR policy yok. Sitenin herkese açık
-- anon anahtarıyla okunamaz/yazılamaz; yalnızca sunucu (SUPABASE_SERVICE_ROLE_KEY) erişir.
-- Böylece kimse tarayıcıdan "sınavı geçtim" kaydı ya da sahte sertifika yazamaz.

create sequence if not exists public.level_certificate_no_seq start 1;

-- Belge sınavı denemeleri (her teslim bir satır; puanlar sunucuda hesaplanır)
create table if not exists public.certificate_exam_attempts (
  id           uuid primary key default gen_random_uuid(),
  username     text not null,
  level        text not null check (level in ('A1', 'A2', 'B1')),
  written      jsonb not null,               -- [okuma, dil yapıları, dinleme, yazma] puanları
  oral         jsonb not null,               -- [sunum, tartışma, problem çözme] puanları
  total        numeric(6, 1) not null,
  passed       boolean not null,
  created_at   timestamptz not null default now()
);
create index if not exists certificate_exam_attempts_user_idx on public.certificate_exam_attempts (username, level);

-- Sertifikalar: sınavı geçince 'awaiting_info' olarak oluşur, öğrenci ad/doğum bilgilerini
-- girince 'issued' olur ve indirilebilir. Seviye başına bir geçerli sertifika.
create table if not exists public.level_certificates (
  id              uuid primary key default gen_random_uuid(),
  participant_no  text unique not null
                  default ('AO' || lpad(nextval('public.level_certificate_no_seq')::text, 7, '0')),
  verify_code     text unique not null,
  username        text not null,
  level           text not null check (level in ('A1', 'A2', 'B1')),
  attempt_id      uuid references public.certificate_exam_attempts (id),
  written         jsonb not null,
  oral            jsonb not null,
  total           numeric(6, 1) not null,
  grade           text not null,             -- sehr_gut | gut | befriedigend | ausreichend
  exam_date       date not null,
  first_name      text,
  last_name       text,
  birth_date      date,
  birth_place     text,
  status          text not null default 'awaiting_info'
                  check (status in ('awaiting_info', 'issued', 'revoked')),
  issued_at       timestamptz,
  revoked_at      timestamptz,
  revoke_reason   text,
  created_at      timestamptz not null default now()
);
create index if not exists level_certificates_user_idx on public.level_certificates (username);
create unique index if not exists level_certificates_one_per_level
  on public.level_certificates (username, level) where status <> 'revoked';

alter table public.certificate_exam_attempts enable row level security;
alter table public.level_certificates enable row level security;
-- Bilerek policy eklenmiyor (anon / authenticated erişimi tamamen kapalı).
revoke all on public.certificate_exam_attempts from anon, authenticated;
revoke all on public.level_certificates from anon, authenticated;
revoke all on sequence public.level_certificate_no_seq from anon, authenticated;
