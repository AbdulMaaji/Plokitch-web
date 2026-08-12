import { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useSession } from "@/lib/auth";
import { useAppBody } from "@/hooks/useAppBody";
import { getDashboardPath, resolveUserRole, type AppRole } from "@/lib/routes";

type Role = AppRole;

interface ProtectedRouteProps {
  children: ReactNode;
  roles?: Role[];
}

export default function ProtectedRoute({ children, roles }: ProtectedRouteProps) {
  useAppBody();
  const { pathname } = useLocation();
  const { data: session, isPending } = useSession();

  if (isPending) {
    return (
      <div className="pk-app flex min-h-screen items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-pk-orange border-t-transparent" />
      </div>
    );
  }

  if (!session?.user) {
    return <Navigate to="/auth/login" replace />;
  }

  const role = resolveUserRole((session.user as { role?: string } | undefined)?.role, pathname);
  if (roles && !roles.map((item) => resolveUserRole(item, pathname)).includes(role)) {
    return <Navigate to={getDashboardPath(role, pathname)} replace />;
  }

  return <>{children}</>;
}
