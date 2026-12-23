import axios from "axios";

export interface ApiValidationDetail {
  path?: string;
  message?: string;
}

export interface ApiErrorResponse {
  success?: boolean;
  message?: string;
  error?:
    | string
    | {
        message?: string;
        details?: ApiValidationDetail[];
      };
}

export function getApiErrorMessage(
  error: unknown,
  fallback = "Something went wrong. Please try again.",
): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const response = error.response?.data;
    const apiError = response?.error;

    if (typeof apiError === "string") {
      return apiError;
    }

    if (apiError?.details?.length) {
      const detailMessages = apiError.details
        .map((detail) => detail.message)
        .filter((message): message is string => Boolean(message));

      if (detailMessages.length > 0) {
        return detailMessages.join(" ");
      }
    }

    return apiError?.message || response?.message || error.message || fallback;
  }

  if (error instanceof Error) {
    return error.message || fallback;
  }

  return fallback;
}
