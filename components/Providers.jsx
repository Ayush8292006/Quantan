"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import * as authApi from "@/lib/auth";
import { loadCart, saveCart, priceLines, MAX_QTY } from "@/lib/cart";

const AuthCtx = createContext(null);
const CartCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);
export const useCart = () => useContext(CartCtx);

export default function Providers({ children }) {
  /* ---------- auth ---------- */
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  useEffect(() => {
    setUser(authApi.getSession());
    setAuthReady(true);
    const onStorage = (e) => { if (e.key === "quantan.session" || e.key === "quantan.users") setUser(authApi.getSession()); };
    addEventListener("storage", onStorage);
    return () => removeEventListener("storage", onStorage);
  }, []);

  const signup = useCallback(async (data) => { const r = await authApi.signup(data); if (r.ok) setUser(r.user); return r; }, []);
  const login = useCallback(async (data) => { const r = await authApi.login(data); if (r.ok) setUser(r.user); return r; }, []);
  const logout = useCallback(() => { authApi.logout(); setUser(null); }, []);
  const auth = useMemo(() => ({ user, ready: authReady, signup, login, logout }), [user, authReady, signup, login, logout]);

  /* ---------- cart ---------- */
  const [items, setItems] = useState([]);
  const [cartReady, setCartReady] = useState(false);
  useEffect(() => {
    setItems(loadCart());
    setCartReady(true);
    const onStorage = (e) => { if (e.key === "quantan.cart") setItems(loadCart()); };
    addEventListener("storage", onStorage);
    return () => removeEventListener("storage", onStorage);
  }, []);

  const commit = useCallback((fn) => setItems((prev) => { const next = fn(prev); saveCart(next); return next; }), []);
  const add = useCallback((id, qty = 1) => commit((p) => {
    const f = p.find((i) => i.id === id);
    return f ? p.map((i) => (i.id === id ? { ...i, qty: Math.min(MAX_QTY, i.qty + qty) } : i)) : [...p, { id, qty: Math.min(MAX_QTY, qty) }];
  }), [commit]);
  const setQty = useCallback((id, qty) => commit((p) => (qty < 1 ? p.filter((i) => i.id !== id) : p.map((i) => (i.id === id ? { ...i, qty: Math.min(MAX_QTY, qty) } : i)))), [commit]);
  const remove = useCallback((id) => commit((p) => p.filter((i) => i.id !== id)), [commit]);
  const clear = useCallback(() => commit(() => []), [commit]);

  const cart = useMemo(() => ({ items, ready: cartReady, ...priceLines(items), add, setQty, remove, clear }), [items, cartReady, add, setQty, remove, clear]);

  return (
    <AuthCtx.Provider value={auth}>
      <CartCtx.Provider value={cart}>{children}</CartCtx.Provider>
    </AuthCtx.Provider>
  );
}
