import { useState } from 'react'
import { labs as initialLabs } from '../../mock/data.js'
import { Plus, Edit, Trash2, X, MapPin, Users, Wifi } from 'lucide-react'

// Modal Component
function Modal({ isOpen, onClose, title, children }) {
    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            />
            <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg mx-4 p-6 animate-fade-in max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h3>
                    <button
                        type="button"
                        onClick={onClose}
                        className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
                {children}
            </div>
        </div>
    )
}

// Delete Confirmation Modal
function DeleteModal({ isOpen, onClose, onConfirm, labName }) {
    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            />
            <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-sm mx-4 p-6 animate-fade-in">
                <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
                        <Trash2 className="w-8 h-8 text-red-500" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        Hapus Laboratorium
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
                        Apakah Anda yakin ingin menghapus <strong>{labName}</strong>? Tindakan ini tidak dapat dibatalkan.
                    </p>
                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-2.5 px-4 rounded-xl border border-gray-200 dark:border-slate-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 font-medium transition-colors"
                        >
                            Batal
                        </button>
                        <button
                            type="button"
                            onClick={onConfirm}
                            className="flex-1 py-2.5 px-4 rounded-xl bg-red-500 text-white hover:bg-red-600 font-medium transition-colors"
                        >
                            Ya, Hapus
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default function AdminLabs() {
    const [labs, setLabs] = useState(initialLabs)
    const [showAddModal, setShowAddModal] = useState(false)
    const [showEditModal, setShowEditModal] = useState(false)
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [selectedLab, setSelectedLab] = useState(null)
    const [form, setForm] = useState({
        name: '',
        location: '',
        capacity: '',
        featureLeft: '',
        featureRight: '',
        description: '',
        image: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    })

    const resetForm = () => {
        setForm({
            name: '',
            location: '',
            capacity: '',
            featureLeft: '',
            featureRight: '',
            description: '',
            image: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        })
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
    }

    const handleAdd = (e) => {
        e.preventDefault()
        if (!form.name || !form.location) return

        const newLab = {
            id: Date.now(),
            ...form,
            capacity: parseInt(form.capacity) || 20,
        }
        setLabs((prev) => [...prev, newLab])
        resetForm()
        setShowAddModal(false)
    }

    const handleEditClick = (lab) => {
        setSelectedLab(lab)
        setForm({
            name: lab.name,
            location: lab.location,
            capacity: lab.capacity?.toString() || '',
            featureLeft: lab.featureLeft || '',
            featureRight: lab.featureRight || '',
            description: lab.description || '',
            image: lab.image || '',
        })
        setShowEditModal(true)
    }

    const handleEdit = (e) => {
        e.preventDefault()
        if (!selectedLab) return

        setLabs((prev) =>
            prev.map((lab) =>
                lab.id === selectedLab.id
                    ? { ...lab, ...form, capacity: parseInt(form.capacity) || 20 }
                    : lab
            )
        )
        resetForm()
        setShowEditModal(false)
        setSelectedLab(null)
    }

    const handleDeleteClick = (lab) => {
        setSelectedLab(lab)
        setShowDeleteModal(true)
    }

    const handleDelete = () => {
        if (!selectedLab) return
        setLabs((prev) => prev.filter((lab) => lab.id !== selectedLab.id))
        setShowDeleteModal(false)
        setSelectedLab(null)
    }

    const FormFields = () => (
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Nama Lab <span className="text-red-500">*</span>
                </label>
                <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Lab RPL"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white text-sm"
                    required
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Lokasi <span className="text-red-500">*</span>
                </label>
                <input
                    type="text"
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="Gedung A, Lantai 2"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white text-sm"
                    required
                />
            </div>
            <div className="grid grid-cols-3 gap-3">
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Kapasitas
                    </label>
                    <input
                        type="number"
                        name="capacity"
                        value={form.capacity}
                        onChange={handleChange}
                        placeholder="30"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white text-sm"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Fitur 1
                    </label>
                    <input
                        type="text"
                        name="featureLeft"
                        value={form.featureLeft}
                        onChange={handleChange}
                        placeholder="30 PC"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white text-sm"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Fitur 2
                    </label>
                    <input
                        type="text"
                        name="featureRight"
                        value={form.featureRight}
                        onChange={handleChange}
                        placeholder="100 Mbps"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white text-sm"
                    />
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Deskripsi
                </label>
                <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Deskripsi laboratorium..."
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white text-sm resize-none"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    URL Gambar
                </label>
                <input
                    type="url"
                    name="image"
                    value={form.image}
                    onChange={handleChange}
                    placeholder="https://..."
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white text-sm"
                />
            </div>
        </div>
    )

    return (
        <section className="animate-slide-up space-y-6">
            {/* Add Modal */}
            <Modal
                isOpen={showAddModal}
                onClose={() => { setShowAddModal(false); resetForm(); }}
                title="Tambah Laboratorium"
            >
                <form onSubmit={handleAdd}>
                    <FormFields />
                    <div className="flex gap-3 mt-6">
                        <button
                            type="button"
                            onClick={() => { setShowAddModal(false); resetForm(); }}
                            className="flex-1 py-2.5 px-4 rounded-xl border border-gray-200 dark:border-slate-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 font-medium transition-colors"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            className="flex-1 py-2.5 px-4 rounded-xl bg-primary text-white hover:bg-primary-dark font-medium transition-colors"
                        >
                            Simpan
                        </button>
                    </div>
                </form>
            </Modal>

            {/* Edit Modal */}
            <Modal
                isOpen={showEditModal}
                onClose={() => { setShowEditModal(false); resetForm(); setSelectedLab(null); }}
                title="Edit Laboratorium"
            >
                <form onSubmit={handleEdit}>
                    <FormFields />
                    <div className="flex gap-3 mt-6">
                        <button
                            type="button"
                            onClick={() => { setShowEditModal(false); resetForm(); setSelectedLab(null); }}
                            className="flex-1 py-2.5 px-4 rounded-xl border border-gray-200 dark:border-slate-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 font-medium transition-colors"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            className="flex-1 py-2.5 px-4 rounded-xl bg-primary text-white hover:bg-primary-dark font-medium transition-colors"
                        >
                            Update
                        </button>
                    </div>
                </form>
            </Modal>

            {/* Delete Confirmation Modal */}
            <DeleteModal
                isOpen={showDeleteModal}
                onClose={() => { setShowDeleteModal(false); setSelectedLab(null); }}
                onConfirm={handleDelete}
                labName={selectedLab?.name}
            />

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-2">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                        Daftar Laboratorium
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">
                        Kelola data laboratorium yang tersedia.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => setShowAddModal(true)}
                    className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors text-sm font-medium shadow-lg shadow-primary/20"
                >
                    <Plus className="w-4 h-4" />
                    Tambah Lab
                </button>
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
                                <p className="text-xs opacity-90 flex items-center gap-1">
                                    <MapPin className="w-3 h-3" />
                                    {lab.location}
                                </p>
                            </div>
                        </div>
                        <div className="p-5">
                            <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                                <span className="flex items-center gap-1">
                                    <Users className="w-4 h-4 text-primary" />
                                    {lab.featureLeft}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Wifi className="w-4 h-4 text-emerald-500" />
                                    {lab.featureRight}
                                </span>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mb-4">
                                {lab.description}
                            </p>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={() => handleEditClick(lab)}
                                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-primary text-primary dark:border-blue-400 dark:text-blue-400 hover:bg-primary hover:text-white dark:hover:bg-blue-400 dark:hover:text-slate-900 font-medium transition-colors text-sm"
                                >
                                    <Edit className="w-4 h-4" />
                                    Edit
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleDeleteClick(lab)}
                                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-red-500 text-red-500 hover:bg-red-500 hover:text-white font-medium transition-colors text-sm"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
