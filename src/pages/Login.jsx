import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()

  const from = location.state?.from?.pathname

  const handleLogin = (role) => {
    login({
      role,
      name: role === 'admin' ? 'Admin Lab' : 'Mahasiswa TI',
    })

    if (from) {
      navigate(from, { replace: true })
      return
    }

    navigate(role === 'admin' ? '/admin' : '/mahasiswa', { replace: true })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary via-blue-900 to-slate-900">
      <div className="relative max-w-lg w-full mx-4">
        <div className="absolute -top-16 -left-10 w-40 h-40 bg-blue-500/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-16 -right-10 w-40 h-40 bg-purple-500/40 rounded-full blur-3xl" />

        <div className="relative glass rounded-3xl p-8 shadow-2xl border border-white/10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-blue-900/40">
              TI
            </div>
            <div>
              <h1 className="text-lg font-bold text-primary dark:text-white leading-tight">
                SIP-LAB
              </h1>
              <p className="text-xs text-gray-500 dark:text-blue-200">
                Sistem Informasi Peminjaman Laboratorium
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
            Masuk ke Dashboard
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-300 mb-6">
            Pilih peran untuk melihat tampilan sesuai hak akses Anda.
          </p>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => handleLogin('admin')}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary-light transition-colors shadow-md shadow-blue-900/30"
            >
              <span>Masuk sebagai Admin</span>
              <span className="text-[10px] uppercase tracking-wide text-blue-100">
                Dashboard Global
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleLogin('student')}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white text-primary text-sm font-medium hover:bg-blue-50 transition-colors border border-primary/10"
            >
              <span>Masuk sebagai Mahasiswa</span>
              <span className="text-[10px] uppercase tracking-wide text-primary/70">
                Peminjaman Pribadi
              </span>
            </button>
          </div>

          <p className="mt-6 text-[11px] text-gray-400 dark:text-gray-500 text-center">
            Ini hanya simulasi login (mock). Tidak terhubung ke sistem autentikasi
            sebenarnya.
          </p>
        </div>
      </div>
    </div>
  )
}


