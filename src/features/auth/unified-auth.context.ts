import { createContext } from "react";

import type {
  AccountType,
  AuthenticatedUser,
  LoginCredentials,
} from "./unified-auth.types";

export interface UnifiedAuthContextValue {
  user: AuthenticatedUser | null;
  accountType: AccountType | null;
  isInitializing: boolean;
  isAuthenticated: boolean;

  login: (input: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
}

export const UnifiedAuthContext = createContext<
  UnifiedAuthContextValue | undefined
>(undefined);
