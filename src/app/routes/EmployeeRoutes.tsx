import { Navigate } from "react-router-dom";
import type { RouteObject } from "react-router-dom";

import { ProtectedRoute } from "./ProtectedRoute";
import EmployeeLayout from "../../layouts/employee/EmployeeLayout";

import EmployeeDashboardPage from "../../features/attendance/EmployeeDashboardPage";
import MyAttendanceHistoryPage from "../../features/attendance/MyAttendanceHistoryPage";
import EmployeeProfileSettingsPage from "../../features/account/pages/EmployeeProfileSettingsPage";

export const employeeRoutes: RouteObject[] = [
  {
    element: (
      <ProtectedRoute accountType="employee">
        <EmployeeLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "employee",
        children: [
          {
            index: true,
            element: <Navigate to="dashboard" replace />,
          },
          {
            path: "dashboard",
            element: <EmployeeDashboardPage />,
          },
          {
            path: "attendance",
            element: <MyAttendanceHistoryPage />,
          },
          {
            path: "settings",
            element: <EmployeeProfileSettingsPage />,
          },
        ],
      },
    ],
  },
];
