import api from "../../../lib/api";

import type {
  ChangeOrganizationAccountStatusInput,
  CreateOrganizationAccountInput,
  CreateOrganizationAccountResponse,
  OrganizationAccount,
  OrganizationAccountFilters,
  OrganizationAccountListResponse,
  UpdateOrganizationAccountInput,
} from "../types/organization-account.types";

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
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

export async function updateOrganizationAccount(
  accountId: string,
  input: UpdateOrganizationAccountInput,
): Promise<OrganizationAccount> {
  const response = await api.patch<ApiResponse<OrganizationAccount>>(
    `/organization/accounts/${encodeURIComponent(accountId)}`,
    input,
  );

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
): Promise<{
  activationEmailSent: boolean;
  activationUrl: string;
  activationExpiresAt: string;
}> {
  const response = await api.post<
    ApiResponse<{
      activationEmailSent: boolean;
      activationUrl: string;
      activationExpiresAt: string;
    }>
  >(
    `/organization/accounts/${encodeURIComponent(accountId)}/activation/resend`,
  );

  return response.data.data;
}
