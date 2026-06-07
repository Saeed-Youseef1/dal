import { Navigate } from "react-router-dom";
import { useProfile } from "../context/ProfileContext";

export const AdminRoute = ({ children }) => {
  const { profile, loading } = useProfile();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-12 w-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!profile || !["admin", "super_admin"].includes(profile.role)) {
    return <Navigate to="/profile" replace />;
  }

  return children;
};
