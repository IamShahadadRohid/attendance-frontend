import { Navigate, Route, Routes } from "react-router-dom";

import { ProtectedRoute } from "./ProtectedRoute";
import { GuestRoute } from "./GuestRoute";

import { OrganizationLoginPage } from "../../features/identity/pages/OrganizationLoginPage";
import { EmployeeLoginPage } from "../../features/identity/pages/EmployeeLoginPage";
import PlatformLoginPage from "../../features/identity/pages/PlatformLoginPage";

import { PlatformRoute } from "../../features/platform-auth/PlatformRoute";
import { PlatformGuestRoute } from "../../features/platform-auth/PlatformGuestRoute";

import AdminLayout from "../../layouts/admin/AdminLayout";
import EmployeeLayout from "../../layouts/employee/EmployeeLayout";
import PlatformLayout from "../../layouts/platform/PlatformLayout";

import AdminDashboardPage from "../../features/attendance/AdminDashboardPage";
import AdminAttendancePage from "../../features/attendance/AdminAttendancePage";
import AttendanceReviewsPage from "../../features/attendance/AttendanceReviewsPage";
import EmployeeAttendanceHistoryPage from "../../features/attendance/EmployeeAttendanceHistoryPage";
import EmployeeDashboardPage from "../../features/attendance/EmployeeDashboardPage";
import MyAttendanceHistoryPage from "../../features/attendance/MyAttendanceHistoryPage";

import EmployeeManagementPage from "../../features/employee/EmployeeManagementPage";
import EmployeeDetailsPage from "../../features/employee/EmployeeDetailsPage";

import ScheduleManagementPage from "../../features/schedule/ScheduleManagementPage";
import AdminLocationsMap from "../../features/locations/components/AdminLocationsMap";

import PlatformDashboardPage from "../../features/platform/dashboard/PlatformDashboardPage";
import PlatformOrganizationsPage from "../../features/platform/organizations/PlatformOrganizationsPage";
import CreatePlatformOrganizationPage from "../../features/platform/organizations/CreatePlatformOrganizationPage";
import PlatformOrganizationDetailsPage from "../../features/platform/organizations/PlatformOrganizationDetailsPage";
import PlatformUsersPage from "../../features/platform/users/PlatformUsersPage";
import CreatePlatformUserPage from "../../features/platform/users/CreatePlatformUserPage";
import PlatformUserDetailsPage from "../../features/platform/users/PlatformUserDetailsPage";
import PlatformAccountPage from "../../features/platform/account/PlatformAccountPage";

import OrganizationMembersPage from "../../features/organization/pages/OrganizationMembersPage";
import MyAccountPage from "../../features/account/pages/MyAccountPage";
import EmployeeProfileSettingsPage from "../../features/account/pages/EmployeeProfileSettingsPage";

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

export default function AppRoutes() {
  return (
    <Routes>
      {/* Default route */}
      <Route path="/" element={<Navigate to="/employee/login" replace />} />

      {/* Organization authentication */}
      <Route
        path="/admin/login"
        element={
          <GuestRoute>
            <OrganizationLoginPage />
          </GuestRoute>
        }
      />

      {/* Employee authentication */}
      <Route
        path="/employee/login"
        element={
          <GuestRoute>
            <EmployeeLoginPage />
          </GuestRoute>
        }
      />

      {/* Platform authentication */}
      <Route element={<PlatformGuestRoute />}>
        <Route path="/platform/login" element={<PlatformLoginPage />} />
      </Route>

      {/* Platform application */}
      <Route element={<PlatformRoute />}>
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

          <Route path="users/new" element={<CreatePlatformUserPage />} />

          <Route path="users/:id" element={<PlatformUserDetailsPage />} />

          <Route path="users" element={<PlatformUsersPage />} />

          <Route path="account" element={<PlatformAccountPage />} />
        </Route>
      </Route>

      {/* Organization application */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute accountType="organization">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />

        <Route path="dashboard" element={<AdminDashboardPage />} />

        <Route path="account" element={<MyAccountPage />} />

        <Route path="employees" element={<EmployeeManagementPage />} />

        <Route path="members" element={<OrganizationMembersPage />} />

        <Route path="locations" element={<AdminLocationsMap />} />

        <Route path="employees/:employeeId" element={<EmployeeDetailsPage />} />

        <Route path="attendance" element={<AdminAttendancePage />} />

        <Route path="attendance/reviews" element={<AttendanceReviewsPage />} />

        <Route
          path="attendance/:employeeId"
          element={<EmployeeAttendanceHistoryPage />}
        />

        <Route path="schedule" element={<ScheduleManagementPage />} />
      </Route>

      {/* Employee application */}
      <Route
        path="/employee"
        element={
          <ProtectedRoute accountType="employee">
            <EmployeeLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />

        <Route path="dashboard" element={<EmployeeDashboardPage />} />

        <Route path="attendance" element={<MyAttendanceHistoryPage />} />

        <Route path="settings" element={<EmployeeProfileSettingsPage />} />
      </Route>

      {/* 404 */}
      <Route
        path="*"
        element={<PlaceholderPage title="404 - Page Not Found" />}
      />
    </Routes>
  );
}
