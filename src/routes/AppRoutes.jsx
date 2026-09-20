import { Navigate, Route, Routes } from "react-router-dom";
import protectedRoutes from "./protected";
import unprotectedRoutes from "./unprotected";

export default function AppRoutes() {
  const renderRoutes = (routes) =>
    routes.map(({ path, element, children, index }) => (
      <Route key={path || "index"} path={path} index={index} element={element}>
        {children && renderRoutes(children)}
      </Route>
    ));

  return (
    <Routes>
      {renderRoutes(unprotectedRoutes)}
      {renderRoutes(protectedRoutes)}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}