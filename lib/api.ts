/**
 * Typed API client for the Hoodies Store backend.
 * All requests include credentials (cookies) for cart session + refresh token.
 * Access token is read from localStorage on every request.
 */

// Empty string so all fetch calls use relative URLs (/api/...).
// Next.js rewrites in next.config.ts proxy these to the backend server,
// keeping everything same-origin and eliminating CORS/CORP issues.
const API_URL = "";

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string
  ) {
    super(message);
  }
}

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("access_token");
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {}),
    },
    credentials: "include", // sends cart_session + refresh_token cookies
  });

  if (!res.ok) {
    if (res.status === 401 && typeof window !== "undefined") {
      localStorage.removeItem("access_token");
      localStorage.removeItem("user");
      window.dispatchEvent(new Event("auth-expired"));
    }
    const body = await res.json().catch(() => ({}));
    throw new ApiError(res.status, body.error ?? "Request failed");
  }

  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

// ── Types ─────────────────────────────────────────────────────────────────────

export interface User {
  id: string;
  email: string;
  name: string | null;
}

export interface CartItem {
  id: string;
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  size: string;
  quantity: number;
}

export interface CartResponse {
  id: string;
  items: CartItem[];
  itemCount: number;
  subtotal: number;
}

export interface OrderItem {
  id: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  size: string;
  quantity: number;
  priceAtTime: number;
}

export interface Order {
  id: string;
  orderNumber: number;
  status: "PENDING" | "PAID" | "FULFILLED" | "CANCELLED";
  total: number;
  createdAt: string;
  customerName: string | null;
  customerEmail: string | null;
  customerPhone: string | null;
  items: OrderItem[];
}

// ── Auth ──────────────────────────────────────────────────────────────────────

export const login = (email: string, password: string) =>
  request<{ accessToken: string; user: User }>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

export const register = (email: string, password: string, name?: string) =>
  request<{ accessToken: string; user: User }>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({ email, password, ...(name ? { name } : {}) }),
  });

export const logout = () =>
  request("/api/auth/logout", { method: "POST" });

export const getMe = () =>
  request<User & { createdAt: string }>("/api/auth/me");

// ── Cart ──────────────────────────────────────────────────────────────────────

export const getCart = () =>
  request<CartResponse>("/api/cart");

export const addCartItem = (productId: string, size: string, quantity = 1) =>
  request<CartResponse>("/api/cart/items", {
    method: "POST",
    body: JSON.stringify({ productId, size, quantity }),
  });

export const updateCartItem = (itemId: string, quantity: number) =>
  request<CartResponse>(`/api/cart/items/${itemId}`, {
    method: "PATCH",
    body: JSON.stringify({ quantity }),
  });

export const removeCartItem = (itemId: string) =>
  request<CartResponse>(`/api/cart/items/${itemId}`, { method: "DELETE" });

// ── Orders ────────────────────────────────────────────────────────────────────

export interface GuestDetails {
  name: string;
  email: string;
  phone?: string;
}

export const createOrder = (guest?: GuestDetails) =>
  request<{ orderId: string; clientSecret: string; order: Order }>(
    "/api/orders",
    { method: "POST", body: JSON.stringify(guest ? { guest } : {}) }
  );

export const getOrder = (orderId: string) =>
  request<Order>(`/api/orders/${orderId}`);
