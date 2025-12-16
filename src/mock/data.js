// Mock data untuk mensimulasikan database sederhana

export const adminStats = [
  {
    id: 'todayBorrowings',
    label: 'Peminjaman Hari Ini',
    value: 24,
    trend: '+12%',
    trendColor: 'green',
    icon: 'calendar-check',
  },
  {
    id: 'pending',
    label: 'Menunggu Persetujuan',
    value: 8,
    icon: 'clock',
  },
  {
    id: 'labsAvailable',
    label: 'Lab Tersedia Sekarang',
    value: '5/8',
    icon: 'door-open',
  },
  {
    id: 'activeStudents',
    label: 'Mahasiswa Aktif',
    value: '1.2k',
    icon: 'users',
  },
]

export const recentBorrowings = [
  {
    id: 1,
    name: 'Rizal Fakhri',
    nim: '531420001',
    lab: 'Lab RPL',
    time: '08:00 - 10:00',
    status: 'Pending',
  },
  {
    id: 2,
    name: 'Siti Aminah',
    nim: '531420023',
    lab: 'Lab Jaringan',
    time: '13:00 - 15:30',
    status: 'Disetujui',
  },
  {
    id: 3,
    name: 'Budi Utomo',
    nim: '531420045',
    lab: 'Lab Multimedia',
    time: '09:00 - 11:00',
    status: 'Ditolak',
  },
]

export const notifications = [
  {
    id: 1,
    title: 'Jadwal Maintenance Lab',
    body: 'Lab Jaringan akan maintenance pada Sabtu, 12 Des 2024.',
    timeAgo: '2 jam yang lalu',
    color: 'blue',
  },
  {
    id: 2,
    title: 'Pengajuan Peminjaman Baru',
    body: '5 Mahasiswa mengajukan peminjaman alat hari ini.',
    timeAgo: '5 jam yang lalu',
    color: 'yellow',
  },
]

export const borrowRequests = [
  {
    id: 1,
    name: 'Rahmat Gobel',
    nim: '531419022',
    lab: 'Lab Rekayasa Perangkat Lunak',
    purpose: 'Mengerjakan Skripsi',
    date: '12 Des 2024',
    timeRange: '08:00 - 11:00 (3 Jam)',
    status: 'Pending',
  },
  {
    id: 2,
    name: 'Ayu Lestari',
    nim: '531420011',
    lab: 'Lab Komputasi Dasar',
    purpose: 'Praktikum Mandiri',
    date: '12 Des 2024',
    timeRange: '13:00 - 15:00 (2 Jam)',
    status: 'Disetujui',
  },
]

export const labs = [
  {
    id: 1,
    name: 'Lab RPL',
    location: 'Gedung A, Lantai 2',
    capacity: 30,
    featureLeft: '30 Kapasitas',
    featureRight: '100 Mbps',
    description:
      'Laboratorium Rekayasa Perangkat Lunak dilengkapi dengan 30 PC High-End untuk pengembangan software dan mobile apps.',
    image:
      'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    name: 'Lab Jaringan',
    location: 'Gedung B, Lantai 1',
    capacity: 25,
    featureLeft: '25 Kapasitas',
    featureRight: 'Cisco Rack',
    description:
      'Fokus pada praktikum Jaringan Komputer, Keamanan Siber, dan Cloud Computing dengan perangkat keras router fisik.',
    image:
      'https://images.unsplash.com/photo-1558494949-efc535b5c4c1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    name: 'Lab Multimedia',
    location: 'Gedung A, Lantai 3',
    capacity: 20,
    featureLeft: '20 Kapasitas',
    featureRight: 'Studio',
    description:
      'Dilengkapi dengan Mac Studio dan Tablet Grafis untuk keperluan Desain Grafis, Video Editing, dan Animasi.',
    image:
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
]

export const users = [
  {
    id: 1,
    name: 'Admin Lab',
    email: 'admin@ung.ac.id',
    password: 'admin123',
    role: 'admin',
    status: 'Aktif',
  },
  {
    id: 2,
    name: 'Alif Bima Pradana',
    email: 'alifbima@ung.ac.id',
    password: 'alifbima123',
    role: 'student',
    status: 'Aktif',
  },
  {
    id: 3,
    name: 'Siti Aminah',
    email: 'siti.aminah@ung.ac.id',
    password: 'siti123',
    role: 'student',
    status: 'Nonaktif',
  },
]

export const studentBorrowings = [
  {
    id: 1,
    lab: 'Lab RPL',
    purpose: 'Mengerjakan Tugas Besar',
    date: '13 Des 2024',
    timeRange: '09:00 - 11:00 (2 Jam)',
    status: 'Pending',
  },
  {
    id: 2,
    lab: 'Lab Multimedia',
    purpose: 'Editing Video',
    date: '10 Des 2024',
    timeRange: '13:00 - 15:00 (2 Jam)',
    status: 'Disetujui',
  },
]


