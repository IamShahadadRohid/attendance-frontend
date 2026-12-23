import type { RouteObject } from "react-router-dom";

import { GuestRoute } from "./GuestRoute";
import { PlatformGuestRoute } from "../../features/platform-auth/PlatformGuestRoute";

import { OrganizationLoginPage } from "../../features/identity/pages/OrganizationLoginPage";
import { EmployeeLoginPage } from "../../features/identity/pages/EmployeeLoginPage";
import PlatformLoginPage from "../../features/identity/pages/PlatformLoginPage";

export const authRoutes: RouteObject[] = [
  {
    path: "admin/login",
    element: (
      <GuestRoute>
        <OrganizationLoginPage />
      </GuestRoute>
    ),
  },
  {
    path: "employee/login",
    element: (
      <GuestRoute>
        <EmployeeLoginPage />
      </GuestRoute>
    ),
  },
  {
    element: <PlatformGuestRoute />,
    children: [
      {
        path: "platform/login",
        element: <PlatformLoginPage />,
      },
    ],
  },
];
