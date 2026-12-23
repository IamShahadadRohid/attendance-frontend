import { Navigate } from "react-router-dom";
import type { RouteObject } from "react-router-dom";

import { ProtectedRoute } from "./ProtectedRoute";

import OrganizationLayout from "../../layouts/organization/OrganizationLayout";

import AdminDashboardPage from "../../features/attendance/AdminDashboardPage";
import AdminAttendancePage from "../../features/attendance/AdminAttendancePage";
import AttendanceReviewsPage from "../../features/attendance/AttendanceReviewsPage";
import EmployeeAttendanceHistoryPage from "../../features/attendance/EmployeeAttendanceHistoryPage";

import EmployeeManagementPage from "../../features/employee/EmployeeManagementPage";
import EmployeeDetailsPage from "../../features/employee/EmployeeDetailsPage";

import ScheduleManagementPage from "../../features/schedule/ScheduleManagementPage";
import AdminLocationsMap from "../../features/locations/components/AdminLocationsMap";

import OrganizationMembersPage from "../../features/organization/pages/OrganizationMembersPage";
import MyAccountPage from "../../features/account/pages/MyAccountPage";

export const organizationRoutes: RouteObject[] = [
  {
    element: (
      <ProtectedRoute accountType="organization">
        <OrganizationLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "admin",
        children: [
          {
            index: true,
            element: <Navigate to="dashboard" replace />,
          },
          {
            path: "dashboard",
            element: <AdminDashboardPage />,
          },
          {
            path: "account",
            element: <MyAccountPage />,
          },
          {
            path: "employees",
            element: <EmployeeManagementPage />,
          },
          {
            path: "employees/:employeeId",
            element: <EmployeeDetailsPage />,
          },
          {
            path: "members",
            element: <OrganizationMembersPage />,
          },
          {
            path: "locations",
            element: <AdminLocationsMap />,
          },
          {
            path: "attendance",
            element: <AdminAttendancePage />,
          },
          {
            path: "attendance/reviews",
            element: <AttendanceReviewsPage />,
          },
          {
            path: "attendance/:employeeId",
            element: <EmployeeAttendanceHistoryPage />,
          },
          {
            path: "schedule",
            element: <ScheduleManagementPage />,
          },
        ],
      },
    ],
  },
];
