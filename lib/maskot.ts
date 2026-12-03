// Almanca Okulum maskotu (mavi atkılı tilki).
// Görseli değiştirmek için yeni dosyayı public/ altına koyup `foxImage` yolunu değiştir;
// ana sayfa, panel karşılama alanı, bölüm ipuçları ve Fino ile Öğren aynı görseli kullanır.
// `greetingAudio` doluysa karşılama balonunun yanında küçük hoparlör simgesi çıkar
// ve öğrenci dokununca bu MP3 çalar (örn. "/maskot/hallo.mp3"). Boşsa simge görünmez.
export const MASKOT = {
  name: "Fino",
  foxImage: "/maskot/fino.svg",
  /** Menüdeki küçük simge: aynı görselin yalnızca kafası (mavi atkılı) */
  headImage: "/maskot/fino-head.svg",
  /** Başlangıç paket kartında Fino'nun balonundaki slogan */
  slogan: "Almanca için ihtiyacın olan her şey Almanca Okulum’da!",
  foxAlt: "Fino, Almanca Okulum tilkisi",
  greetingAudio: "",
};
