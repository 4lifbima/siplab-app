import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './layouts/Layout.jsx'
import Login from './pages/Login.jsx'
import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import AdminLabs from './pages/admin/AdminLabs.jsx'
import AdminBorrowings from './pages/admin/AdminBorrowings.jsx'
import AdminUsers from './pages/admin/AdminUsers.jsx'
import AdminHistory from './pages/admin/AdminHistory.jsx'
import AdminProfile from './pages/admin/AdminProfile.jsx'
import StudentDashboard from './pages/student/StudentDashboard.jsx'
import StudentLabs from './pages/student/StudentLabs.jsx'
import StudentNewBorrowing from './pages/student/StudentNewBorrowing.jsx'
import StudentMyBorrowings from './pages/student/StudentMyBorrowings.jsx'
import StudentProfile from './pages/student/StudentProfile.jsx'
import { AdminRoute, StudentRoute } from './components/routeGuards.jsx'

function App() {
  return (
    <Routes>
      {/* Halaman login (public) */}
      <Route path="/login" element={<Login />} />

      {/* Area Admin dengan layout dashboard */}
      <Route element={<AdminRoute />}>
        <Route element={<Layout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/labs" element={<AdminLabs />} />
          <Route path="/admin/peminjaman" element={<AdminBorrowings />} />
          <Route path="/admin/riwayat" element={<AdminHistory />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/profile" element={<AdminProfile />} />
        </Route>
      </Route>

      {/* Area Mahasiswa dengan layout yang sama */}
      <Route element={<StudentRoute />}>
        <Route element={<Layout />}>
          <Route path="/mahasiswa" element={<StudentDashboard />} />
          <Route path="/mahasiswa/lab" element={<StudentLabs />} />
          <Route path="/mahasiswa/pengajuan" element={<StudentNewBorrowing />} />
          <Route path="/mahasiswa/status" element={<StudentMyBorrowings />} />
          <Route path="/mahasiswa/profile" element={<StudentProfile />} />
        </Route>
      </Route>

      {/* Redirect root ke login */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Fallback 404 sederhana */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default App
