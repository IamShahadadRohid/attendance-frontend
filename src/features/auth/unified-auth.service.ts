import api, { getAccessToken, setAccessToken } from "../../lib/api";

import type {
  AccountType,
  AuthApiSuccess,
  AuthenticatedUser,
  AuthTokenData,
  LoginCredentials,
} from "./unified-auth.types";

const ACCOUNT_TYPE_KEY = "hrms_account_type";

const LOGIN_ENDPOINTS: Record<AccountType, string> = {
  platform: "/auth/platform/login",
  organization: "/auth/organization/login",
  employee: "/auth/employee/login",
};

const REFRESH_ENDPOINTS: Record<AccountType, string> = {
  platform: "/auth/platform/refresh",
  organization: "/auth/organization/refresh",
  employee: "/auth/employee/refresh",
};

export function getStoredAccountType(): AccountType | null {
  const value = localStorage.getItem(ACCOUNT_TYPE_KEY);

  if (
    value === "platform" ||
    value === "organization" ||
    value === "employee"
  ) {
    return value;
  }

  return null;
}

function storeAccountType(accountType: AccountType): void {
  localStorage.setItem(ACCOUNT_TYPE_KEY, accountType);
}

export function clearAuthentication(): void {
  setAccessToken(null);
  localStorage.removeItem(ACCOUNT_TYPE_KEY);
}

export async function login(input: LoginCredentials): Promise<AuthTokenData> {
  const { accountType, credentials } = input;

  const response = await api.post<AuthApiSuccess<AuthTokenData>>(
    LOGIN_ENDPOINTS[accountType],
    {
      accountType,
      ...credentials,
    },
  );

  const result = response.data.data;

  setAccessToken(result.accessToken);
  storeAccountType(accountType);

  return result;
}

export async function refreshAccessToken(
  accountType: AccountType,
): Promise<AuthTokenData> {
  const response = await api.post<AuthApiSuccess<AuthTokenData>>(
    REFRESH_ENDPOINTS[accountType],
  );

  const result = response.data.data;

  setAccessToken(result.accessToken);
  storeAccountType(accountType);

  return result;
}

export async function getCurrentUser(): Promise<AuthenticatedUser> {
  const response =
    await api.get<AuthApiSuccess<{ user: AuthenticatedUser }>>("/auth/me");

  return response.data.data.user;
}

export async function logout(): Promise<void> {
  try {
    await api.post("/auth/logout");
  } finally {
    clearAuthentication();
  }
}

export async function logoutAll(): Promise<void> {
  try {
    await api.post("/auth/logout-all");
  } finally {
    clearAuthentication();
  }
}

export function getCurrentAccessToken(): string | null {
  return getAccessToken();
}
