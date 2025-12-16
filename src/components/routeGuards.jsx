import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

function RequireAuth({ allowedRoles }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  // Wait for auth to initialize
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    )
  }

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


