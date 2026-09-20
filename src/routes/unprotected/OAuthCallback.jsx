import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { validateJwt } from "@/validations";

const OAuthCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get("token");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    const result = validateJwt(token);

    if (!result.isValid) {
      navigate("/login", { replace: true });
      return;
    }

    localStorage.setItem("token", token);

    // Remove token from browser URL
    navigate("/dashboard", { replace: true });
  }, [navigate, searchParams]);

  return <div>Signing you in...</div>;
};

export default OAuthCallback;