import Table from '../../components/Table.jsx'
import { studentBorrowings } from '../../mock/data.js'

export default function StudentMyBorrowings() {
  return (
    <section className="animate-slide-up space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
        Status Peminjaman Saya
      </h2>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Pantau semua pengajuan peminjaman laboratorium yang pernah Anda lakukan.
      </p>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden">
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


