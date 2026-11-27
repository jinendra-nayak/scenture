"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny persisted store on top of localStorage + useSyncExternalStore.
 * Server render and first client render both see `empty`, so there is no hydration mismatch;
 * the saved value appears right after hydration. Writes also notify other tabs via the `storage` event.
 */
export function createLocalStore<T>(key: string, empty: T, validate: (v: unknown) => v is T) {
  const listeners = new Set<() => void>();
  let rawCache: string | null = null;
  let valueCache: T = empty;
  let memory: { value: T } | null = null; // used only when storage rejects a write

  function read(): T {
    if (memory) return memory.value;
    let raw: string | null = null;
    try {
      raw = window.localStorage.getItem(key);
    } catch {
      return empty; // private mode / blocked storage
    }
    if (raw === rawCache) return valueCache; // keep snapshot identity stable
    rawCache = raw;
    try {
      const parsed = raw ? JSON.parse(raw) : empty;
      valueCache = validate(parsed) ? parsed : empty;
    } catch {
      valueCache = empty;
    }
    return valueCache;
  }

  function write(next: T) {
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
      memory = null;
    } catch {
      memory = { value: next }; // storage unavailable: lasts until the page is reloaded
    }
    listeners.forEach((l) => l());
  }

  function subscribe(cb: () => void) {
    listeners.add(cb);
    const onStorage = (e: StorageEvent) => e.key === key && cb();
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(cb);
      window.removeEventListener("storage", onStorage);
    };
  }

  function useStore(): T {
    return useSyncExternalStore(subscribe, read, () => empty);
  }

  return { useStore, read, write };
}
