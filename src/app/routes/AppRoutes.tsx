import { Navigate, useRoutes } from "react-router-dom";
import type { RouteObject } from "react-router-dom";

import { authRoutes } from "./AuthRoutes";
import { platformRoutes } from "./PlatformRoutes";
import { organizationRoutes } from "./OrganizationRoutes";
import { employeeRoutes } from "./EmployeeRoutes";

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-xl font-bold text-slate-900">{title}</h1>
      <p className="mt-2 text-sm text-slate-500">
        This page is under development.
      </p>
    </div>
  );
}

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Navigate to="/employee/login" replace />,
  },
  ...authRoutes,
  ...platformRoutes,
  ...organizationRoutes,
  ...employeeRoutes,
  {
    path: "*",
    element: <PlaceholderPage title="404 - Page Not Found" />,
  },
];

export default function AppRoutes() {
  return useRoutes(routes);
}
