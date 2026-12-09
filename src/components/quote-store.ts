"use client";
import { useSyncExternalStore } from "react";
import { normalizeQuote, type QuoteItem } from "@/lib/products";
const KEY = "amardeep:quote:v1";
const EMPTY: QuoteItem[] = [];
let cache = EMPTY;
let raw: string | null = null;
function snapshot() {
  try {
    const next = localStorage.getItem(KEY);
    if (next !== raw) { raw = next; cache = normalizeQuote(JSON.parse(next || "[]")); }
  } catch { /* Memory remains usable if storage is unavailable. */ }
  return cache;
}
function subscribe(fn: () => void) {
  window.addEventListener("storage", fn); window.addEventListener(KEY, fn);
  return () => { window.removeEventListener("storage", fn); window.removeEventListener(KEY, fn); };
}
export function updateQuote(items: QuoteItem[]) {
  cache = normalizeQuote(items);
  try { raw = JSON.stringify(cache); localStorage.setItem(KEY, raw); } catch { /* Session fallback. */ }
  window.dispatchEvent(new Event(KEY));
}
export function useQuoteList() {
  const items = useSyncExternalStore(subscribe, snapshot, () => EMPTY);
  return { items, add(id: string) { const current = snapshot(); if (!current.some(i => i.id === id)) updateQuote([...current, { id, quantity: 1 }]); },
    remove(id: string) { updateQuote(snapshot().filter(i => i.id !== id)); },
    quantity(id: string, quantity: number) { if (Number.isInteger(quantity) && quantity > 0 && quantity <= 9999) updateQuote(snapshot().map(i => i.id === id ? { id, quantity } : i)); } };
}
