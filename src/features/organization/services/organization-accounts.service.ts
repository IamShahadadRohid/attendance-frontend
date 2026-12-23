import api from "../../../lib/api";

import type {
  ChangeOrganizationAccountStatusInput,
  CreateOrganizationAccountInput,
  CreateOrganizationAccountResponse,
  OrganizationAccount,
  OrganizationAccountFilters,
  OrganizationAccountListResponse,
  UpdateOrganizationAccountInput,
  UpdateOrganizationAccountResponse,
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
): Promise<OrganizationAccount> {
  const response = await api.patch<ApiResponse<OrganizationAccount>>(
    `/organization/accounts/${encodeURIComponent(accountId)}/status`,
    input,
  );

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
