import { Route, Routes } from "react-router-dom";

import { GuestRoute } from "./GuestRoute";

import { OrganizationLoginPage } from "../../features/identity/pages/OrganizationLoginPage";
import { EmployeeLoginPage } from "../../features/identity/pages/EmployeeLoginPage";
import PlatformLoginPage from "../../features/identity/pages/PlatformLoginPage";

import { PlatformGuestRoute } from "../../features/platform-auth/PlatformGuestRoute";

export default function AuthRoutes() {
  return (
    <Routes>
      <Route
        path="/admin/login"
        element={
          <GuestRoute>
            <OrganizationLoginPage />
          </GuestRoute>
        }
      />

      <Route
        path="/employee/login"
        element={
          <GuestRoute>
            <EmployeeLoginPage />
          </GuestRoute>
        }
      />

      <Route element={<PlatformGuestRoute />}>
        <Route path="/platform/login" element={<PlatformLoginPage />} />
      </Route>
    </Routes>
  );
}
