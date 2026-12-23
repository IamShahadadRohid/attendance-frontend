import { useEffect, useState, type FormEvent } from "react";
import { FiX } from "react-icons/fi";

import type {
  AccountProfile,
  UpdateAccountProfileInput,
} from "../types/account.types";

interface EditAccountProfileFormProps {
  profile: AccountProfile;
  isSaving: boolean;
  errorMessage: string | null;
  onClose: () => void;
  onSubmit: (input: UpdateAccountProfileInput) => Promise<void>;
}

function getDateInputValue(value?: string | null): string {
  if (!value) return "";

  return value.slice(0, 10);
}

export default function EditAccountProfileForm({
  profile,
  isSaving,
  errorMessage,
  onClose,
  onSubmit,
}: EditAccountProfileFormProps) {
  const [fullName, setFullName] = useState(profile.fullName);
  const [designation, setDesignation] = useState(profile.designation);
  const [dateOfBirth, setDateOfBirth] = useState(
    getDateInputValue(profile.dateOfBirth),
  );

  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    setFullName(profile.fullName);
    setDesignation(profile.designation);
    setDateOfBirth(getDateInputValue(profile.dateOfBirth));
  }, [profile]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidationError(null);

    const normalizedName = fullName.trim();
    const normalizedDesignation = designation.trim();

    if (normalizedName.length < 2 || normalizedName.length > 100) {
      setValidationError("Full name must be between 2 and 100 characters.");
      return;
    }

    if (
      normalizedDesignation.length < 2 ||
      normalizedDesignation.length > 100
    ) {
      setValidationError("Designation must be between 2 and 100 characters.");
      return;
    }

    const input: UpdateAccountProfileInput = {};

    if (normalizedName !== profile.fullName) {
      input.fullName = normalizedName;
    }

    if (normalizedDesignation !== profile.designation) {
      input.designation = normalizedDesignation;
    }

    const previousDate = getDateInputValue(profile.dateOfBirth);

    if (dateOfBirth !== previousDate) {
      input.dateOfBirth = dateOfBirth || null;
    }

    if (Object.keys(input).length === 0) {
      onClose();
      return;
    }

    await onSubmit(input);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Edit profile
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Update your personal profile information.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            aria-label="Close"
            className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-6">
          <div>
            <label
              htmlFor="account-full-name"
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              Full name
            </label>

            <input
              id="account-full-name"
              type="text"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              minLength={2}
              maxLength={100}
              required
              disabled={isSaving}
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition focus:border-[#F40026] focus:ring-2 focus:ring-red-100 disabled:bg-gray-50"
            />
          </div>

          <div>
            <label
              htmlFor="account-designation"
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              Designation
            </label>

            <input
              id="account-designation"
              type="text"
              value={designation}
              onChange={(event) => setDesignation(event.target.value)}
              minLength={2}
              maxLength={100}
              required
              disabled={isSaving}
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition focus:border-[#F40026] focus:ring-2 focus:ring-red-100 disabled:bg-gray-50"
            />
          </div>

          <div>
            <label
              htmlFor="account-date-of-birth"
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              Date of birth
            </label>

            <input
              id="account-date-of-birth"
              type="date"
              value={dateOfBirth}
              onChange={(event) => setDateOfBirth(event.target.value)}
              max={new Date().toISOString().slice(0, 10)}
              disabled={isSaving}
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition focus:border-[#F40026] focus:ring-2 focus:ring-red-100 disabled:bg-gray-50"
            />
          </div>

          {(validationError || errorMessage) && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
            >
              {validationError || errorMessage}
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSaving}
              className="rounded-lg bg-[#F40026] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving ? "Saving..." : "Save changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
