import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { normalizeProject, type ApiProject } from "./types";

export const sessionCookie = "rezwan_portfolio_session";

export class ApiError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

export function apiConfigured() {
  return Boolean(process.env.PORTFOLIO_API_URL?.trim());
}

export async function api<T>(path: string, { method = "GET", body, token }: {
  method?: string;
  body?: FormData | object;
  token?: string;
} = {}): Promise<T> {
  const base = process.env.PORTFOLIO_API_URL?.trim().replace(/\/+$/, "");
  if (!base) throw new ApiError("Set PORTFOLIO_API_URL to connect the portfolio backend.", 503);

  const headers = new Headers({ Accept: "application/json" });
  if (token) headers.set("Authorization", `Bearer ${token}`);
  const multipart = body instanceof FormData;
  if (body && !multipart) headers.set("Content-Type", "application/json");

  let response: Response;
  try {
    response = await fetch(`${base}/${path}`, {
      method,
      headers,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(12000),
      body: multipart ? body : body && JSON.stringify(body),
    });
  } catch {
    throw new ApiError("The portfolio backend is currently unavailable.", 503);
  }

  if (response.status === 204 && method === "DELETE") return undefined as T;

  const envelope = await response.json().catch(() => null);
  if (!response.ok || envelope?.success !== true) {
    const message = response.status >= 500 ? "The portfolio backend could not complete this request."
      : envelope?.message || "The portfolio backend returned an unexpected response.";
    throw new ApiError(message, response.ok ? 502 : response.status);
  }
  return envelope.data as T;
}

export async function adminApi<T>(path: string, options: Omit<NonNullable<Parameters<typeof api>[1]>, "token"> = {}) {
  const token = (await cookies()).get(sessionCookie)?.value;
  if (!token) redirect("/admin/login");

  try {
    return await api<T>(path, { ...options, token });
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) redirect("/admin/login?expired=1");
    throw error;
  }
}

export async function getAdminProject(id: string) {
  const projects = await adminApi<ApiProject[]>("projects/all");
  const project = projects.find(item => item.id === id);
  return project ? normalizeProject(project) : null;
}
