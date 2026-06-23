import { Navigate } from "react-router-dom";
import { useAuthStore } from "@/lib/auth/store";
import { hasPermission } from "@/config/permissions";
import type { PermissionKey } from "@/types/domain";

export function PermissionGuard({
  permission,
  children,
}: {
  permission: PermissionKey;
  children: React.ReactNode;
}) {
  const user = useAuthStore((s) => s.user);

  if (!user || !hasPermission(user.role, permission)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
}
