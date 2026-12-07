// Kunci kategori tetap sama agar filter tidak berubah saat bahasa diganti.
export const HARDWARE_FILTERS = [
  'Semua',
  'Komputer',
  'Jaringan',
  'Server',
  'Keamanan',
  'Presentasi',
  'IoT',
]

export const HARDWARE_CATEGORIES = {
  id: {
    Semua: 'Semua',
    Komputer: 'Komputer',
    Jaringan: 'Jaringan',
    Server: 'Server',
    Keamanan: 'Keamanan',
    Presentasi: 'Presentasi',
    IoT: 'IoT',
  },
  en: {
    Semua: 'All',
    Komputer: 'Computers',
    Jaringan: 'Networking',
    Server: 'Servers',
    Keamanan: 'Security',
    Presentasi: 'Presentation',
    IoT: 'IoT',
  },
}

export const HARDWARE = {
  id: [
    {
      category: 'Komputer',
      icon: 'laptop',
      title: 'Laptop & PC Kerja',
      desc: 'Perangkat kerja untuk kantor, sekolah, dan instansi.',
      tags: ['Laptop', 'PC Desktop', 'All-in-One'],
    },
    {
      category: 'Komputer',
      icon: 'chip',
      title: 'Workstation AI & Desain',
      desc: 'Performa tinggi untuk pengembangan AI, rendering, dan desain.',
      tags: ['GPU', 'Workstation', 'Monitor'],
    },
    {
      category: 'Jaringan',
      icon: 'network',
      title: 'Router, Switch & Access Point',
      desc: 'Infrastruktur jaringan stabil lengkap dengan instalasi.',
      tags: ['Router', 'Switch', 'Access Point'],
    },
    {
      category: 'Jaringan',
      icon: 'globe',
      title: 'Wi-Fi Area Luas',
      desc: 'Jangkauan internet merata untuk gedung, sekolah, dan kawasan.',
      tags: ['Mesh', 'Outdoor AP', 'Kabel'],
    },
    {
      category: 'Server',
      icon: 'server',
      title: 'Server & Storage',
      desc: 'Server on-premise dan penyimpanan untuk data organisasi.',
      tags: ['Rack Server', 'NAS', 'UPS'],
    },
    {
      category: 'Server',
      icon: 'shield',
      title: 'Backup & Keamanan Data',
      desc: 'Solusi cadangan dan perlindungan data terpusat.',
      tags: ['Backup', 'Firewall', 'Antivirus'],
    },
    {
      category: 'Keamanan',
      icon: 'cam',
      title: 'CCTV & Sistem Pemantauan',
      desc: 'Pemasangan kamera dan pemantauan dengan perekam terpusat.',
      tags: ['IP Camera', 'NVR', 'Akses Kontrol'],
    },
    {
      category: 'Presentasi',
      icon: 'proj',
      title: 'Proyektor & Smart Display',
      desc: 'Perangkat presentasi untuk ruang rapat dan ruang kelas.',
      tags: ['Proyektor', 'Smart TV', 'Interactive Panel'],
    },
    {
      category: 'IoT',
      icon: 'chip',
      title: 'Sensor & Otomasi IoT',
      desc: 'Perangkat IoT untuk pemantauan dan otomasi proses.',
      tags: ['Sensor', 'Gateway', 'Mikrokontroler'],
    },
  ],
  en: [
    {
      category: 'Komputer',
      icon: 'laptop',
      title: 'Laptops & Work PCs',
      desc: 'Work devices for offices, schools, and public institutions.',
      tags: ['Laptop', 'Desktop PC', 'All-in-One'],
    },
    {
      category: 'Komputer',
      icon: 'chip',
      title: 'AI & Design Workstations',
      desc: 'High performance for AI development, rendering, and design.',
      tags: ['GPU', 'Workstation', 'Monitor'],
    },
    {
      category: 'Jaringan',
      icon: 'network',
      title: 'Routers, Switches & Access Points',
      desc: 'Reliable network infrastructure complete with installation.',
      tags: ['Router', 'Switch', 'Access Point'],
    },
    {
      category: 'Jaringan',
      icon: 'globe',
      title: 'Wide-Area Wi-Fi',
      desc: 'Even internet coverage for buildings, schools, and whole areas.',
      tags: ['Mesh', 'Outdoor AP', 'Cabling'],
    },
    {
      category: 'Server',
      icon: 'server',
      title: 'Servers & Storage',
      desc: 'On-premise servers and storage for organizational data.',
      tags: ['Rack Server', 'NAS', 'UPS'],
    },
    {
      category: 'Server',
      icon: 'shield',
      title: 'Backup & Data Security',
      desc: 'Centralized backup and data protection solutions.',
      tags: ['Backup', 'Firewall', 'Antivirus'],
    },
    {
      category: 'Keamanan',
      icon: 'cam',
      title: 'CCTV & Monitoring Systems',
      desc: 'Camera installation and monitoring with centralized recording.',
      tags: ['IP Camera', 'NVR', 'Access Control'],
    },
    {
      category: 'Presentasi',
      icon: 'proj',
      title: 'Projectors & Smart Displays',
      desc: 'Presentation devices for meeting rooms and classrooms.',
      tags: ['Projector', 'Smart TV', 'Interactive Panel'],
    },
    {
      category: 'IoT',
      icon: 'chip',
      title: 'IoT Sensors & Automation',
      desc: 'IoT devices for monitoring and process automation.',
      tags: ['Sensor', 'Gateway', 'Microcontroller'],
    },
  ],
}

export const HARDWARE_PERKS = {
  id: [
    ['check', 'Rekomendasi Tepat', 'Spesifikasi disesuaikan dengan kebutuhan, bukan sekadar yang termahal.'],
    ['wrench', 'Instalasi Siap Pakai', 'Perangkat dipasang, dikonfigurasi, dan diuji hingga berjalan.'],
    ['shield', 'Dukungan Purna-Jual', 'Garansi sesuai ketentuan produk serta bantuan teknis berkelanjutan.'],
  ],
  en: [
    ['check', 'The Right Recommendation', 'Specifications matched to your needs, not just the most expensive option.'],
    ['wrench', 'Ready-to-Use Installation', 'Devices installed, configured, and tested until they run.'],
    ['shield', 'After-Sales Support', 'Warranty per product terms plus ongoing technical assistance.'],
  ],
}

export const PROCUREMENT_STEPS = {
  id: [
    ['1', 'Analisis', 'Menentukan kebutuhan & anggaran.'],
    ['2', 'Penawaran', 'Spesifikasi dan harga yang jelas.'],
    ['3', 'Pengiriman', 'Perangkat dikirim dan diperiksa.'],
    ['4', 'Instalasi', 'Pemasangan, uji, dan serah terima.'],
  ],
  en: [
    ['1', 'Analysis', 'Determine your needs & budget.'],
    ['2', 'Quotation', 'Clear specifications and pricing.'],
    ['3', 'Delivery', 'Devices shipped and inspected.'],
    ['4', 'Installation', 'Setup, testing, and handover.'],
  ],
}
