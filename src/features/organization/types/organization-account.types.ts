export type OrganizationAccountRole = "owner" | "admin" | "hr";

export type OrganizationAccountStatus =
  | "pending_activation"
  | "active"
  | "suspended"
  | "deactivated";

export interface OrganizationAccountIdentity {
  _id: string;
  email?: string;
  phone: string;
  status: "pending" | "active" | "suspended" | "locked" | "deactivated";
}

export interface OrganizationAccountProfile {
  _id: string;
  organizationAccountId: string;
  fullName: string;
  designation: string;
  photoFileId?: string;
  dateOfBirth?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrganizationAccount {
  _id: string;
  identityId: string;
  organizationId: string;
  role: OrganizationAccountRole;
  status: OrganizationAccountStatus;
  createdByIdentityId: string;
  lastAccessAt?: string;
  createdAt: string;
  updatedAt: string;
  identity: OrganizationAccountIdentity | null;
  profile: OrganizationAccountProfile | null;
}

export interface OrganizationAccountPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface OrganizationAccountListResponse {
  accounts: OrganizationAccount[];
  pagination: OrganizationAccountPagination;
}

export interface OrganizationAccountFilters {
  page?: number;
  limit?: number;
  role?: OrganizationAccountRole;
  status?: OrganizationAccountStatus;
  search?: string;
}

export interface CreateOrganizationAccountInput {
  email: string;
  phone: string;
  role: OrganizationAccountRole;
  profile: {
    fullName: string;
    designation: string;
  };
}

export interface CreateOrganizationAccountResponse {
  accountId: string;
  identityId: string;
  activationPending: boolean;
  activationEmailSent: boolean;
  activationUrl: string;
  activationExpiresAt: string;
}

export interface UpdateOrganizationAccountInput {
  fullName?: string;
  designation?: string;
}

export interface ChangeOrganizationAccountStatusInput {
  status: "active" | "suspended" | "deactivated";
}

export interface UpdateOrganizationAccountResponse {
  accountId: string;
  role?: OrganizationAccountRole;
  profile: OrganizationAccountProfile;
}

export interface ChangeOrganizationAccountStatusResponse {
  accountId: string;
  role: OrganizationAccountRole;
  previousStatus: OrganizationAccountStatus;
  status: "active" | "suspended" | "deactivated";
}
