import StatCard from '../../components/StatCard.jsx'
import Table from '../../components/Table.jsx'
import { adminStats, recentBorrowings, notifications } from '../../mock/data.js'
import { MonitorSmartphone } from 'lucide-react'

export default function AdminDashboard() {
  return (
    <section className="space-y-8 pb-20 animate-fade-in">
      {/* Hero Section */}
      <div className="relative w-full rounded-3xl overflow-hidden bg-primary shadow-2xl shadow-blue-900/30">
        {/* Decorative Blobs */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-800 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-800 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />

        <div className="relative z-10 px-8 py-10 sm:px-12 sm:py-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-left space-y-4 max-w-2xl">
            <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-xs font-medium text-blue-100">
              Selamat Datang, Admin
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
              Sistem Informasi Peminjaman <br />
              <span className="text-blue-200">Laboratorium TI – UNG</span>
            </h2>
            <p className="text-blue-100/80 text-sm md:text-base max-w-lg">
              Kelola jadwal praktikum, peminjaman alat, dan ketersediaan ruangan
              laboratorium dengan mudah, transparan, dan efisien.
            </p>
            <div className="pt-4 flex gap-4">
              {/* Tombol diarahkan ke halaman admin peminjaman & riwayat */}
              <a
                href="/admin/peminjaman"
                className="px-6 py-3 bg-white text-primary font-semibold rounded-xl hover:bg-blue-50 hover:shadow-lg hover:shadow-white/20 transition-all transform hover:-translate-y-1"
              >
                Ajukan / Kelola Peminjaman
              </a>
              <a
                href="/admin/riwayat"
                className="px-6 py-3 bg-transparent border border-white/30 text-white font-medium rounded-xl hover:bg-white/10 transition-all"
              >
                Lihat Riwayat
              </a>
            </div>
          </div>
          <div className="hidden md:block">
            <MonitorSmartphone className="w-48 h-48 text-white/10 rotate-12" />
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {adminStats.map((stat) => (
          <StatCard
            key={stat.id}
            icon={stat.icon}
            value={stat.value}
            label={stat.label}
            trend={stat.trend}
          />
        ))}
      </div>

      {/* Recent Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Tabel Peminjaman Terbaru */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg text-gray-800 dark:text-white">
              Peminjaman Terbaru
            </h3>
            <a
              href="/admin/riwayat"
              className="text-sm text-primary dark:text-blue-300 hover:underline"
            >
              Lihat Semua
            </a>
          </div>

          <Table
            rowKey="id"
            columns={[
              {
                key: 'mahasiswa',
                header: 'Mahasiswa',
                render: (row) => (
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-slate-600 flex items-center justify-center text-xs font-bold">
                      {row.name
                        .split(' ')
                        .map((x) => x[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium text-gray-800 dark:text-white">
                        {row.name}
                      </p>
                      <p className="text-xs text-gray-500">{row.nim}</p>
                    </div>
                  </div>
                ),
              },
              { key: 'lab', header: 'Lab' },
              { key: 'time', header: 'Waktu' },
              {
                key: 'status',
                header: 'Status',
                render: (row) => {
                  const colorMap = {
                    Pending:
                      'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
                    Disetujui:
                      'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
                    Ditolak:
                      'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
                  }
                  return (
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${colorMap[row.status]}`}
                    >
                      {row.status}
                    </span>
                  )
                },
              },
            ]}
            data={recentBorrowings}
          />
        </div>

        {/* Side Notifications */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-6">
          <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-6">
            Pemberitahuan
          </h3>
          <div className="space-y-6">
            {notifications.map((n) => (
              <div key={n.id} className="flex gap-4">
                <div
                  className={`w-2 h-2 mt-2 rounded-full flex-shrink-0 ${
                    n.color === 'blue' ? 'bg-blue-500' : 'bg-yellow-500'
                  }`}
                />
                <div>
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                    {n.title}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{n.body}</p>
                  <p className="text-[10px] text-gray-400 mt-2">{n.timeAgo}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

