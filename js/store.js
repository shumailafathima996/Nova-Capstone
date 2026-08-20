// js/store.js
// Single source of truth for cart state. Persists to localStorage and
// notifies subscribers (e.g. the navbar badge) whenever it changes.

const STORAGE_KEY = "nova-cart";

let items = loadFromStorage();
const subscribers = [];

function loadFromStorage() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.warn("Nova: could not read saved cart.", e);
    return [];
  }
}

function saveToStorage() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.warn("Nova: could not save cart.", e);
  }
}

function notify() {
  saveToStorage();
  subscribers.forEach((fn) => fn(getItems()));
}

export function subscribe(fn) {
  subscribers.push(fn);
  return () => {
    const i = subscribers.indexOf(fn);
    if (i > -1) subscribers.splice(i, 1);
  };
}

export function getItems() {
  return items.slice();
}

export function addItem(product, qty = 1) {
  const existing = items.find((i) => i.id === product.id);
  if (existing) {
    existing.qty += qty;
  } else {
    items.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      qty
    });
  }
  notify();
}

export function updateQty(id, qty) {
  const item = items.find((i) => i.id === id);
  if (!item) return;
  if (qty <= 0) {
    removeItem(id);
    return;
  }
  item.qty = qty;
  notify();
}

export function removeItem(id) {
  items = items.filter((i) => i.id !== id);
  notify();
}

export function clearCart() {
  items = [];
  notify();
}

export function getCount() {
  return items.reduce((sum, i) => sum + i.qty, 0);
}

export function getSubtotal() {
  return items.reduce((sum, i) => sum + i.qty * i.price, 0);
}
