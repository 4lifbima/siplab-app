import { CalendarCheck, Clock, DoorOpen, Users } from 'lucide-react'

const iconMap = {
  'calendar-check': CalendarCheck,
  clock: Clock,
  'door-open': DoorOpen,
  users: Users,
}

export default function StatCard({ icon, value, label, trend }) {
  const Icon = iconMap[icon] ?? CalendarCheck

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 hover:shadow-md transition-shadow group">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-primary dark:text-blue-300">
          <Icon className="w-6 h-6" />
        </div>
        {trend && (
          <span className="text-xs font-semibold px-2 py-1 bg-green-100 text-green-700 rounded-md">
            {trend}
          </span>
        )}
      </div>
      <h3 className="text-3xl font-bold text-gray-800 dark:text-white">{value}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
    </div>
  )
}


