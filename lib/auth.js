/* auth.js — account storage.
   ⚠ DEMO BACKEND: accounts live in this browser's localStorage (passwords are salted + PBKDF2-hashed,
   never stored in plain text). There is no server, so accounts do not sync between devices.
   To go live, replace the bodies of signup() / login() / logout() / getSession() with calls to your
   real API — the rest of the site only uses these four functions through <AuthProvider>. */

const USERS = "quantan.users";
const SESSION = "quantan.session";

const read = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };

const toHex = (buf) => Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");

async function hashPassword(password, saltHex) {
  if (!globalThis.crypto || !crypto.subtle) throw new Error("Secure browser context required (use https or localhost).");
  const salt = saltHex ? Uint8Array.from(saltHex.match(/../g).map((h) => parseInt(h, 16))) : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 120000, hash: "SHA-256" }, key, 256);
  return { salt: toHex(salt), hash: toHex(bits) };
}

const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email, phone: u.phone });

export function getSession() {
  const s = read(SESSION, null);
  if (!s) return null;
  const u = read(USERS, []).find((x) => x.id === s.id);
  return u ? publicUser(u) : null;
}

export async function signup({ name, phone, email, password }) {
  const users = read(USERS, []);
  const em = email.trim().toLowerCase();
  if (users.some((u) => u.email === em)) return { ok: false, field: "email", error: "An account with this email already exists. Try logging in." };
  const { salt, hash } = await hashPassword(password);
  const user = { id: "u_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), name: name.trim(), email: em, phone: phone.trim(), salt, hash, createdAt: new Date().toISOString() };
  users.push(user);
  if (!write(USERS, users)) return { ok: false, error: "Could not save your account — is browser storage blocked?" };
  write(SESSION, { id: user.id });
  return { ok: true, user: publicUser(user) };
}

export async function login({ email, password }) {
  const em = email.trim().toLowerCase();
  const u = read(USERS, []).find((x) => x.email === em);
  const bad = { ok: false, error: "Incorrect email or password." };
  if (!u) return bad;
  const { hash } = await hashPassword(password, u.salt);
  if (hash !== u.hash) return bad;
  write(SESSION, { id: u.id });
  return { ok: true, user: publicUser(u) };
}

export function logout() {
  try { localStorage.removeItem(SESSION); } catch {}
}
