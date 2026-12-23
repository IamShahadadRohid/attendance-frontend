import type { ReactNode } from "react";
import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../../features/identity/hooks/useAuth";
import type { AccountType } from "../../features/identity/types/identity.types";

interface ProtectedRouteProps {
  accountType: AccountType;
  children?: ReactNode;
}

const dashboardRoutes: Record<AccountType, string> = {
  platform: "/platform/dashboard",
  organization: "/admin/dashboard",
  employee: "/employee/dashboard",
};

const loginRoutes: Record<AccountType, string> = {
  platform: "/platform/login",
  organization: "/admin/login",
  employee: "/employee/login",
};

export function ProtectedRoute({ accountType, children }: ProtectedRouteProps) {
  const { user, isInitializing } = useAuth();

  if (isInitializing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-red-600" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to={loginRoutes[accountType]} replace />;
  }

  if (user.accountType !== accountType) {
    return <Navigate to={dashboardRoutes[user.accountType]} replace />;
  }

  return children ?? <Outlet />;
}
