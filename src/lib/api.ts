import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";

import { API_DEFAULTS } from "../shared/constants/api.constants";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("VITE_API_BASE_URL is not configured.");
}

let accessToken: string | null = null;

let unauthorizedHandler: (() => void) | null = null;

let refreshHandler: (() => Promise<string>) | null = null;

let refreshPromise: Promise<string> | null = null;

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

export function setAccessToken(token: string | null): void {
  accessToken = token;
}

export function getAccessToken(): string | null {
  return accessToken;
}

export function setUnauthorizedHandler(handler: (() => void) | null): void {
  unauthorizedHandler = handler;
}

export function setRefreshHandler(
  handler: (() => Promise<string>) | null,
): void {
  refreshHandler = handler;
}

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_DEFAULTS.TIMEOUT_MS,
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
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryableRequestConfig | undefined;

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry
    ) {
      return Promise.reject(error);
    }

    const requestUrl = originalRequest.url ?? "";

    const isAuthenticationEndpoint =
      requestUrl.includes("/auth/platform/login") ||
      requestUrl.includes("/auth/organization/login") ||
      requestUrl.includes("/auth/employee/login") ||
      requestUrl.includes("/auth/platform/refresh") ||
      requestUrl.includes("/auth/organization/refresh") ||
      requestUrl.includes("/auth/employee/refresh");

    if (isAuthenticationEndpoint || !refreshHandler) {
      unauthorizedHandler?.();
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      if (!refreshPromise) {
        refreshPromise = refreshHandler().finally(() => {
          refreshPromise = null;
        });
      }

      const newToken = await refreshPromise;

      originalRequest.headers.Authorization = `Bearer ${newToken}`;

      return api(originalRequest);
    } catch (refreshError) {
      unauthorizedHandler?.();

      return Promise.reject(refreshError);
    }
  },
);

/**
 * Temporary compatibility exports.
 * These all reference the same Axios instance.
 */
export const adminApi = api;
export const employeeApi = api;
export const platformApi = api;

export default api;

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
