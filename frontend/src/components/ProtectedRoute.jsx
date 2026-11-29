import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FullPageLoader } from '../components/Spinner';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-canvas">
        <FullPageLoader label="Restoring your Arambh session…" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return children || <Outlet />;
}

export function RoleRoute({ roles, children }) {
  const { user, loading } = useAuth();
  if (loading) return <FullPageLoader />;
  if (!user || !roles.includes(user.role)) {
    return <Navigate to="/app" replace />;
  }
  return children || <Outlet />;
}
