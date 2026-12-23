import { useState } from "react";

import { useAuth } from "../../identity/hooks/useAuth";

import { useOrganizationAccounts } from "../hooks/useOrganizationAccounts";

import OrganizationAccountTable from "../accounts/components/OrganizationAccountTable";
import CreateOrganizationAccountModal from "../accounts/components/CreateOrganizationAccountModal";

import type {
  OrganizationAccountFilters,
  OrganizationAccountRole,
} from "../types/organization-account.types";
import OrganizationMemberFilters from "../accounts/components/OrganizationAccountFilters";

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;

  return "Something went wrong. Please try again.";
}

export default function OrganizationMembersPage() {
  const { user } = useAuth();

  const organizationRole =
    user?.accountType === "organization" ? user.role : null;

  const canManageAccounts =
    organizationRole === "owner" || organizationRole === "admin";

  const availableRoles: OrganizationAccountRole[] =
    organizationRole === "owner"
      ? ["owner", "admin", "hr"]
      : organizationRole === "admin"
        ? ["hr"]
        : [];

  const [filters, setFilters] = useState<OrganizationAccountFilters>({
    page: 1,
    limit: 20,
  });

  const [showCreateModal, setShowCreateModal] = useState(false);

  const { data, isLoading, isError, error, refetch, isFetching } =
    useOrganizationAccounts(filters);

  const accounts = data?.accounts ?? [];
  const pagination = data?.pagination;

  function handleFilterChange(
    nextFilters: Partial<OrganizationAccountFilters>,
  ) {
    setFilters((current) => ({
      ...current,
      ...nextFilters,
      page: 1,
    }));
  }

  if (!canManageAccounts) {
    return (
      <div className="mx-auto max-w-3xl rounded-xl border border-amber-200 bg-amber-50 p-6">
        <h1 className="text-lg font-bold text-amber-900">
          Permission required
        </h1>

        <p className="mt-2 text-sm text-amber-800">
          Only Organization Owners and Admins can manage organization accounts.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#030708]">
            Organization Accounts
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage the accounts that have access to this organization.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void refetch()}
            disabled={isFetching}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isFetching ? "Refreshing..." : "Refresh"}
          </button>

          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center justify-center rounded-lg bg-[#F40026] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F40026] focus-visible:ring-offset-2"
          >
            Create account
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">
            Matching accounts
          </p>

          <p className="mt-2 text-2xl font-bold text-slate-900">
            {pagination?.total ?? 0}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">
            Accounts on this page
          </p>

          <p className="mt-2 text-2xl font-bold text-slate-900">
            {accounts.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">
            Active on this page
          </p>

          <p className="mt-2 text-2xl font-bold text-emerald-700">
            {accounts.filter((account) => account.status === "active").length}
          </p>
        </div>
      </div>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 p-4 sm:p-5">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Accounts list
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Search and filter accounts available to your role.
            </p>
          </div>

          <div className="mt-4">
            <OrganizationMemberFilters
              filters={filters}
              availableRoles={availableRoles}
              onChange={handleFilterChange}
            />
          </div>
        </div>

        {isError && (
          <div className="m-4 rounded-lg border border-red-200 bg-red-50 p-4">
            <p className="text-sm font-medium text-red-700">
              Could not load organization accounts.
            </p>

            <p className="mt-1 text-xs text-red-600">
              {getErrorMessage(error)}
            </p>

            <button
              type="button"
              onClick={() => void refetch()}
              className="mt-3 text-xs font-semibold text-red-700 underline"
            >
              Try again
            </button>
          </div>
        )}

        <OrganizationAccountTable members={accounts} isLoading={isLoading} />

        {pagination && pagination.totalPages > 1 && (
          <div className="flex flex-col gap-3 border-t border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-500">
              Page {pagination.page} of {pagination.totalPages}
              {" · "}
              {pagination.total} accounts
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={pagination.page <= 1 || isFetching}
                onClick={() =>
                  setFilters((current) => ({
                    ...current,
                    page: Math.max(1, pagination.page - 1),
                  }))
                }
                className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <button
                type="button"
                disabled={
                  pagination.page >= pagination.totalPages || isFetching
                }
                onClick={() =>
                  setFilters((current) => ({
                    ...current,
                    page: Math.min(pagination.totalPages, pagination.page + 1),
                  }))
                }
                className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </section>

      {showCreateModal && (
        <CreateOrganizationAccountModal
          onClose={() => setShowCreateModal(false)}
        />
      )}
    </div>
  );
}
