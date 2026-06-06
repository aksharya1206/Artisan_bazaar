import { Navigate } from 'react-router-dom';
import { getAuth } from '../lib/authClient';

const roleRedirects = {
  artisan: '/artisan-dashboard',
  volunteer: '/volunteer-dashboard',
  customer: '/customer-dashboard',
};

export default function ProtectedRoute({ children, roles, allowMissingRole = false }) {
  const { token, user } = getAuth();
  if (!token || !user) return <Navigate to="/auth/login" replace />;
  if (!roleRedirects[user.role] && !allowMissingRole) return <Navigate to="/role-selection" replace />;
  if (roles && roles.length > 0 && !roles.includes(user.role)) {
    return <Navigate to={roleRedirects[user.role] || '/'} replace />;
  }
  return children;
}
