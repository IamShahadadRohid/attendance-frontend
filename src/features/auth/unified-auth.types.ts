export type AccountType = "platform" | "organization" | "employee";

export type AuthenticatedRole =
  | "owner"
  | "admin"
  | "hr"
  | "employee"
  | "super_admin";

export interface AuthenticatedUser {
  identityId: string;
  sessionId: string;
  accountType: AccountType;
  accountId: string;
  organizationId?: string;
  role: AuthenticatedRole;
  securityVersion?: number;
}

export interface AuthTokenData {
  user: AuthenticatedUser;
  accessToken: string;
  accessTokenExpiresAt: string;
}

export interface EmailLoginCredentials {
  email: string;
  password: string;
}

export interface EmployeeLoginCredentials {
  phone: string;
  password: string;
}

export type LoginCredentials =
  | {
      accountType: "platform" | "organization";
      credentials: EmailLoginCredentials;
    }
  | {
      accountType: "employee";
      credentials: EmployeeLoginCredentials;
    };

export interface AuthApiSuccess<T> {
  success: true;
  message: string;
  data: T;
}
