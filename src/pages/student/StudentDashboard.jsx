import Table from '../../components/Table.jsx'
import { studentBorrowings } from '../../mock/data.js'

export default function StudentDashboard() {
  const active = studentBorrowings[0]

  return (
    <section className="space-y-8 animate-fade-in">
      {/* Hero personal */}
      <div className="relative w-full rounded-3xl overflow-hidden bg-primary shadow-2xl shadow-blue-900/30">
        <div className="relative z-10 px-8 py-10 sm:px-12 sm:py-12 flex flex-col gap-4">
          <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-xs font-medium text-blue-100">
            Selamat Datang, Mahasiswa
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
            Pantau Peminjaman Lab <br />
            <span className="text-blue-200">dan status pengajuan Anda</span>
          </h2>
          <p className="text-blue-100/80 text-sm md:text-base max-w-lg">
            Kelola jadwal peminjaman lab pribadi untuk praktikum mandiri, tugas
            besar, atau skripsi.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href="/mahasiswa/pengajuan"
              className="px-5 py-2.5 bg-white text-primary font-semibold rounded-xl hover:bg-blue-50 hover:shadow-lg hover:shadow-white/20 transition-all transform hover:-translate-y-0.5 text-sm"
            >
              Ajukan Peminjaman Baru
            </a>
            <a
              href="/mahasiswa/status"
              className="px-5 py-2.5 bg-transparent border border-white/30 text-white font-medium rounded-xl hover:bg-white/10 transition-all text-sm"
            >
              Lihat Status Saya
            </a>
          </div>
        </div>
      </div>

      {/* Ringkasan peminjaman aktif */}
      {active && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-3">
              Peminjaman Aktif
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              Berikut peminjaman lab yang sedang menunggu atau telah disetujui.
            </p>
            <div className="space-y-1 text-sm">
              <p className="text-gray-700 dark:text-gray-200">
                <span className="font-medium">Laboratorium:</span> {active.lab}
              </p>
              <p className="text-gray-700 dark:text-gray-200">
                <span className="font-medium">Keperluan:</span> {active.purpose}
              </p>
              <p className="text-gray-700 dark:text-gray-200">
                <span className="font-medium">Tanggal & Waktu:</span>{' '}
                {active.date} • {active.timeRange}
              </p>
              <p className="text-gray-700 dark:text-gray-200">
                <span className="font-medium">Status:</span>{' '}
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                    active.status === 'Disetujui'
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                      : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300'
                  }`}
                >
                  {active.status}
                </span>
              </p>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-3">
              Tips Penggunaan Lab
            </h3>
            <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-2">
              <li>• Datang minimal 10 menit sebelum jadwal dimulai.</li>
              <li>• Bawa KTM dan pastikan sudah terverifikasi.</li>
              <li>• Gunakan fasilitas sesuai keperluan yang diajukan.</li>
            </ul>
          </div>
        </div>
      )}

      {/* Riwayat singkat peminjaman saya */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-gray-800 dark:text-white">
            Riwayat Peminjaman Saya
          </h3>
          <a
            href="/mahasiswa/status"
            className="text-xs text-primary dark:text-blue-300 hover:underline"
          >
            Lihat semua
          </a>
        </div>
        <Table
          rowKey="id"
          columns={[
            { key: 'lab', header: 'Laboratorium' },
            { key: 'purpose', header: 'Keperluan' },
            { key: 'date', header: 'Tanggal' },
            { key: 'timeRange', header: 'Waktu' },
            { key: 'status', header: 'Status' },
          ]}
          data={studentBorrowings}
        />
      </div>
    </section>
  )
}

