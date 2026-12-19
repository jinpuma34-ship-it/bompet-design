"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

// 임시 저장소: 지금은 브라우저(localStorage)에 저장한다.
// 나중에 백엔드 API로 바꿀 때는 이 파일과 lib/auth.ts, lib/data.ts 만 고치면 된다.

const CHANGE_EVENT = "bompet:storage";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

export function readJSON<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJSON<T>(key: string, value: T) {
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function removeKey(key: string) {
  window.localStorage.removeItem(key);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

const noopSubscribe = () => () => {};

/** 브라우저에서 화면이 준비되었는지 (서버 렌더링 중에는 false) */
export function useHydrated() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

/** localStorage 값을 읽고, 값이 바뀌면 화면을 다시 그린다. */
export function useStoredJSON<T>(key: string, fallback: T): T {
  const getSnapshot = useCallback(() => window.localStorage.getItem(key), [key]);
  const raw = useSyncExternalStore(subscribe, getSnapshot, () => null);
  return useMemo(() => {
    if (!raw) return fallback;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
    // fallback 은 항상 같은 값(빈 배열/null)을 넘기므로 의존성에서 뺀다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [raw]);
}
