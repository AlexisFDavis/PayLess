import { Navigate, Outlet } from 'react-router-dom';
import { useCurrentUser } from '@/features/auth/store/authStore';

export function AdminRoute() {
  const user = useCurrentUser();

  if (user?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
