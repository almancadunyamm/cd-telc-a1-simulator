"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";

// Fino ilerlemesi: Supabase "fino_progress" tablosu (username + level + station_id).
// Bağlantı sorununda tarayıcıdaki yedek kayıt kullanılır, sonra tekrar eşitlenir.

export type FinoProgressMap = Record<string, { stars: number; score?: number | null }>;

const LOCAL_KEY = (u: string) => `fino_progress_${u}`;

function readLocal(username: string): FinoProgressMap {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY(username)) || "{}");
  } catch {
    return {};
  }
}
function writeLocal(username: string, map: FinoProgressMap) {
  try {
    localStorage.setItem(LOCAL_KEY(username), JSON.stringify(map));
  } catch {}
}

export function useFinoProgress(username: string, level = "A1") {
  const [progress, setProgress] = useState<FinoProgressMap>({});
  const [loaded, setLoaded] = useState(false);
  const progressRef = useRef<FinoProgressMap>({});
  progressRef.current = progress;

  useEffect(() => {
    if (!username) return;
    let alive = true;
    const local = readLocal(username);
    setProgress(local);
    (async () => {
      const { data, error } = await supabase
        .from("fino_progress")
        .select("station_id, stars, score")
        .eq("username", username)
        .eq("level", level);
      if (!alive) return;
      if (!error && data) {
        const merged: FinoProgressMap = { ...local };
        data.forEach((row: any) => {
          const prev = merged[row.station_id];
          if (!prev || (row.stars ?? 0) >= prev.stars) merged[row.station_id] = { stars: row.stars ?? 0, score: row.score };
        });
        // Yalnızca yerelde olan kayıtları (bağlantı kopukken bitenler) sunucuya gönder
        const missing = Object.entries(local).filter(([id]) => !data.some((r: any) => r.station_id === id));
        if (missing.length > 0) {
          await supabase.from("fino_progress").upsert(
            missing.map(([id, v]) => ({ username, level, station_id: id, stars: v.stars, score: v.score ?? null })),
            { onConflict: "username,level,station_id" }
          );
        }
        setProgress(merged);
        writeLocal(username, merged);
      }
      setLoaded(true);
    })();
    return () => {
      alive = false;
    };
  }, [username, level]);

  const complete = useCallback(
    async (stationId: string, stars: number, score?: number) => {
      if (!username) return;
      const old = progressRef.current[stationId];
      const keepOld = !!old && old.stars > stars;
      const entry = keepOld ? old : { stars, score: score ?? null };
      const next = { ...progressRef.current, [stationId]: entry };
      progressRef.current = next;
      setProgress(next);
      writeLocal(username, next);
      if (keepOld) return;
      await supabase
        .from("fino_progress")
        .upsert(
          { username, level, station_id: stationId, stars, score: score ?? null, completed_at: new Date().toISOString() },
          { onConflict: "username,level,station_id" }
        );
    },
    [username, level]
  );

  return { progress, loaded, complete };
}
