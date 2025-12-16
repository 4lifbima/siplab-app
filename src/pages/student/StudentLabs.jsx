import { labs } from '../../mock/data.js'

export default function StudentLabs() {
  return (
    <section className="animate-slide-up space-y-6">
      <div className="mb-2">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Daftar Laboratorium
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Pilih laboratorium untuk melihat fasilitas dan jadwal (mock).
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


