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
  currentAudio?.pause();
  currentAudio = null;
  if (canSpeak()) window.speechSynthesis.cancel();
}

/** "Ich heiße …" gibi yer tutucuları seslendirmeden önce temizler. */
function cleanForSpeech(text: string) {
  return text.replace(/…|\.\.\./g, "").replace(/\s+/g, " ").trim();
}

export function speakGerman(text: string, audio?: string, rate = 0.85): Promise<void> {
  stopSpeaking();
  return new Promise((resolve) => {
    if (audio) {
      const a = new Audio(audio);
      currentAudio = a;
      a.onended = () => resolve();
      a.onerror = () => resolve();
      a.play().catch(() => resolve());
      return;
    }
    if (!canSpeak()) {
      resolve();
      return;
    }
    const u = new SpeechSynthesisUtterance(cleanForSpeech(text));
    u.lang = "de-DE";
    u.rate = rate;
    const v = pickGermanVoice();
    if (v) u.voice = v;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    window.speechSynthesis.speak(u);
    // Bazı tarayıcılarda onend gelmeyebilir; uzunluğa göre güvenlik süresi
    window.setTimeout(resolve, 1200 + text.length * 120);
  });
}

// Chrome'da ses listesi geç yüklenir; ilk çağrıdan önce tetikle.
if (typeof window !== "undefined" && "speechSynthesis" in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}
