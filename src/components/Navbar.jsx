import { Menu, Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/ThemeContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar({ onToggleSidebar }) {
  const { theme, toggleTheme } = useTheme()
  const { user } = useAuth()

  return (
    <header className="h-20 flex-shrink-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-800 flex items-center justify-between px-6 z-30 sticky top-0">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="p-2 -ml-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 lg:hidden focus:ring-2 focus:ring-primary/20"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      <div className="flex items-center gap-4">
        {/* Dark Mode Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          className="p-2 rounded-full text-gray-500 dark:text-yellow-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
        >
          {theme === 'dark' ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </button>

        <div className="h-8 w-[1px] bg-gray-200 dark:bg-slate-700 mx-2 hidden sm:block" />

        <div className="hidden sm:flex flex-col items-end">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
            Teknik Informatika
          </span>
          <span className="text-[11px] text-gray-400 dark:text-gray-500 capitalize">
            {user?.role === 'admin' ? 'Admin Lab' : 'Mahasiswa'}
          </span>
        </div>
      </div>
    </header>
  )
}
