import { Navigate } from "react-router-dom";
import MainLayout from "@/components/layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";

const dashboardRoutes = [
  {
    path: "/dashboard",
    element: <ProtectedRoute />,
    children: [
      {
        index: true,
        element: <MainLayout />,
      },
      {
        path: "home",
        element: <MainLayout />,
      },
      {
        path: "profile",
        element: <Navigate to="/dashboard" replace />,
      },
    ],
  },
];

export default dashboardRoutes;
