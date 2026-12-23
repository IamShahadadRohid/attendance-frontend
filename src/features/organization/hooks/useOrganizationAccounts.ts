import { useQuery } from "@tanstack/react-query";

import { useAuth } from "../../identity/hooks/useAuth";

import { getOrganizationAccounts } from "../services/organization-accounts.service";

import type { OrganizationAccountFilters } from "../types/organization-account.types";

export const organizationAccountsQueryKey = (
  filters: OrganizationAccountFilters,
) => ["organization-accounts", filters] as const;

export function useOrganizationAccounts(
  filters: OrganizationAccountFilters = {},
) {
  const { user } = useAuth();

  const canManageAccounts =
    user?.accountType === "organization" &&
    (user.role === "owner" || user.role === "admin");

  return useQuery({
    queryKey: organizationAccountsQueryKey(filters),
    queryFn: () => getOrganizationAccounts(filters),
    enabled: canManageAccounts,
    placeholderData: (previousData) => previousData,
    staleTime: 30 * 1000,
  });
}
