import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

import { useAuth } from "../../features/identity/hooks/useAuth";

interface GuestRouteProps {
  children: ReactNode;
}

const dashboardRoutes = {
  platform: "/platform/dashboard",
  organization: "/admin/dashboard",
  employee: "/employee/dashboard",
} as const;

export function GuestRoute({ children }: GuestRouteProps) {
  const { user, isInitializing } = useAuth();

  if (isInitializing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-red-600" />
      </div>
    );
  }

  if (user) {
    return <Navigate to={dashboardRoutes[user.accountType]} replace />;
  }

  return children;
}
