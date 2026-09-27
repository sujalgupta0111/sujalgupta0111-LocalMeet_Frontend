import { Navigate } from "react-router-dom";
import LoginPage from "@/pages/LoginPage";
import RegistrationPage from "@/pages/RegistrationPage";
import ForgotPasswordPage from "@/pages/ForgotPasswordPage";
import OAuthCallback from "@/routes/unprotected/OAuthCallback";

const authRoutes = [
  {
    path: "/",
    element: <LoginPage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegistrationPage />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPasswordPage />,
  },
  {
    path: "/dashboard2",
    element: <Navigate to="/dashboard" replace />,
  },
  {
    path: "/oauth/callback",
    element: <OAuthCallback />,
  }

];

export default authRoutes;
