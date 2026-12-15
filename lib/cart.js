/* cart.js — cart + order storage (browser localStorage).
   ⚠ DEMO BACKEND: orders are saved in this browser only. In placeOrder() send the order to your
   API / payment gateway instead (or in addition). */
import { QUANTAN } from "./data";

const CART = "quantan.cart";
const ORDERS = "quantan.orders";

const read = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

export const MAX_QTY = 99;

/* keep only known products with a sane quantity */
export function loadCart() {
  const raw = read(CART, []);
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((i) => i && QUANTAN.products[i.id])
    .map((i) => ({ id: i.id, qty: Math.min(MAX_QTY, Math.max(1, parseInt(i.qty, 10) || 1)) }));
}
export const saveCart = (items) => write(CART, items);

export function priceLines(items) {
  const lines = items.map((i) => {
    const p = QUANTAN.products[i.id];
    return { ...i, product: p, unit: p.priceNum, total: p.priceNum * i.qty };
  });
  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  return { lines, subtotal, count };
}

export function placeOrder({ user, items, customer, address, payment, note }) {
  const { lines, subtotal } = priceLines(items);
  const order = {
    id: "QTN-" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase(),
    userId: user ? user.id : null,
    createdAt: new Date().toISOString(),
    status: "Awaiting confirmation",
    payment,
    note: note || "",
    customer,
    address,
    items: lines.map((l) => ({ id: l.id, name: l.product.name, qty: l.qty, unit: l.unit, total: l.total })),
    subtotal,
    delivery: 0,
    total: subtotal,
  };
  const all = read(ORDERS, []);
  all.push(order);
  write(ORDERS, all);
  return order;
}
