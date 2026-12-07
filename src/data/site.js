// Data kontak resmi perusahaan.
export const CONTACT = {
  wa: '62895406380033', // 0895-4063-80033 dalam format internasional
  waShow: '+62 895-4063-80033',
  email: 'niskalajateknokreasi60@gmail.com',
  addr: 'Gang Delima III, RT.3/RW.1, Desa Ciwareng, Babakancikao, Kab. Purwakarta, Jawa Barat',
  hours: 'Senin – Jumat, 08.00 – 17.00 WIB',
  ig: 'https://www.instagram.com/niskala.teknokreasi?gwpx=YnIzMHNucGJ2bTcy',
  li: '#',
}

export const wa = (text) =>
  `https://wa.me/${CONTACT.wa}?text=${encodeURIComponent(text)}`

export const maps = (query = CONTACT.addr) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

export const mapsEmbed = (query = CONTACT.addr) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed`

export const NAV = [
  ['/', 'Beranda'],
  ['/tentang', 'Tentang'],
  ['/layanan', 'Layanan'],
  ['/pelatihan', 'Pelatihan'],
  ['/hardware', 'Hardware'],
  ['/kontak', 'Kontak'],
]

export const STEPS = [
  ['1', 'Dengar', 'Memahami kondisi, tujuan, dan kendala Anda.'],
  ['2', 'Rancang', 'Menyusun solusi, kurikulum, dan spesifikasi yang tepat.'],
  ['3', 'Bangun', 'Implementasi sistem, pelatihan, dan pengadaan perangkat.'],
  ['4', 'Dampingi', 'Pendampingan, evaluasi, dan dukungan purna-layanan.'],
]

export const MARQUEE = [
  'Transformasi Digital',
  'Pelatihan SDM',
  'Penyediaan Hardware',
  'Aplikasi & Website',
  'Jaringan & Server',
  'AI & Computer Vision',
  'Inovasi Berkelanjutan',
]
