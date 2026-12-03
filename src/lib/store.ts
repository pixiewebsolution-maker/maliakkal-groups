"use client";

import { useSyncExternalStore } from "react";

/**
 * Cart, wishlist and sent orders, kept in this browser's localStorage.
 * There is no server yet: orders are sent to us over WhatsApp.
 */

export type CartLine = { id: string; qty: number };
export type SavedOrder = {
  id: string;
  date: string;
  lines: { id: string; name: string; qty: number; price: number | null }[];
  total: number;
  name: string;
  phone: string;
};

type State = { cart: CartLine[]; wishlist: string[]; orders: SavedOrder[] };

const KEY = "maliakkal-shop-v1";
const EMPTY: State = { cart: [], wishlist: [], orders: [] };

let state: State = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = { ...EMPTY, ...JSON.parse(raw) };
  } catch {
    state = EMPTY;
  }
  // Keep tabs in step with each other.
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return;
    try {
      state = e.newValue ? { ...EMPTY, ...JSON.parse(e.newValue) } : EMPTY;
    } catch {
      state = EMPTY;
    }
    listeners.forEach((l) => l());
  });
}

function save(next: State) {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage full or blocked: keep working in memory.
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  load();
  listeners.add(l);
  return () => listeners.delete(l);
}

const getSnapshot = () => {
  load();
  return state;
};
const getServerSnapshot = () => EMPTY;

export function useShop() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export const shop = {
  add(id: string, qty = 1) {
    const has = state.cart.some((l) => l.id === id);
    const cart = has
      ? state.cart.map((l) => (l.id === id ? { ...l, qty: Math.min(99, l.qty + qty) } : l))
      : [...state.cart, { id, qty }];
    save({ ...state, cart });
  },
  setQty(id: string, qty: number) {
    const cart = state.cart
      .map((l) => (l.id === id ? { ...l, qty: Math.max(0, Math.min(99, qty)) } : l))
      .filter((l) => l.qty > 0);
    save({ ...state, cart });
  },
  remove(id: string) {
    save({ ...state, cart: state.cart.filter((l) => l.id !== id) });
  },
  clearCart() {
    save({ ...state, cart: [] });
  },
  toggleWish(id: string) {
    const has = state.wishlist.includes(id);
    save({ ...state, wishlist: has ? state.wishlist.filter((w) => w !== id) : [...state.wishlist, id] });
  },
  addOrder(order: SavedOrder) {
    save({ ...state, cart: [], orders: [order, ...state.orders].slice(0, 30) });
  },
  forgetOrders() {
    save({ ...state, orders: [] });
  },
};

export function newOrderId() {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rand = new Uint32Array(1);
  crypto.getRandomValues(rand);
  return `MG-${ymd}-${(rand[0] % 9000 + 1000).toString()}`;
}
