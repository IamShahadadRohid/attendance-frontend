import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("VITE_API_BASE_URL is not configured.");
}

/**
 * Access token is kept in memory only.
 * It will be populated by the unified authentication service.
 */
let accessToken: string | null = null;

let unauthorizedHandler: (() => void) | null = null;

export function setAccessToken(token: string | null): void {
  accessToken = token;
}

export function getAccessToken(): string | null {
  return accessToken;
}

/**
 * AuthProvider can register a handler for authentication failures.
 * Refresh orchestration will be implemented in Phase 2.
 */
export function setUnauthorizedHandler(handler: (() => void) | null): void {
  unauthorizedHandler = handler;
}

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    Accept: "application/json",
  },
});

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  } else {
    delete config.headers.Authorization;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      unauthorizedHandler?.();
    }

    return Promise.reject(error);
  },
);

/**
 * Temporary compatibility exports.
 * All three names reference the same Axios instance.
 * They will be removed after the unified auth migration.
 */
export const adminApi = api;
export const employeeApi = api;
export const platformApi = api;

export default api;

/**
 * Builds an organization-scoped API path.
 *
 * Example:
 * organizationApiPath("organizationId", "/employees")
 * => "/organizations/organizationId/employees"
 */
export function organizationApiPath(
  organizationId: string,
  path: string,
): string {
  if (!organizationId.trim()) {
    throw new Error("An active organization is required.");
  }

  const normalizedPath = path.replace(/^\/+/, "");

  if (!normalizedPath) {
    throw new Error("An organization API path is required.");
  }

  return `/organizations/${encodeURIComponent(organizationId)}/${normalizedPath}`;
}
