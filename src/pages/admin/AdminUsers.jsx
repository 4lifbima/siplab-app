import { useState } from 'react'
import { users as initialUsers } from '../../mock/data.js'
import Table from '../../components/Table.jsx'
import { Plus } from 'lucide-react'

export default function AdminUsers() {
  const [users, setUsers] = useState(initialUsers)
  const [form, setForm] = useState({
    name: '',
    email: '',
    role: 'Mahasiswa',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleAdd = (e) => {
    e.preventDefault()
    if (!form.name || !form.email) return
    setUsers((prev) => [
      ...prev,
      {
        id: Date.now(),
        ...form,
        status: 'Aktif',
      },
    ])
    setForm({ name: '', email: '', role: 'Mahasiswa' })
  }

  const toggleStatus = (id) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === 'Aktif' ? 'Nonaktif' : 'Aktif' }
          : u,
      ),
    )
  }

  return (
    <section className="animate-slide-up space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center mb-2">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Manajemen Pengguna
        </h2>
      </div>

      {/* Simple Create Form (mock CRUD) */}
      <form
        onSubmit={handleAdd}
        className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 space-y-3"
      >
        <div className="flex flex-wrap gap-3">
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Nama Lengkap"
            className="flex-1 min-w-[180px] px-3 py-2 rounded-lg bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 text-sm dark:text-white"
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="flex-1 min-w-[180px] px-3 py-2 rounded-lg bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 text-sm dark:text-white"
          />
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="px-3 py-2 rounded-lg bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 text-sm text-gray-600 dark:text-gray-200"
          >
            <option>Mahasiswa</option>
            <option>Dosen</option>
            <option>Admin</option>
          </select>
          <button
            type="submit"
            className="inline-flex items-center gap-1 px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-blue-800 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Tambah
          </button>
        </div>
        <p className="text-[11px] text-gray-400 dark:text-gray-500">
          CRUD ini hanya simulasi di sisi frontend (state lokal), belum terhubung
          ke API.
        </p>
      </form>

      {/* Users Table */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden">
        <Table
          rowKey="id"
          columns={[
            { key: 'name', header: 'Nama' },
            { key: 'email', header: 'Email' },
            { key: 'role', header: 'Peran' },
            {
              key: 'status',
              header: 'Status',
              render: (row) => (
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    row.status === 'Aktif'
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                      : 'bg-gray-100 text-gray-600 dark:bg-slate-700/50 dark:text-gray-300'
                  }`}
                >
                  {row.status}
                </span>
              ),
            },
            {
              key: 'aksi',
              header: 'Aksi',
              render: (row) => (
                <button
                  type="button"
                  onClick={() => toggleStatus(row.id)}
                  className="text-xs px-3 py-1 rounded-md bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-slate-600"
                >
                  {row.status === 'Aktif' ? 'Nonaktifkan' : 'Aktifkan'}
                </button>
              ),
            },
          ]}
          data={users}
        />
      </div>
    </section>
  )
}


