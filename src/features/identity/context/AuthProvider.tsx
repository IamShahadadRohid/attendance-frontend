import { useCallback, useEffect, useState, type ReactNode } from "react";

import { setRefreshHandler, setUnauthorizedHandler } from "../../../lib/api";

import {
  clearAuthentication,
  getStoredAccountType,
  login as loginRequest,
  logout as logoutRequest,
  refreshAccessToken,
} from "../services/identity.service";

import { IdentityContext } from "./identity.context";

import type {
  AccountType,
  AuthenticatedUser,
  LoginCredentials,
} from "../types/identity.types";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthenticatedUser | null>(null);
  const [accountType, setAccountType] = useState<AccountType | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    let cancelled = false;

    setRefreshHandler(async () => {
      const storedAccountType = getStoredAccountType();

      if (!storedAccountType) {
        throw new Error("Authentication session is unavailable.");
      }

      const result = await refreshAccessToken(storedAccountType);

      if (!cancelled) {
        setUser(result.user);
        setAccountType(storedAccountType);
      }

      return result.accessToken;
    });

    setUnauthorizedHandler(() => {
      clearAuthentication();

      if (!cancelled) {
        setUser(null);
        setAccountType(null);
      }
    });

    async function initializeAuthentication() {
      const storedAccountType = getStoredAccountType();

      if (!storedAccountType) {
        if (!cancelled) {
          setIsInitializing(false);
        }

        return;
      }

      try {
        const result = await refreshAccessToken(storedAccountType);

        if (!cancelled) {
          setUser(result.user);
          setAccountType(storedAccountType);
        }
      } catch {
        clearAuthentication();

        if (!cancelled) {
          setUser(null);
          setAccountType(null);
        }
      } finally {
        if (!cancelled) {
          setIsInitializing(false);
        }
      }
    }

    void initializeAuthentication();

    return () => {
      cancelled = true;
      setRefreshHandler(null);
      setUnauthorizedHandler(null);
    };
  }, []);

  const login = useCallback(async (input: LoginCredentials) => {
    const result = await loginRequest(input);

    setUser(result.user);
    setAccountType(input.accountType);
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutRequest();
    } finally {
      setUser(null);
      setAccountType(null);
    }
  }, []);

  return (
    <IdentityContext.Provider
      value={{
        user,
        accountType,
        isInitializing,
        isAuthenticated: Boolean(user),
        login,
        logout,
      }}
    >
      {children}
    </IdentityContext.Provider>
  );
}
