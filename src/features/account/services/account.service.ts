import api from "../../../lib/api";

import type {
  AccountProfile,
  UpdateAccountProfileInput,
} from "../types/account.types";

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export async function getMyAccountProfile(): Promise<AccountProfile> {
  const response = await api.get<ApiResponse<AccountProfile>>(
    "/organization/profile",
  );

  return response.data.data;
}

export async function updateMyAccountProfile(
  input: UpdateAccountProfileInput,
): Promise<AccountProfile> {
  const response = await api.patch<ApiResponse<AccountProfile>>(
    "/organization/profile",
    input,
  );

  return response.data.data;
}
