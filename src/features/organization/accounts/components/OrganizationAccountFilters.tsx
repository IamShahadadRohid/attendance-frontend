import type {
  OrganizationAccountFilters,
  OrganizationAccountRole,
  OrganizationAccountStatus,
} from "../../types/organization-account.types";

interface OrganizationMemberFiltersProps {
  filters: OrganizationAccountFilters;
  availableRoles: OrganizationAccountRole[];
  onChange: (filters: Partial<OrganizationAccountFilters>) => void;
}

const selectClassName =
  "w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-red-400 focus:ring-2 focus:ring-red-100";

export default function OrganizationMemberFilters({
  filters,
  availableRoles,
  onChange,
}: OrganizationMemberFiltersProps) {
  const hasFilters = Boolean(filters.search || filters.role || filters.status);

  return (
    <div className="grid grid-cols-1 gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
      <div>
        <label
          htmlFor="organization-account-search"
          className="mb-1.5 block text-xs font-semibold text-gray-500"
        >
          Search accounts
        </label>

        <input
          id="organization-account-search"
          type="search"
          value={filters.search ?? ""}
          onChange={(event) =>
            onChange({ search: event.target.value || undefined })
          }
          placeholder="Name, email or phone"
          className={selectClassName}
        />
      </div>

      <div>
        <label
          htmlFor="organization-account-role"
          className="mb-1.5 block text-xs font-semibold text-gray-500"
        >
          Role
        </label>

        <select
          id="organization-account-role"
          value={filters.role ?? ""}
          onChange={(event) =>
            onChange({
              role: event.target.value
                ? (event.target.value as OrganizationAccountRole)
                : undefined,
            })
          }
          className={selectClassName}
        >
          <option value="">All accessible roles</option>

          {availableRoles.map((role) => (
            <option key={role} value={role}>
              {role.charAt(0).toUpperCase() + role.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="organization-account-status"
          className="mb-1.5 block text-xs font-semibold text-gray-500"
        >
          Status
        </label>

        <select
          id="organization-account-status"
          value={filters.status ?? ""}
          onChange={(event) =>
            onChange({
              status: event.target.value
                ? (event.target.value as OrganizationAccountStatus)
                : undefined,
            })
          }
          className={selectClassName}
        >
          <option value="">All statuses</option>
          <option value="pending_activation">Pending activation</option>
          <option value="active">Active</option>
          <option value="suspended">Suspended</option>
          <option value="deactivated">Deactivated</option>
        </select>
      </div>

      <div className="flex items-end">
        <button
          type="button"
          onClick={() =>
            onChange({
              search: undefined,
              role: undefined,
              status: undefined,
            })
          }
          disabled={!hasFilters}
          className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Clear filters
        </button>
      </div>
    </div>
  );
}
