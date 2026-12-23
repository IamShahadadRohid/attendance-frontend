import type { OrganizationAccount } from "../types/organization-account.types";

interface OrganizationMemberTableProps {
  members: OrganizationAccount[];
  isLoading?: boolean;
}

const statusStyles: Record<string, string> = {
  pending_activation: "bg-amber-50 text-amber-700",
  active: "bg-emerald-50 text-emerald-700",
  suspended: "bg-orange-50 text-orange-700",
  deactivated: "bg-red-50 text-red-700",
};

function formatLabel(value: string) {
  return value
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function formatDate(value?: string) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function OrganizationMemberTable({
  members,
  isLoading = false,
}: OrganizationMemberTableProps) {
  if (isLoading) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-10 text-center text-sm text-gray-500">
        Loading organization accounts...
      </div>
    );
  }

  if (members.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white px-6 py-14 text-center">
        <h3 className="text-base font-semibold text-gray-800">
          No accounts found
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          No organization accounts match the selected filters.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left">
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr>
              <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Account
              </th>

              <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Contact
              </th>

              <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Role
              </th>

              <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Status
              </th>

              <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Last access
              </th>

              <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Created
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {members.map((account) => {
              const name = account.profile?.fullName || "Profile unavailable";
              const initial = name.charAt(0).toUpperCase();

              return (
                <tr
                  key={account._id}
                  className="transition hover:bg-gray-50/70"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600">
                        {initial}
                      </div>

                      <div className="min-w-0">
                        <p className="font-medium text-gray-900">{name}</p>

                        <p className="mt-0.5 text-xs text-gray-500">
                          {account.profile?.designation || "—"}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm text-gray-700">
                      {account.identity?.email || "—"}
                    </p>

                    <p className="mt-0.5 text-xs text-gray-500">
                      {account.identity?.phone || "—"}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                      {formatLabel(account.role)}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={[
                        "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold",
                        statusStyles[account.status] ??
                          "bg-gray-100 text-gray-700",
                      ].join(" ")}
                    >
                      {formatLabel(account.status)}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-500">
                    {formatDate(account.lastAccessAt)}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-500">
                    {formatDate(account.createdAt)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
