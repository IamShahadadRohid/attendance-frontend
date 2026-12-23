export type AccountType = "platform" | "organization" | "employee";

export type PlatformRole = "super_admin" | "admin" | "support";

export type OrganizationRole = "owner" | "admin" | "hr";

export type AuthenticatedRole = PlatformRole | OrganizationRole | "employee";

interface BaseAuthenticatedUser {
  identityId: string;
  sessionId: string;
  accountId: string;
}

export interface PlatformAuthenticatedUser extends BaseAuthenticatedUser {
  accountType: "platform";
  role: PlatformRole;
  securityVersion: number;
}

export interface OrganizationAuthenticatedUser extends BaseAuthenticatedUser {
  accountType: "organization";
  organizationId: string;
  role: OrganizationRole;
}

export interface EmployeeAuthenticatedUser extends BaseAuthenticatedUser {
  accountType: "employee";
  organizationId: string;
  role: "employee";
}

export type AuthenticatedUser =
  | PlatformAuthenticatedUser
  | OrganizationAuthenticatedUser
  | EmployeeAuthenticatedUser;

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
