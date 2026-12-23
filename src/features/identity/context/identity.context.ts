import { createContext } from "react";

import type {
  AccountType,
  AuthenticatedUser,
  LoginCredentials,
} from "../types/identity.types";

export interface IdentityContextValue {
  user: AuthenticatedUser | null;
  accountType: AccountType | null;
  isInitializing: boolean;
  isAuthenticated: boolean;

  login: (input: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
}

export const IdentityContext = createContext<IdentityContextValue | undefined>(
  undefined,
);
