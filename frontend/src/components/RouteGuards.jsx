import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '../context/authContext.js';
import Button from './ui/Button.jsx';

const Loading = () => (
  <p role="status" className="py-24 text-center">
    Loading…
  </p>
);

// Shown instead of the login page when a saved session could not be checked.
const Offline = () => (
  <div role="alert" className="py-24 text-center">
    <p>Cannot reach the server, so we could not check your login.</p>
    <Button className="mt-3" onClick={() => window.location.reload()}>
      Try again
    </Button>
  </div>
);

// These guards are for navigation only. The API enforces the real permissions.
export function RequireAuth({ role }) {
  const { user, loading, offline } = useAuth();
  const location = useLocation();
  if (loading) return <Loading />;
  if (!user && offline) return <Offline />;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (role && user.role !== role) return <Navigate to="/account" replace />;
  return <Outlet />;
}

export function GuestOnly() {
  const { user, loading } = useAuth();
  const from = useLocation().state?.from;
  if (loading) return <Loading />;
  if (user) {
    const home = user.role === 'admin' ? '/admin' : '/account';
    return <Navigate to={from || home} replace />;
  }
  return <Outlet />;
}
