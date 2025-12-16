import { useState } from 'react'
import { borrowRequests } from '../../mock/data.js'
import Table from '../../components/Table.jsx'
import { Check, X, FileImage, Plus } from 'lucide-react'

export default function AdminBorrowings() {
  const [requests, setRequests] = useState(borrowRequests)

  const updateStatus = (id, status) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r)),
    )
  }

  return (
    <section className="animate-slide-up space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center mb-2">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Manajemen Peminjaman
        </h2>
        <button
          type="button"
          className="mt-4 md:mt-0 px-4 py-2 bg-primary hover:bg-blue-800 text-white rounded-lg flex items-center gap-2 shadow-lg shadow-blue-900/20 transition-all"
        >
          <Plus className="w-4 h-4" />
          Buat Peminjaman (Mock)
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 mb-4 flex flex-wrap gap-4 items-center">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Filter & pencarian belum terhubung ke backend (mock only).
        </p>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden">
        <Table
          rowKey="id"
          columns={[
            {
              key: 'peminjam',
              header: 'Peminjam',
              render: (row) => (
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {row.name}
                  </div>
                  <div className="text-xs text-gray-500">{row.nim}</div>
                </div>
              ),
            },
            { key: 'lab', header: 'Laboratorium' },
            { key: 'purpose', header: 'Keperluan' },
            {
              key: 'waktu',
              header: 'Waktu & Durasi',
              render: (row) => (
                <div className="text-gray-600 dark:text-gray-300">
                  <div>{row.date}</div>
                  <div className="text-xs text-gray-400">{row.timeRange}</div>
                </div>
              ),
            },
            {
              key: 'ktm',
              header: 'KTM',
              render: () => (
                <button
                  type="button"
                  className="flex items-center gap-1 text-xs text-blue-600 hover:underline"
                >
                  <FileImage className="w-3 h-3" /> Lihat KTM
                </button>
              ),
            },
            {
              key: 'status',
              header: 'Status',
              render: (row) => {
                const colorMap = {
                  Pending:
                    'bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300',
                  Disetujui:
                    'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-300',
                  Ditolak:
                    'bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300',
                }
                return (
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${colorMap[row.status]}`}
                  >
                    {row.status}
                  </span>
                )
              },
            },
            {
              key: 'aksi',
              header: 'Aksi',
              render: (row) => (
                <div className="flex justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateStatus(row.id, 'Disetujui')}
                    className="p-1.5 rounded-lg bg-green-50 text-green-600 hover:bg-green-100"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => updateStatus(row.id, 'Ditolak')}
                    className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ),
            },
          ]}
          data={requests}
        />
      </div>
    </section>
  )
}


