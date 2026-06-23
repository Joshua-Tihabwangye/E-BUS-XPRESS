import { Navigate } from "react-router-dom";
import { useAuthStore } from "@/lib/auth/store";
import { ROLES } from "@/config/permissions";

export function LandingRedirect() {
  const user = useAuthStore((s) => s.user);
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={ROLES[user.role].landingPath} replace />;
}
