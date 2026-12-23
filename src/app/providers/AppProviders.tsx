import type { ReactNode } from "react";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { UnifiedAuthProvider } from "../../features/auth/UnifiedAuthContext";

import { AuthProvider } from "../../features/auth/AuthContext";
import { PlatformAuthProvider } from "../../features/platform-auth/PlatformAuthContext";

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
        <UnifiedAuthProvider>
          <AuthProvider>
            <PlatformAuthProvider>{children}</PlatformAuthProvider>
          </AuthProvider>
        </UnifiedAuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
