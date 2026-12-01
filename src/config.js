// Edit values here to update the entire website

export const WHATSAPP_NUMBER = '6281260002692'
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`

// 6281234567890 -> +62 812-3456-7890
const formatWhatsApp = (num) => {
  if (!num || num.length < 8) return num
  return `+${num.slice(0, 2)} ${num.slice(2, 5)}-${num.slice(5, 9)}-${num.slice(9)}`.replace(/-$/, '')
}
export const WHATSAPP_DISPLAY = formatWhatsApp(WHATSAPP_NUMBER)

export const BUSINESS_INFO = {
  name: 'Bright Auto Spa',
  tagline: 'Cuci dan detailing mobil & motor',
  description: 'Bright Auto Spa adalah tempat perawatan dan pencucian kendaraan yang menyediakan layanan cuci mobil dan motor dengan mengutamakan kebersihan, kualitas, dan kepuasan pelanggan.',
  area: 'Ciater, Serpong',
  address: 'Jl. Ciater Raya No.76, Ciater, Kec. Serpong, Kota Tangerang Selatan, Banten 15310',
  operatingDays: 'Setiap hari',
  operatingTime: '08.00–21.00 WIB',
}

export const HERO_IMAGE = '/hero-wash-bay.jpg'
export const ABOUT_IMAGE = 'https://images.unsplash.com/photo-1520340356584-f9917d14ee58?w=1200&q=80'

export const SERVICES = [
  { id: 'mobil-basic', category: 'MOBIL', name: 'Cuci Mobil Basic', description: 'Pencucian eksterior standar untuk menjaga kebersihan harian mobil Anda', price: 50000, duration: '30 menit', popular: false },
  { id: 'mobil-premium', category: 'MOBIL', name: 'Cuci Mobil Premium', description: 'Cuci eksterior dan interior dengan perawatan lebih lengkap', price: 120000, duration: '60 menit', popular: true },
  { id: 'mobil-detailing', category: 'MOBIL', name: 'Full Detailing Mobil', description: 'Perawatan eksterior dan interior hingga detail terkecil, untuk tampilan seperti di showroom', price: 500000, duration: '180 menit', popular: false },
  { id: 'motor-basic', category: 'MOTOR', name: 'Cuci Motor Basic', description: 'Pencucian standar agar motor tetap bersih dan terawat', price: 25000, duration: '20 menit', popular: false },
  { id: 'motor-premium', category: 'MOTOR', name: 'Cuci Motor Premium', description: 'Cuci menyeluruh dengan semir dan perlindungan cat', price: 60000, duration: '45 menit', popular: true },
  { id: 'motor-detailing', category: 'MOTOR', name: 'Detailing Motor', description: 'Detailing menyeluruh untuk mengembalikan kilau dan kondisi motor', price: 250000, duration: '120 menit', popular: false },
]

export const formatRupiah = (value) => `Rp ${value.toLocaleString('id-ID')}`

export const ADVANTAGES = [
  { title: 'Hasil bersih dan mengkilap', description: 'Standar kualitas yang sama untuk setiap kendaraan yang kami rawat' },
  { title: 'Pengerjaan profesional', description: 'Tim terlatih dan berpengalaman dalam detailing kendaraan' },
  { title: 'Produk berkualitas', description: 'Produk pembersih dan pelindung cat yang aman untuk kendaraan' },
  { title: 'Pelayanan ramah', description: 'Tim kami siap membantu memilih layanan yang cocok' },
  { title: 'Booking lewat WhatsApp', description: 'Pesan layanan kapan saja, konfirmasi langsung dari tim kami' },
]

export const HOW_TO_BOOK_STEPS = [
  { step: 1, title: 'Pilih kendaraan', description: 'Mobil atau motor' },
  { step: 2, title: 'Pilih layanan', description: 'Dari cuci basic sampai full detailing' },
  { step: 3, title: 'Tentukan tanggal dan jam', description: 'Buka setiap hari, 08.00–21.00 WIB' },
  { step: 4, title: 'Konfirmasi via WhatsApp', description: 'Kirim detail booking, tim kami mengonfirmasi jadwalnya' },
]
