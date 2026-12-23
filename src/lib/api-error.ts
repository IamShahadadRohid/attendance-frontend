import axios from "axios";

import type { ApiErrorResponse } from "../shared/types/api.types";

export function getApiErrorMessage(
  error: unknown,
  fallback = "Something went wrong. Please try again.",
): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const response = error.response?.data;

    if (response?.errors?.length) {
      const messages = response.errors
        .map((item) => item.message)
        .filter(Boolean);

      if (messages.length > 0) {
        return messages.join(" ");
      }
    }

    return response?.message || error.message || fallback;
  }

  if (error instanceof Error) {
    return error.message || fallback;
  }

  return fallback;
}
