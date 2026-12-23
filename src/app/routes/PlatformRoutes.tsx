import type { RouteObject } from "react-router-dom";

import { Navigate } from "react-router-dom";

import { ProtectedRoute } from "./ProtectedRoute";
import PlatformLayout from "../../layouts/platform/PlatformLayout";

import PlatformDashboardPage from "../../features/platform/dashboard/PlatformDashboardPage";
import PlatformOrganizationsPage from "../../features/platform/organizations/PlatformOrganizationsPage";
import CreatePlatformOrganizationPage from "../../features/platform/organizations/CreatePlatformOrganizationPage";
import PlatformOrganizationDetailsPage from "../../features/platform/organizations/PlatformOrganizationDetailsPage";
import PlatformUsersPage from "../../features/platform/users/PlatformUsersPage";
import CreatePlatformUserPage from "../../features/platform/users/CreatePlatformUserPage";
import PlatformUserDetailsPage from "../../features/platform/users/PlatformUserDetailsPage";
import PlatformAccountPage from "../../features/platform/account/PlatformAccountPage";

export const platformRoutes: RouteObject[] = [
  {
    element: <ProtectedRoute accountType="platform" />,
    children: [
      {
        path: "platform",
        element: <PlatformLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="dashboard" replace />,
          },
          {
            path: "dashboard",
            element: <PlatformDashboardPage />,
          },
          {
            path: "organizations",
            element: <PlatformOrganizationsPage />,
          },
          {
            path: "organizations/new",
            element: <CreatePlatformOrganizationPage />,
          },
          {
            path: "organizations/:id",
            element: <PlatformOrganizationDetailsPage />,
          },
          {
            path: "users",
            element: <PlatformUsersPage />,
          },
          {
            path: "users/new",
            element: <CreatePlatformUserPage />,
          },
          {
            path: "users/:id",
            element: <PlatformUserDetailsPage />,
          },
          {
            path: "account",
            element: <PlatformAccountPage />,
          },
        ],
      },
    ],
  },
];
