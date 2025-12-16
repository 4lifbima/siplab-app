import { useState } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import { User, Mail, Shield, Calendar, Edit, Save, X, Camera } from 'lucide-react'

export default function AdminProfile() {
    const { user } = useAuth()
    const [isEditing, setIsEditing] = useState(false)
    const [form, setForm] = useState({
        name: user?.name || 'Admin Lab',
        email: user?.email || 'admin@ung.ac.id',
        phone: '082145678901',
        department: 'Teknik Informatika',
    })
    const [savedForm, setSavedForm] = useState({ ...form })

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
    }

    const handleSave = () => {
        setSavedForm({ ...form })
        setIsEditing(false)
    }

    const handleCancel = () => {
        setForm({ ...savedForm })
        setIsEditing(false)
    }

    return (
        <section className="animate-slide-up space-y-6 max-w-3xl">
            <div className="mb-2">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                    Profil Saya
                </h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Kelola informasi profil akun Anda
                </p>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden">
                {/* Header Banner */}
                <div className="h-32 bg-gradient-to-r from-primary to-blue-700 relative">
                    <div className="absolute -bottom-12 left-6">
                        <div className="w-24 h-24 rounded-2xl bg-white dark:bg-slate-800 border-4 border-white dark:border-slate-800 shadow-lg flex items-center justify-center text-3xl font-bold text-primary">
                            {form.name?.[0] || 'A'}
                        </div>
                        <button
                            type="button"
                            className="absolute bottom-0 right-0 p-1.5 rounded-full bg-primary text-white hover:bg-primary-dark transition-colors"
                        >
                            <Camera className="w-3 h-3" />
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="pt-16 px-6 pb-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                                {savedForm.name}
                            </h3>
                            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                                <Shield className="w-4 h-4 text-primary" />
                                <span>Administrator</span>
                            </div>
                        </div>
                        {!isEditing ? (
                            <button
                                type="button"
                                onClick={() => setIsEditing(true)}
                                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 dark:border-slate-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 text-sm font-medium transition-colors"
                            >
                                <Edit className="w-4 h-4" />
                                Edit Profil
                            </button>
                        ) : (
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={handleCancel}
                                    className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 dark:border-slate-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 text-sm font-medium transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                    Batal
                                </button>
                                <button
                                    type="button"
                                    onClick={handleSave}
                                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white hover:bg-primary-dark text-sm font-medium transition-colors"
                                >
                                    <Save className="w-4 h-4" />
                                    Simpan
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-gray-400">
                                <User className="w-4 h-4" />
                                Nama Lengkap
                            </label>
                            {isEditing ? (
                                <input
                                    type="text"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white text-sm"
                                />
                            ) : (
                                <p className="text-gray-900 dark:text-white font-medium">
                                    {savedForm.name}
                                </p>
                            )}
                        </div>

                        <div className="space-y-1">
                            <label className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-gray-400">
                                <Mail className="w-4 h-4" />
                                Email
                            </label>
                            {isEditing ? (
                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white text-sm"
                                />
                            ) : (
                                <p className="text-gray-900 dark:text-white font-medium">
                                    {savedForm.email}
                                </p>
                            )}
                        </div>

                        <div className="space-y-1">
                            <label className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-gray-400">
                                <Calendar className="w-4 h-4" />
                                No. Telepon
                            </label>
                            {isEditing ? (
                                <input
                                    type="tel"
                                    name="phone"
                                    value={form.phone}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white text-sm"
                                />
                            ) : (
                                <p className="text-gray-900 dark:text-white font-medium">
                                    {savedForm.phone}
                                </p>
                            )}
                        </div>

                        <div className="space-y-1">
                            <label className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-gray-400">
                                <Shield className="w-4 h-4" />
                                Departemen
                            </label>
                            {isEditing ? (
                                <input
                                    type="text"
                                    name="department"
                                    value={form.department}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white text-sm"
                                />
                            ) : (
                                <p className="text-gray-900 dark:text-white font-medium">
                                    {savedForm.department}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-100 dark:border-slate-700">
                    <p className="text-2xl font-bold text-primary">156</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Total Peminjaman Disetujui</p>
                </div>
                <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-100 dark:border-slate-700">
                    <p className="text-2xl font-bold text-amber-500">8</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Menunggu Persetujuan</p>
                </div>
                <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-100 dark:border-slate-700">
                    <p className="text-2xl font-bold text-emerald-500">3</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Lab Dikelola</p>
                </div>
            </div>
        </section>
    )
}
