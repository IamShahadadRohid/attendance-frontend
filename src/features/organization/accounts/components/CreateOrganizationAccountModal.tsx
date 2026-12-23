import axios from "axios";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FiCheckCircle, FiCopy, FiX } from "react-icons/fi";

import { useAuth } from "../../../identity/hooks/useAuth";

import {
  createOrganizationAccount,
  createOwnerOrganizationAccount,
} from "../../services/organization-accounts.service";

import type {
  CreateOrganizationAccountInput,
  CreateOrganizationAccountResponse,
  OrganizationAccountRole,
} from "../../types/organization-account.types";

interface CreateOrganizationAccountModalProps {
  onClose: () => void;
}

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    return (
      error.response?.data?.message ??
      error.response?.data?.error ??
      "Could not create the organization account."
    );
  }

  return error instanceof Error
    ? error.message
    : "Could not create the organization account.";
}

export default function CreateOrganizationAccountModal({
  onClose,
}: CreateOrganizationAccountModalProps) {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const organizationRole =
    user?.accountType === "organization" ? user.role : null;

  const availableRoles: OrganizationAccountRole[] =
    organizationRole === "owner"
      ? ["owner", "admin", "hr"]
      : organizationRole === "admin"
        ? ["hr"]
        : [];

  const [fullName, setFullName] = useState("");
  const [designation, setDesignation] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<OrganizationAccountRole>(
    availableRoles[0] ?? "hr",
  );

  const [result, setResult] =
    useState<CreateOrganizationAccountResponse | null>(null);

  const [copyMessage, setCopyMessage] = useState("");

  const createMutation = useMutation({
    mutationFn: (input: CreateOrganizationAccountInput) => {
      if (input.role === "owner") {
        const { role: _role, ...ownerInput } = input;

        return createOwnerOrganizationAccount(ownerInput);
      }

      return createOrganizationAccount(input);
    },

    onSuccess: async (response) => {
      setResult(response);

      await queryClient.invalidateQueries({
        queryKey: ["organization-accounts"],
      });
    },
  });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const input: CreateOrganizationAccountInput = {
      email: email.trim(),
      phone: phone.trim(),
      role,
      profile: {
        fullName: fullName.trim(),
        designation: designation.trim(),
      },
    };

    await createMutation.mutateAsync(input);
  }

  async function handleCopyActivationUrl() {
    if (!result?.activationUrl) return;

    try {
      await navigator.clipboard.writeText(result.activationUrl);
      setCopyMessage("Activation link copied.");
    } catch {
      setCopyMessage("Could not copy automatically. Select and copy the link.");
    }
  }

  if (availableRoles.length === 0) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
        <section
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-account-title"
          className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
        >
          <div className="flex items-center justify-between">
            <h2
              id="create-account-title"
              className="text-lg font-bold text-slate-900"
            >
              Permission required
            </h2>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
            >
              <FiX size={19} />
            </button>
          </div>

          <p className="mt-4 text-sm text-slate-600">
            Your organization role does not have permission to create accounts.
          </p>
        </section>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-account-title"
        className="my-auto w-full max-w-xl overflow-hidden rounded-xl bg-white shadow-xl"
      >
        <div className="flex items-start justify-between border-b border-slate-200 px-5 py-4 sm:px-6">
          <div>
            <h2
              id="create-account-title"
              className="text-lg font-bold text-slate-900"
            >
              {result ? "Account created" : "Create organization account"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {result
                ? "The account has been created successfully."
                : "Create an account and send its activation invitation."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={createMutation.isPending}
            aria-label="Close modal"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
          >
            <FiX size={19} />
          </button>
        </div>

        {result ? (
          <div className="space-y-5 p-5 sm:p-6">
            <div className="flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <FiCheckCircle className="mt-0.5 shrink-0 text-emerald-600" />

              <div>
                <p className="text-sm font-semibold text-emerald-800">
                  Organization account created
                </p>

                <p className="mt-1 text-xs text-emerald-700">
                  The account is pending activation.
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 p-4">
              <p className="text-sm font-semibold text-slate-800">
                Activation email
              </p>

              <p className="mt-1 text-sm text-slate-600">
                {result.activationEmailSent
                  ? "Activation email was sent successfully."
                  : "Email delivery failed. Share the activation link manually."}
              </p>
            </div>

            <div>
              <label
                htmlFor="organization-activation-url"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Activation URL
              </label>

              <div className="flex gap-2">
                <input
                  id="organization-activation-url"
                  type="text"
                  readOnly
                  value={result.activationUrl}
                  className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-700 outline-none"
                />

                <button
                  type="button"
                  onClick={() => void handleCopyActivationUrl()}
                  className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  <FiCopy size={15} />
                  Copy
                </button>
              </div>

              {copyMessage && (
                <p className="mt-2 text-xs text-slate-500">{copyMessage}</p>
              )}
            </div>

            <p className="text-xs text-slate-500">
              Expires: {new Date(result.activationExpiresAt).toLocaleString()}
            </p>

            <div className="flex justify-end border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg bg-[#F40026] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:p-6">
            <div>
              <label
                htmlFor="organization-account-full-name"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Full name
              </label>

              <input
                id="organization-account-full-name"
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                minLength={2}
                maxLength={100}
                required
                disabled={createMutation.isPending}
                className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#F40026] focus:ring-2 focus:ring-red-100 disabled:bg-slate-50"
              />
            </div>

            <div>
              <label
                htmlFor="organization-account-designation"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Designation
              </label>

              <input
                id="organization-account-designation"
                type="text"
                value={designation}
                onChange={(event) => setDesignation(event.target.value)}
                minLength={2}
                maxLength={100}
                required
                disabled={createMutation.isPending}
                placeholder="e.g. HR Manager"
                className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#F40026] focus:ring-2 focus:ring-red-100 disabled:bg-slate-50"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="organization-account-email"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Email
                </label>

                <input
                  id="organization-account-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  disabled={createMutation.isPending}
                  autoComplete="email"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#F40026] focus:ring-2 focus:ring-red-100 disabled:bg-slate-50"
                />
              </div>

              <div>
                <label
                  htmlFor="organization-account-phone"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Phone
                </label>

                <input
                  id="organization-account-phone"
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  minLength={7}
                  maxLength={20}
                  required
                  disabled={createMutation.isPending}
                  autoComplete="tel"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#F40026] focus:ring-2 focus:ring-red-100 disabled:bg-slate-50"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="organization-account-role"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Account role
              </label>

              <select
                id="organization-account-role"
                value={role}
                onChange={(event) =>
                  setRole(event.target.value as OrganizationAccountRole)
                }
                disabled={createMutation.isPending}
                className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#F40026] focus:ring-2 focus:ring-red-100 disabled:bg-slate-50"
              >
                {availableRoles.map((availableRole) => (
                  <option key={availableRole} value={availableRole}>
                    {availableRole === "hr"
                      ? "HR"
                      : availableRole.charAt(0).toUpperCase() +
                        availableRole.slice(1)}
                  </option>
                ))}
              </select>

              {organizationRole === "admin" && (
                <p className="mt-1.5 text-xs text-slate-500">
                  Admins can create HR accounts only.
                </p>
              )}
            </div>

            {createMutation.isError && (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              >
                {getErrorMessage(createMutation.error)}
              </p>
            )}

            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                disabled={createMutation.isPending}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={createMutation.isPending}
                className="rounded-lg bg-[#F40026] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {createMutation.isPending ? "Creating..." : "Create account"}
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
