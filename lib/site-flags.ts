// Site genelindeki aç/kapa anahtarları.

// Dijital Simülatör tanıtım linkleri (ana sayfa kartı, üst menü, kayıt
// ekranındaki "Dijital Kurs" seçeneği, Kaynaklar sayfası).
// false: linkler gizlenir, yerine "Ücretsiz Deneme Dersi" gösterilir (giriş sayfasındaki deneme kutusu dahil).
// true (19.10.2026'dan beri): dijital simülatör görünür; deneme dersi sitede
// hiçbir yerde linklenmez ama /deneme-dersi sayfası ve paneli çalışmaya devam eder.
// /digital-simulation sayfası ve mevcut dijital öğrencilerin paneli
// etkilenmez. Reklam dönemi bitince true yapmanız yeterli.
export const DIGITAL_SIMULATOR_VISIBLE = true;

// Canlı Akademi tanıtım linkleri (ana sayfa kartı, üst menü, kayıt ekranındaki
// "Canlı Akademi" seçeneği, footer, Kaynaklar, Almanca Okulum sayfası, seviye
// tespit sonucu). false (22.11.2026'dan beri): canlı kurs verilmiyor, linkler
// gizli. /academy-live sayfası, kodu ve mevcut canlı öğrencilerin paneli
// çalışmaya devam eder. Geri açmak için true yapmanız yeterli.
export const LIVE_ACADEMY_VISIBLE = false;

// Dijital Kurs sayfasında (/digital-simulation) Gelişim / Zirve fiyat kartları.
// false (22.11.2026'dan beri): herkese açık sayfada yalnızca ücretsiz Başlangıç
// kartı görünür; öğrenci ücretli paketleri ve fiyatlarını panel içinde görür.
// /packages sayfası ve panel içindeki paket seçimi etkilenmez.
export const PUBLIC_PAID_PRICES_VISIBLE = false;

// Ana sayfa. false (02.12.2026'dan beri): yeni tasarım app/components/home (Seviye → Sınav →
// Alıştırma, örnek soru, panel tanıtımı, ücretsiz paketler, destek). true: eski ana sayfa
// (iki kart / LevelStart dahil, app/page.tsx içindeki ClassicHome).
export const HOMEPAGE_CLASSIC_CARDS = false;

// Konuşma Kulübü (panel sekmesi, partner eşleştirme, günlük görev, ilerleme, satış sayfası ve
// admin ekranları). false (29.12.2026'dan beri): Cümle Çalışması aynı amaca hizmet ettiği için
// kaldırıldı; öğrencilerin eski kayıtları veritabanında duruyor. Geri açmak için true yapın.
export const SPEAKING_CLUB_VISIBLE: boolean = false;

// "Davet Et, Kazan" (arkadaşını getir 1.000 TL / arkadaşa 500 TL indirim). false (29.12.2026'dan beri):
// yeni davet, indirim ve kazanç yok; menü, pencere ve kurs sayfasındaki tanıtımlar kalktı.
// Daha önce hak edilmiş kazançlar silinmez: /ao-partner sayfasında görünür ve çekilebilir.
export const REFERRAL_OPEN: boolean = false;
/** Bu andan sonraki siparişler davet kazancı oluşturmaz. */
export const REFERRAL_CLOSED_AT = "2026-12-29T21:00:00.000Z";
