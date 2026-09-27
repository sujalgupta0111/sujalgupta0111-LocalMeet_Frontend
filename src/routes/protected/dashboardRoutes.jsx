import { Navigate } from "react-router-dom";
import MainLayout from "@/components/layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";
import HomePage from "@/pages/HomePage";

const dashboardRoutes = [
  {
    path: "/dashboard",
    element: <ProtectedRoute />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            index: true,
            element: <HomePage />,
          },
          {
            path: "home",
            element: <HomePage />,
          },
          {
            path: "vartalap",
            element: (
              <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
                <h2 className="text-2xl font-bold tracking-tight text-foreground">Vartalap</h2>
                <p className="text-sm text-muted-foreground">Conversations coming soon.</p>
              </div>
            ),
          },
          {
            path: "viber",
            element: (
              <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
                <h2 className="text-2xl font-bold tracking-tight text-foreground">Viber</h2>
                <p className="text-sm text-muted-foreground">Live vibes coming soon.</p>
              </div>
            ),
          },
          {
            path: "shop",
            element: (
              <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
                <h2 className="text-2xl font-bold tracking-tight text-foreground">Shop</h2>
                <p className="text-sm text-muted-foreground">Marketplace coming soon.</p>
              </div>
            ),
          },
          {
            path: "posts",
            element: (
              <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
                <h2 className="text-2xl font-bold tracking-tight text-foreground">Posts</h2>
                <p className="text-sm text-muted-foreground">Community posts coming soon.</p>
              </div>
            ),
          },
          {
            path: "settings",
            element: (
              <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
                <h2 className="text-2xl font-bold tracking-tight text-foreground">Settings</h2>
                <p className="text-sm text-muted-foreground">Account settings coming soon.</p>
              </div>
            ),
          },
          {
            path: "profile",
            element: <Navigate to="/dashboard" replace />,
          },
        ],
      },
    ],
  },
];

export default dashboardRoutes;
