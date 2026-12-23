import api from "../../../lib/api";

import type {
  ChangeOrganizationAccountStatusInput,
  CreateOrganizationAccountInput,
  CreateOrganizationAccountResponse,
  OrganizationAccountFilters,
  OrganizationAccountListResponse,
  UpdateOrganizationAccountInput,
  UpdateOrganizationAccountResponse,
  ChangeOrganizationAccountStatusResponse,
} from "../types/organization-account.types";

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface ResendOrganizationAccountActivationResponse {
  accountId: string;
  activationPending: boolean;
  activationEmailSent: boolean;
  activationUrl: string;
  activationExpiresAt: string;
}

export interface DeactivateOwnerOrganizationAccountResponse {
  accountId: string;
  status: "deactivated";
}

export async function getOrganizationAccounts(
  filters: OrganizationAccountFilters = {},
): Promise<OrganizationAccountListResponse> {
  const response = await api.get<ApiResponse<OrganizationAccountListResponse>>(
    "/organization/accounts",
    {
      params: filters,
    },
  );

  return response.data.data;
}

export async function createOrganizationAccount(
  input: CreateOrganizationAccountInput,
): Promise<CreateOrganizationAccountResponse> {
  const response = await api.post<
    ApiResponse<CreateOrganizationAccountResponse>
  >("/organization/accounts", input);

  return response.data.data;
}

export async function createOwnerOrganizationAccount(
  input: Omit<CreateOrganizationAccountInput, "role">,
): Promise<CreateOrganizationAccountResponse> {
  const response = await api.post<
    ApiResponse<CreateOrganizationAccountResponse>
  >("/organization/accounts/owners", input);

  return response.data.data;
}

export async function updateOrganizationAccount(
  accountId: string,
  input: UpdateOrganizationAccountInput,
): Promise<UpdateOrganizationAccountResponse> {
  const response = await api.patch<
    ApiResponse<UpdateOrganizationAccountResponse>
  >(`/organization/accounts/${encodeURIComponent(accountId)}`, input);

  return response.data.data;
}

export async function updateOwnerOrganizationAccount(
  accountId: string,
  input: UpdateOrganizationAccountInput,
): Promise<UpdateOrganizationAccountResponse> {
  const response = await api.patch<
    ApiResponse<UpdateOrganizationAccountResponse>
  >(`/organization/accounts/owners/${encodeURIComponent(accountId)}`, input);

  return response.data.data;
}

export async function changeOrganizationAccountStatus(
  accountId: string,
  input: ChangeOrganizationAccountStatusInput,
): Promise<ChangeOrganizationAccountStatusResponse> {
  const response = await api.patch<
    ApiResponse<ChangeOrganizationAccountStatusResponse>
  >(`/organization/accounts/${encodeURIComponent(accountId)}/status`, input);

  return response.data.data;
}

export async function resendOrganizationAccountActivation(
  accountId: string,
): Promise<ResendOrganizationAccountActivationResponse> {
  const response = await api.post<
    ApiResponse<ResendOrganizationAccountActivationResponse>
  >(
    `/organization/accounts/${encodeURIComponent(accountId)}/activation/resend`,
  );

  return response.data.data;
}

export async function deactivateOwnerOrganizationAccount(
  accountId: string,
): Promise<DeactivateOwnerOrganizationAccountResponse> {
  const response = await api.delete<
    ApiResponse<DeactivateOwnerOrganizationAccountResponse>
  >(`/organization/accounts/owners/${encodeURIComponent(accountId)}`);

  return response.data.data;
}
