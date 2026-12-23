import type { ReactNode } from "react";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { AuthProvider as LegacyAuthProvider } from "../../features/auth/AuthContext";
import { PlatformAuthProvider } from "../../features/platform-auth/PlatformAuthContext";

import { AuthProvider } from "../../features/identity/context/AuthProvider";

interface AppProvidersProps {
  children: ReactNode;
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <LegacyAuthProvider>
            <PlatformAuthProvider>{children}</PlatformAuthProvider>
          </LegacyAuthProvider>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
