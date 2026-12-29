import { Loader2 } from "lucide-react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function SessionLoadingScreen() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f4f7fc] text-[#0f254b]">
      <Loader2 size={32} className="mb-3 animate-spin text-[#2563eb]" />
      <p className="font-poppins text-[14px] font-semibold">Verifying admin session...</p>
    </div>
  );
}

export function RequireAdminAuth() {
  const { isAuthenticated, hydrating } = useAuth();
  const location = useLocation();

  if (hydrating) {
    return <SessionLoadingScreen />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}

export function RedirectIfAuthenticated() {
  const { isAuthenticated, hydrating } = useAuth();

  if (hydrating) {
    return <SessionLoadingScreen />;
  }

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  return <Outlet />;
}
