import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, CalendarClock, Microscope, History, Users, LogOut, X, User } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

const baseItemClasses =
  'nav-item flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group'

const inactiveClasses =
  'text-gray-600 dark:text-blue-100 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-primary dark:hover:text-white'

const activeClasses =
  'bg-primary/5 text-primary dark:bg-white/10 dark:text-white'

function SidebarItem({ to, icon: Icon, label, end = false }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        [
          baseItemClasses,
          isActive ? activeClasses : inactiveClasses,
        ].join(' ')
      }
    >
      <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
      {label}
    </NavLink>
  )
}

// Logout Confirmation Modal
function LogoutModal({ isOpen, onClose, onConfirm }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-sm mx-4 p-6 animate-fade-in">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
            <LogOut className="w-8 h-8 text-red-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Konfirmasi Logout
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
            Apakah Anda yakin ingin keluar dari sistem?
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 px-4 rounded-xl border border-gray-200 dark:border-slate-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 font-medium transition-colors"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="flex-1 py-2.5 px-4 rounded-xl bg-red-500 text-white hover:bg-red-600 font-medium transition-colors"
            >
              Ya, Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Sidebar({ role, sidebarOpen, setSidebarOpen }) {
  const navigate = useNavigate()
  const { logout, user } = useAuth()
  const [showLogoutModal, setShowLogoutModal] = useState(false)

  const handleLogoutClick = () => {
    setShowLogoutModal(true)
  }

  const handleLogoutConfirm = () => {
    logout()
    setShowLogoutModal(false)
    navigate('/login', { replace: true })
  }

  const isAdmin = role === 'admin'

  return (
    <>
      {/* Logout Confirmation Modal */}
      <LogoutModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleLogoutConfirm}
      />

      {/* Backdrop for mobile */}
      <div
        className={`fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 transition-opacity lg:hidden ${sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-[#000B58] border-r border-gray-200 dark:border-blue-900 transform transition-transform duration-300 shadow-2xl lg:shadow-none flex flex-col
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        {/* Header */}
        <div className="h-20 flex-shrink-0 flex items-center px-6 border-b border-gray-100 dark:border-blue-800/50 bg-white dark:bg-[#000B58]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-blue-900/20">
              TI
            </div>
            <div>
              <h1 className="text-sm font-bold text-primary dark:text-white leading-tight">
                SIP-LAB
              </h1>
              <p className="text-[10px] text-gray-500 dark:text-blue-200">
                Teknik Informatika UNG
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Menu Utama
          </p>

          {isAdmin ? (
            <>
              <SidebarItem
                to="/admin"
                end
                icon={LayoutDashboard}
                label="Dashboard"
              />
              <SidebarItem
                to="/admin/labs"
                icon={Microscope}
                label="Daftar Lab"
              />
              <SidebarItem
                to="/admin/peminjaman"
                icon={CalendarClock}
                label="Peminjaman"
              />
              <SidebarItem
                to="/admin/riwayat"
                icon={History}
                label="Riwayat"
              />
              <SidebarItem
                to="/admin/users"
                icon={Users}
                label="Pengguna"
              />
            </>
          ) : (
            <>
              <SidebarItem
                to="/mahasiswa"
                end
                icon={LayoutDashboard}
                label="Dashboard"
              />
              <SidebarItem
                to="/mahasiswa/lab"
                icon={Microscope}
                label="Daftar Lab"
              />
              <SidebarItem
                to="/mahasiswa/pengajuan"
                icon={CalendarClock}
                label="Form Peminjaman"
              />
              <SidebarItem
                to="/mahasiswa/status"
                icon={History}
                label="Status Peminjaman"
              />
            </>
          )}

          {/* Separator */}
          <div className="my-4 border-t border-gray-200 dark:border-blue-800/50" />

          <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Akun
          </p>

          <SidebarItem
            to={isAdmin ? '/admin/profile' : '/mahasiswa/profile'}
            icon={User}
            label="Profil Saya"
          />
        </nav>

        {/* User Profile / Logout */}
        <div className="p-4 border-t border-gray-100 dark:border-blue-800/50 mt-auto bg-white dark:bg-[#000B58]">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-blue-900/30">
            <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-slate-700 flex items-center justify-center text-xs font-semibold text-gray-700 dark:text-blue-100">
              {user?.name?.[0] ?? 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                {user?.name ?? 'User'}
              </p>
              <p className="text-xs text-gray-500 dark:text-blue-200 truncate capitalize">
                {role === 'admin' ? 'Admin Lab' : 'Mahasiswa'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogoutClick}
              className="text-gray-400 hover:text-red-500 transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
