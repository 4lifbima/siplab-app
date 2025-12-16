import { useState } from 'react'
import { labs } from '../../mock/data.js'

export default function StudentNewBorrowing() {
  const [form, setForm] = useState({
    labId: labs[0]?.id ?? '',
    date: '',
    startTime: '',
    endTime: '',
    purpose: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Mock submit – di dunia nyata akan dikirim ke API
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 2500)
  }

  return (
    <section className="animate-slide-up space-y-6 max-w-3xl">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
        Form Pengajuan Peminjaman
      </h2>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Isi form berikut untuk mengajukan peminjaman laboratorium. Data ini
        hanya simulasi (mock) dan belum tersambung ke sistem SIPLAB sebenarnya.
      </p>

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-6 space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
              Pilih Laboratorium
            </label>
            <select
              name="labId"
              value={form.labId}
              onChange={handleChange}
              className="px-3 py-2 rounded-lg bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 text-sm text-gray-700 dark:text-gray-100"
              required
            >
              {labs.map((lab) => (
                <option key={lab.id} value={lab.id}>
                  {lab.name} - {lab.location}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
              Tanggal
            </label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="px-3 py-2 rounded-lg bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 text-sm text-gray-700 dark:text-gray-100"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
              Jam Mulai
            </label>
            <input
              type="time"
              name="startTime"
              value={form.startTime}
              onChange={handleChange}
              className="px-3 py-2 rounded-lg bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 text-sm text-gray-700 dark:text-gray-100"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
              Jam Selesai
            </label>
            <input
              type="time"
              name="endTime"
              value={form.endTime}
              onChange={handleChange}
              className="px-3 py-2 rounded-lg bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 text-sm text-gray-700 dark:text-gray-100"
              required
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
            Keperluan Peminjaman
          </label>
          <textarea
            name="purpose"
            value={form.purpose}
            onChange={handleChange}
            rows={3}
            placeholder="Contoh: Mengerjakan skripsi, praktikum mandiri, dsb."
            className="px-3 py-2 rounded-lg bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 text-sm text-gray-700 dark:text-gray-100 resize-none"
            required
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="reset"
            className="px-4 py-2 rounded-lg border border-gray-200 dark:border-slate-600 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700"
          >
            Reset
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-light transition-colors"
          >
            Kirim Pengajuan
          </button>
        </div>

        {submitted && (
          <p className="text-xs text-emerald-500 mt-2">
            Pengajuan terkirim (mock). Di implementasi asli, data akan dikirim ke
            backend SIPLAB.
          </p>
        )}
      </form>
    </section>
  )
}


