"use client";

import { useSyncExternalStore } from "react";

export const PHOSPHORS = ["green", "amber", "white"] as const;
export type Phosphor = (typeof PHOSPHORS)[number];

const STORAGE_KEY = "phosphor";
const listeners = new Set<() => void>();

export function isPhosphor(value: unknown): value is Phosphor {
  return PHOSPHORS.includes(value as Phosphor);
}

function read(): Phosphor {
  const value = document.documentElement.dataset.phosphor;
  return isPhosphor(value) ? value : "green";
}

export function setPhosphor(value: Phosphor) {
  document.documentElement.dataset.phosphor = value;
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Storage can be unavailable (private mode); the change still applies.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function usePhosphor() {
  return useSyncExternalStore(subscribe, read, () => "green" as Phosphor);
}

/**
 * Inline script that applies the saved phosphor before first paint so
 * there is no flash of the default colour. Rendered in <head>.
 */
export const phosphorInitScript = `try{var p=localStorage.getItem("${STORAGE_KEY}");if(p==="amber"||p==="white")document.documentElement.dataset.phosphor=p}catch(e){}`;
