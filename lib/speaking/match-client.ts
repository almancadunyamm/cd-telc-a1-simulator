import type { AutoMatchResult, FriendLookupResult, SpeakingFriendInput } from "@/lib/speaking/auto-match";

// Eşleştirme sunucuda yapılır (/api/speaking/match); öğrenci oturum çerezinden belirlenir.
async function call<T>(payload: Record<string, unknown>, fallback: T): Promise<T> {
  try {
    const res = await fetch("/api/speaking/match", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    return data?.status === "success" ? (data.result as T) : fallback;
  } catch {
    return fallback;
  }
}

export const requestAutoMatch = (level: string) => call<AutoMatchResult>({ action: "auto", level }, { matched: false });
export const requestFriendLookup = (level: string, friend: SpeakingFriendInput, myPhone: string) =>
  call<FriendLookupResult>({ action: "lookup", level, friend, myPhone }, { ok: false, reason: "me_not_ready" });
export const requestFriendMatch = (level: string, friend: SpeakingFriendInput, myPhone: string) =>
  call<FriendLookupResult>({ action: "friend", level, friend, myPhone }, { ok: false, reason: "me_not_ready" });
