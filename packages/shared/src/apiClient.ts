import { getAccessToken } from "./auth";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
type Options = { headers?: Record<string, string>; body?: any };

const BASE = (import.meta as any)?.env?.VITE_API_BASE_URL ?? "";

async function request<T>(method: HttpMethod, path: string, opts: Options = {}): Promise<T> {
  const token = getAccessToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(opts.headers ?? {})
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
    credentials: "include"
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`HTTP ${res.status}: ${text || res.statusText}`);
  }
  return (await res.json()) as T;
}

export function apiClient(base = BASE) {
  return {
    get: <T = unknown>(path: string, opts?: Options) => request<T>("GET", path, opts),
    post: <T = unknown>(path: string, body?: unknown, opts?: Options) =>
      request<T>("POST", path, { ...opts, body }),
    put: <T = unknown>(path: string, body?: unknown, opts?: Options) =>
      request<T>("PUT", path, { ...opts, body }),
    patch: <T = unknown>(path: string, body?: unknown, opts?: Options) =>
      request<T>("PATCH", path, { ...opts, body }),
    del: <T = unknown>(path: string, opts?: Options) => request<T>("DELETE", path, opts)
  };
}
