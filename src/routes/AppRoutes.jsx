import { Navigate, Route, Routes } from "react-router-dom";
import loginRoutes from "./login/loginRoutes";

export default function AppRoutes() {
  return (
    <Routes>
     
      {loginRoutes.map(({ path, element }) => (
        <Route key={path} path={path} element={element} />
      ))}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}