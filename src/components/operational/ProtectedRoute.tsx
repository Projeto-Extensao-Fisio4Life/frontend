import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../../contexts/AuthContext";
import { roleLogin, type UserRole } from "../../types/auth";

export function ProtectedRoute({ role }: { role: UserRole }) {
  const { session } = useAuth();
  const location = useLocation();

  if (!session) {
    return <Navigate to={roleLogin[role]} replace state={{ from: location.pathname }} />;
  }
  if (session.role !== role) {
    return <Navigate to={roleLogin[session.role]} replace />;
  }
  return <Outlet />;
}
