import { Navigate, Route, Routes } from "react-router-dom";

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

export default function PlatformRoutes() {
  return (
    <Routes>
      <Route element={<ProtectedRoute accountType="platform" />}>
        <Route path="/platform" element={<PlatformLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route path="dashboard" element={<PlatformDashboardPage />} />

          <Route path="organizations" element={<PlatformOrganizationsPage />} />
          <Route
            path="organizations/new"
            element={<CreatePlatformOrganizationPage />}
          />
          <Route
            path="organizations/:id"
            element={<PlatformOrganizationDetailsPage />}
          />

          <Route path="users" element={<PlatformUsersPage />} />
          <Route path="users/new" element={<CreatePlatformUserPage />} />
          <Route path="users/:id" element={<PlatformUserDetailsPage />} />

          <Route path="account" element={<PlatformAccountPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
