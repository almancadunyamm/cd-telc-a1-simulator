import SeoLanding, { InfoTable } from "@/components/marketing/SeoLanding";
import { pageMeta, type QA } from "@/lib/seo";

const PATH = "/goethe-a1-sinavi-hazirlik";
export const metadata = pageMeta({
  path: PATH,
  title: "Goethe A1 Sınavına Hazırlık: Bölümler, Süreler, Online Kurs | Almanca Okulum",
  description:
    "Goethe A1 (Start Deutsch 1) sınavı kaç bölüm, kaç dakika, ne sorulur? Bölüm bölüm hazırlık planı, ücretsiz alıştırmalar ve canlı online A1 kursu.",
});

const FAQ: QA[] = [
  {
    q: "Goethe A1 sınavı kaç dakika sürüyor?",
    a: "Goethe-Institut'un verdiği sürelere göre dinleme 20, okuma 25, yazma 20 ve konuşma 15 dakika. Toplam yaklaşık 80 dakika.",
  },
  {
    q: "Goethe A1 için kaç ders gerekir?",
    a: "Goethe-Institut, ön bilgine ve çalışma koşullarına göre 45 dakikalık 80 ila 200 ders birimi öngörüyor. Bizim canlı kursumuz 56 ders; kalan çalışmayı panelde ders tekrarı, cümle, kelime ve sınav alıştırmalarıyla yaparsın. Her gün düzenli çalışmak belirleyicidir.",
  },
  {
    q: "Start Deutsch 1 ile Fit in Deutsch 1 arasındaki fark ne?",
    a: "İkisi de A1 seviyesinde. Start Deutsch 1 yetişkinler, Fit in Deutsch 1 çocuklar ve gençler için hazırlanmıştır. Aile birleşimi vizesinde Start Deutsch 1 istenir.",
  },
  {
    q: "Goethe mi, ÖSD mi seçmeliyim?",
    a: "Türkiye'den aile birleşimi başvurusunda ikisi de kabul ediliyor. Sana yakın sınav merkezine, uygun tarihe ve ücrete göre karar verebilirsin.",
  },
];

export default function Page() {
  return (
    <SeoLanding
      path={PATH}
      crumb="Goethe A1 sınavına hazırlık"
      h1="Goethe A1 sınavına hazırlık"
      lead="Sınavda ne sorulacağını bil, her bölümü ayrı çalış, konuşma ve yazmayı sınavdan önce defalarca yap."
      faq={FAQ}
      secondary={{ href: "/sinav-hazirlik", label: "Ücretsiz alıştırma çöz" }}
    >
      <section>
        <h2>Goethe A1 (Start Deutsch 1) bölümleri</h2>
        <InfoTable
          head={["Bölüm", "Süre", "Ne yapman istenir?"]}
          rows={[
            ["Hören (dinleme)", "20 dk", "Kısa konuşma, telefon mesajı ve anonsları dinleyip soruları cevaplamak"],
            ["Lesen (okuma)", "25 dk", "Not, ilan ve tabela gibi kısa metinleri anlamak"],
            ["Schreiben (yazma)", "20 dk", "Form doldurmak ve kısa bir kişisel metin yazmak"],
            ["Sprechen (konuşma)", "15 dk", "Grup içinde kendini tanıtmak, soru sorup cevaplamak, bir ricada bulunmak"],
          ]}
        />
        <p className="text-sm">
          Kaynak:{" "}
          <a href="https://www.goethe.de/ins/de/tr/prf/prf/gzsd1/inf.html" target="_blank" rel="noopener noreferrer">
            Goethe-Institut, sınavın bölümleri
          </a>
        </p>
      </section>
      <section>
        <h2>Bölüm bölüm nasıl çalışmalı?</h2>
        <ul>
          <li>
            <b>Dinleme:</b> Önce soruyu oku, neyi arayacağını bil: saat, fiyat, yer, isim. Aynı kaydı metinsiz ikinci kez dinle.
          </li>
          <li>
            <b>Okuma:</b> Metni baştan sona çevirmeye çalışma. Sorudaki anahtar kelimeyi metinde bul.
          </li>
          <li>
            <b>Yazma:</b> Üç maddenin üçüne de birer cümle yaz. Hitabı ve kapanışı ezberle: <i lang="de">Liebe Anna, … Viele Grüße</i>.
          </li>
          <li>
            <b>Konuşma:</b> Ad, yaş, ülke, oturduğun yer, diller, meslek ve hobi için birer cümle hazırla ve sesli tekrar et.
          </li>
        </ul>
        <p>
          Ücretsiz bölümleri <a href="/sinav-hazirlik">Sınav Hazırlık</a> sayfasında gerçek sınav düzeninde çözebilirsin.
        </p>
      </section>
      <section>
        <h2>8 haftalık çalışma düzeni</h2>
        <ul>
          <li>
            <b>1–2. hafta:</b> alfabe, tanışma, sayılar, aile.
          </li>
          <li>
            <b>3–4. hafta:</b> alışveriş, yemek, saat ve randevu.
          </li>
          <li>
            <b>5–6. hafta:</b> ev, yol tarifi, sağlık, geçmişten kısa cümleler.
          </li>
          <li>
            <b>7–8. hafta:</b> süre tutarak deneme çözmek, yazma ve konuşma provası.
          </li>
        </ul>
      </section>
    </SeoLanding>
  );
}
