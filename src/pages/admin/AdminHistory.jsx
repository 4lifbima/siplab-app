import Table from '../../components/Table.jsx'
import { recentBorrowings } from '../../mock/data.js'

export default function AdminHistory() {
  return (
    <section className="animate-slide-up space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
        Riwayat Peminjaman
      </h2>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Log peminjaman yang sudah selesai atau dibatalkan (data mock).
      </p>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden">
        <Table
          rowKey="id"
          columns={[
            {
              key: 'name',
              header: 'Mahasiswa',
            },
            { key: 'nim', header: 'NIM' },
            { key: 'lab', header: 'Laboratorium' },
            { key: 'time', header: 'Waktu' },
            {
              key: 'status',
              header: 'Status',
            },
          ]}
          data={recentBorrowings}
        />
      </div>
    </section>
  )
}


