import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../identity/hooks/useAuth";

export function PlatformGuestRoute() {
  const { user, isInitializing } = useAuth();

  if (isInitializing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-red-600" />
      </div>
    );
  }

  if (user?.accountType === "platform") {
    return <Navigate to="/platform/dashboard" replace />;
  }

  if (user?.accountType === "organization") {
    return <Navigate to="/admin/dashboard" replace />;
  }

  if (user?.accountType === "employee") {
    return <Navigate to="/employee/dashboard" replace />;
  }

  return <Outlet />;
}
