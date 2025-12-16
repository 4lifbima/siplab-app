import { useState } from 'react'
import { labs } from '../../mock/data.js'
import { X, MapPin, Users, Wifi, Clock, Calendar, CheckCircle } from 'lucide-react'

// Lab Detail Modal
function LabDetailModal({ isOpen, onClose, lab }) {
  if (!isOpen || !lab) return null

  // Mock schedule data
  const schedule = [
    { day: 'Senin', slots: ['08:00-10:00', '10:00-12:00', '13:00-15:00', '15:00-17:00'] },
    { day: 'Selasa', slots: ['08:00-10:00', '10:00-12:00', '13:00-15:00', '15:00-17:00'] },
    { day: 'Rabu', slots: ['08:00-10:00', '10:00-12:00', '13:00-15:00', '15:00-17:00'] },
    { day: 'Kamis', slots: ['08:00-10:00', '10:00-12:00', '13:00-15:00', '15:00-17:00'] },
    { day: 'Jumat', slots: ['08:00-10:00', '10:00-12:00', '13:00-15:00'] },
  ]

  // Mock facilities
  const facilities = [
    { name: 'Komputer', count: lab.capacity || 30 },
    { name: 'Internet', speed: lab.featureRight || '100 Mbps' },
    { name: 'AC', status: 'Tersedia' },
    { name: 'Proyektor', status: 'Tersedia' },
    { name: 'Whiteboard', status: 'Tersedia' },
    { name: 'Sound System', status: 'Tersedia' },
  ]

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-3xl mx-4 animate-fade-in max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header with Image */}
        <div className="relative h-48 flex-shrink-0">
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />
          <img
            src={lab.image}
            alt={lab.name}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/30 text-white hover:bg-black/50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-6 z-20 text-white">
            <h2 className="text-2xl font-bold mb-1">{lab.name}</h2>
            <p className="flex items-center gap-2 text-sm opacity-90">
              <MapPin className="w-4 h-4" />
              {lab.location}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Description */}
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            {lab.description}
          </p>

          {/* Info Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-3 text-center">
              <Users className="w-6 h-6 text-primary mx-auto mb-1" />
              <p className="text-sm font-semibold text-gray-900 dark:text-white">{lab.featureLeft}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Kapasitas</p>
            </div>
            <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-3 text-center">
              <Wifi className="w-6 h-6 text-emerald-500 mx-auto mb-1" />
              <p className="text-sm font-semibold text-gray-900 dark:text-white">{lab.featureRight}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Internet</p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-3 text-center">
              <Clock className="w-6 h-6 text-purple-500 mx-auto mb-1" />
              <p className="text-sm font-semibold text-gray-900 dark:text-white">08:00-17:00</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Jam Operasional</p>
            </div>
            <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-3 text-center">
              <Calendar className="w-6 h-6 text-amber-500 mx-auto mb-1" />
              <p className="text-sm font-semibold text-gray-900 dark:text-white">Senin - Jumat</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Hari Operasional</p>
            </div>
          </div>

          {/* Facilities */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-primary" />
              Fasilitas
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {facilities.map((facility, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 p-2 rounded-lg bg-gray-50 dark:bg-slate-700/50"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {facility.name}
                    {facility.count && ` (${facility.count} unit)`}
                    {facility.speed && ` - ${facility.speed}`}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Schedule */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Jadwal Ketersediaan
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-slate-700">
                    <th className="text-left py-2 px-3 font-medium text-gray-600 dark:text-gray-400">Hari</th>
                    <th className="text-left py-2 px-3 font-medium text-gray-600 dark:text-gray-400">Slot Waktu</th>
                  </tr>
                </thead>
                <tbody>
                  {schedule.map((item, idx) => (
                    <tr key={idx} className="border-b border-gray-100 dark:border-slate-700/50">
                      <td className="py-2 px-3 font-medium text-gray-900 dark:text-white">{item.day}</td>
                      <td className="py-2 px-3">
                        <div className="flex flex-wrap gap-1.5">
                          {item.slots.map((slot, slotIdx) => (
                            <span
                              key={slotIdx}
                              className="px-2 py-1 rounded-md text-xs bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
                            >
                              {slot}
                            </span>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              * Jadwal diatas adalah jadwal ketersediaan default. Ketersediaan aktual dapat berbeda tergantung jadwal peminjaman.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 p-4 border-t border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800/50">
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 px-4 rounded-xl border border-gray-200 dark:border-slate-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 font-medium transition-colors"
            >
              Tutup
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 px-4 rounded-xl bg-primary text-white hover:bg-primary-dark font-medium transition-colors"
            >
              Ajukan Peminjaman
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function StudentLabs() {
  const [selectedLab, setSelectedLab] = useState(null)
  const [showModal, setShowModal] = useState(false)

  const handleLabClick = (lab) => {
    setSelectedLab(lab)
    setShowModal(true)
  }

  return (
    <section className="animate-slide-up space-y-6">
      {/* Lab Detail Modal */}
      <LabDetailModal
        isOpen={showModal}
        onClose={() => { setShowModal(false); setSelectedLab(null); }}
        lab={selectedLab}
      />

      <div className="mb-2">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Daftar Laboratorium
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Pilih laboratorium untuk melihat fasilitas dan jadwal ketersediaan.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {labs.map((lab) => (
          <div
            key={lab.id}
            className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300"
          >
            <div className="h-48 bg-gray-200 dark:bg-slate-700 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <img
                src={lab.image}
                alt={lab.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-bold text-lg">{lab.name}</h3>
                <p className="text-xs opacity-90">{lab.location}</p>
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  {lab.featureLeft}
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  {lab.featureRight}
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mb-4">
                {lab.description}
              </p>
              <button
                type="button"
                onClick={() => handleLabClick(lab)}
                className="w-full py-2.5 rounded-xl border border-primary text-primary dark:border-blue-400 dark:text-blue-400 hover:bg-primary hover:text-white dark:hover:bg-blue-400 dark:hover:text-slate-900 font-medium transition-colors text-sm"
              >
                Cek Jadwal & Fasilitas
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
