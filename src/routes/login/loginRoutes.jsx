import RegistrationPage from "@/pages/RegistrationPage";
import LoginPage from "@/pages/LoginPage";
import MainLayout from "@/layouts/MainLayout";

const loginRoutes = [
  {
    path: "/",
    element: <LoginPage />,
  },
  {
    path: "/dashboard",
    element: <MainLayout />,
  },

   {
    path: "/register",
    element: <RegistrationPage />,
  },
];

export default loginRoutes;