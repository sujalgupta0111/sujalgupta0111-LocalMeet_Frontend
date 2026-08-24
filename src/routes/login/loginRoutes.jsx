import CreateAccountPage from "@/pages/CreateAccountPage";
import LoginPage from "@/pages/LoginPage";

import MainLayout from "@/layouts/MainLayout";

const loginRoutes = [
  {
    path: "/",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <CreateAccountPage />,
  },
  {
    path: "/dashboard",
    element: <MainLayout />,
  },
];

export default loginRoutes;