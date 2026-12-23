import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { FiX } from "react-icons/fi";

import { useAuth } from "../../../identity/hooks/useAuth";
import type {
  OrganizationAccount,
  UpdateOrganizationAccountInput,
} from "../../types/organization-account.types";
import {
  updateOrganizationAccount,
  updateOwnerOrganizationAccount,
} from "../../services/organization-accounts.service";

interface EditOrganizationMemberModalProps {
  account: OrganizationAccount;
  onClose: () => void;
}

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    return (
      error.response?.data?.message ??
      error.response?.data?.error ??
      "Could not update organization account."
    );
  }

  return error instanceof Error
    ? error.message
    : "Could not update organization account.";
}

export default function EditOrganizationMemberModal({
  account,
  onClose,
}: EditOrganizationMemberModalProps) {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const actorRole = user?.accountType === "organization" ? user.role : null;

  const canEdit =
    actorRole === "owner" || (actorRole === "admin" && account.role === "hr");

  const [fullName, setFullName] = useState(account.profile?.fullName ?? "");

  const [designation, setDesignation] = useState(
    account.profile?.designation ?? "",
  );

  const updateMutation = useMutation({
    mutationFn: (input: UpdateOrganizationAccountInput) => {
      if (account.role === "owner") {
        return updateOwnerOrganizationAccount(account._id, input);
      }

      return updateOrganizationAccount(account._id, input);
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["organization-accounts"],
      });

      onClose();
    },
  });

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const input: UpdateOrganizationAccountInput = {
      fullName: fullName.trim(),
      designation: designation.trim(),
    };

    updateMutation.mutate(input);
  }

  if (!canEdit || account.status === "deactivated") {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-organization-account-title"
        className="my-auto w-full max-w-lg overflow-hidden rounded-xl bg-white shadow-xl"
      >
        <div className="flex items-start justify-between border-b border-slate-200 px-5 py-4 sm:px-6">
          <div>
            <h2
              id="edit-organization-account-title"
              className="text-lg font-bold text-slate-900"
            >
              Edit organization account
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Update account profile information.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={updateMutation.isPending}
            aria-label="Close modal"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
          >
            <FiX size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-5 p-5 sm:p-6">
            {updateMutation.isError && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              >
                {getErrorMessage(updateMutation.error)}
              </div>
            )}

            <div>
              <label
                htmlFor="edit-organization-account-name"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Full name
              </label>

              <input
                id="edit-organization-account-name"
                type="text"
                minLength={2}
                maxLength={100}
                required
                value={fullName}
                onChange={(event) => {
                  setFullName(event.target.value);
                  updateMutation.reset();
                }}
                className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="edit-organization-account-designation"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Designation
              </label>

              <input
                id="edit-organization-account-designation"
                type="text"
                minLength={2}
                maxLength={100}
                required
                value={designation}
                onChange={(event) => {
                  setDesignation(event.target.value);
                  updateMutation.reset();
                }}
                className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="rounded-lg bg-slate-50 p-3">
              <p className="text-xs text-slate-500">Account role</p>
              <p className="mt-1 text-sm font-semibold capitalize text-slate-800">
                {account.role}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Role, email and phone cannot be changed here.
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-200 px-5 py-4 sm:px-6">
            <button
              type="button"
              onClick={onClose}
              disabled={updateMutation.isPending}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={
                updateMutation.isPending ||
                !fullName.trim() ||
                !designation.trim()
              }
              className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {updateMutation.isPending ? "Saving..." : "Save changes"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
