"use client";

// Fino'nun Almanca seslendirmesi. Kelimenin MP3'ü varsa onu çalar, yoksa tarayıcının
// Almanca sesini (Web Speech API) kullanır. Dönen Promise ses bitince çözülür.

let currentAudio: HTMLAudioElement | null = null;

function pickGermanVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang?.toLowerCase().startsWith("de"));
  if (voices.length === 0) return null;
  // Doğal sesleri (Google / Microsoft / Siri gibi) tercih et
  return (
    voices.find((v) => /google|natural|neural|siri|anna|helena|katja/i.test(v.name)) ||
    voices.find((v) => v.lang === "de-DE") ||
    voices[0]
  );
}

export function canSpeak(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function stopSpeaking() {
  speakRun++;
  currentAudio?.pause();
  currentAudio = null;
  if (canSpeak()) window.speechSynthesis.cancel();
}

/**
 * Seslendirilecek metni parçalara ayırır.
 * - "der Lehrer / die Lehrerin", "stellen → stehen", "a · b" gibi seçenekler ayrı ayrı,
 *   arada kısa bir duraklamayla okunur ("slash" ya da "Pfeil" diye okunmaz).
 * - "Ich heiße …" gibi yer tutucular ve parantez içindeki Türkçe açıklamalar okunmaz.
 */
export function speechParts(text: string): string[] {
  return text
    .replace(/\([^)]*\)/g, " ")
    .replace(/…|\.\.\./g, " ")
    .split(/\s*(?:\/|→|·|;|\|)\s*/)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter((p) => /[A-Za-zÄÖÜäöüß0-9]/.test(p));
}

let speakRun = 0;

function speakOne(text: string, rate: number, run: number): Promise<void> {
  return new Promise((resolve) => {
    if (run !== speakRun) return resolve();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "de-DE";
    u.rate = rate;
    const v = pickGermanVoice();
    if (v) u.voice = v;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      resolve();
    };
    u.onend = finish;
    u.onerror = finish;
    window.speechSynthesis.speak(u);
    // Bazı tarayıcılarda onend gelmeyebilir; uzunluğa göre güvenlik süresi
    window.setTimeout(finish, 1200 + text.length * 120);
  });
}

export async function speakGerman(text: string, audio?: string, rate = 0.85): Promise<void> {
  stopSpeaking();
  const run = ++speakRun;
  if (audio) {
    await new Promise<void>((resolve) => {
      const a = new Audio(audio);
      currentAudio = a;
      a.onended = () => resolve();
      a.onerror = () => resolve();
      a.play().catch(() => resolve());
    });
    return;
  }
  if (!canSpeak()) return;
  const parts = speechParts(text);
  for (let i = 0; i < parts.length; i++) {
    if (run !== speakRun) return;
    await speakOne(parts[i], rate, run);
    if (i < parts.length - 1) await new Promise((r) => setTimeout(r, 350));
  }
}

// Chrome'da ses listesi geç yüklenir; ilk çağrıdan önce tetikle.
if (typeof window !== "undefined" && "speechSynthesis" in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}
