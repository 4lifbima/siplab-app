import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

function RequireAuth({ allowedRoles }) {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Jika role tidak cocok, arahkan ke dashboard sesuai role
    if (user.role === 'admin') return <Navigate to="/admin" replace />
    if (user.role === 'student') return <Navigate to="/mahasiswa" replace />
  }

  return <Outlet />
}

export function AdminRoute() {
  return <RequireAuth allowedRoles={['admin']} />
}

export function StudentRoute() {
  return <RequireAuth allowedRoles={['student']} />
}


