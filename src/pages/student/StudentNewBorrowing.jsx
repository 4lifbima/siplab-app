import { useState } from 'react'
import { labs } from '../../mock/data.js'
import { CheckCircle, X, Send } from 'lucide-react'

// Success Modal
function SuccessModal({ isOpen, onClose, data }) {
  if (!isOpen) return null

  const selectedLab = labs.find(l => l.id === parseInt(data?.labId))

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6 animate-fade-in">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-4 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center">
            <CheckCircle className="w-10 h-10 text-emerald-500" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Pengajuan Berhasil!
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
            Pengajuan peminjaman laboratorium Anda telah berhasil dikirim dan sedang menunggu persetujuan admin.
          </p>

          {/* Summary */}
          <div className="bg-gray-50 dark:bg-slate-700/50 rounded-xl p-4 text-left mb-6">
            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              Ringkasan Pengajuan:
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Lab</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {selectedLab?.name || '-'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Tanggal</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {data?.date || '-'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Waktu</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {data?.startTime} - {data?.endTime}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Keperluan</span>
                <span className="font-medium text-gray-900 dark:text-white truncate max-w-[150px]">
                  {data?.purpose || '-'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-left mb-6">
            <div className="text-blue-500">
              <Send className="w-5 h-5" />
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-300">
              Anda akan menerima notifikasi saat pengajuan Anda telah ditinjau oleh admin.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl bg-primary text-white hover:bg-primary-dark font-medium transition-colors"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  )
}

export default function StudentNewBorrowing() {
  const [form, setForm] = useState({
    labId: labs[0]?.id ?? '',
    date: '',
    startTime: '',
    endTime: '',
    purpose: '',
  })
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [submittedData, setSubmittedData] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setSubmittedData({ ...form })
    setShowSuccessModal(true)
    setIsLoading(false)

    // Reset form
    setForm({
      labId: labs[0]?.id ?? '',
      date: '',
      startTime: '',
      endTime: '',
      purpose: '',
    })
  }

  return (
    <section className="animate-slide-up space-y-6 max-w-3xl">
      {/* Success Modal */}
      <SuccessModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        data={submittedData}
      />

      <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
        Form Pengajuan Peminjaman
      </h2>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Isi form berikut untuk mengajukan peminjaman laboratorium.
      </p>

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-6 space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
              Pilih Laboratorium <span className="text-red-500">*</span>
            </label>
            <select
              name="labId"
              value={form.labId}
              onChange={handleChange}
              className="px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 text-sm text-gray-700 dark:text-gray-100"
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
              Tanggal <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 text-sm text-gray-700 dark:text-gray-100"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
              Jam Mulai <span className="text-red-500">*</span>
            </label>
            <input
              type="time"
              name="startTime"
              value={form.startTime}
              onChange={handleChange}
              className="px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 text-sm text-gray-700 dark:text-gray-100"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
              Jam Selesai <span className="text-red-500">*</span>
            </label>
            <input
              type="time"
              name="endTime"
              value={form.endTime}
              onChange={handleChange}
              className="px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 text-sm text-gray-700 dark:text-gray-100"
              required
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
            Keperluan Peminjaman <span className="text-red-500">*</span>
          </label>
          <textarea
            name="purpose"
            value={form.purpose}
            onChange={handleChange}
            rows={3}
            placeholder="Contoh: Mengerjakan skripsi, praktikum mandiri, dsb."
            className="px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 text-sm text-gray-700 dark:text-gray-100 resize-none"
            required
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="reset"
            className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-600 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
          >
            Reset
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-dark transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span>Mengirim...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Kirim Pengajuan</span>
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  )
}
