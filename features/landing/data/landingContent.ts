export const officialAndroidDownload =
  'https://cleango.my.id/android/latest.apk';
export const officialAdminPortal = 'https://cleango.my.id/login';

export const customerContact = {
  phone: '082140636747',
  whatsappHref: 'https://wa.me/6282140636747',
  emailLabel: 'cscleango@gmail.com',
  emailHref: 'mailto:ahmadbintang812@gmail.com',
};

export function getPublicUrl(value: string | undefined, fallback: string) {
  if (!value) return fallback;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password
      ? url.href
      : fallback;
  } catch {
    return fallback;
  }
}

export const landingNav = [
  { href: '#layanan', label: 'Layanan' },
  { href: '#cara-kerja', label: 'Cara kerja' },
  { href: '#unduh', label: 'Unduh aplikasi' },
  { href: '#faq', label: 'FAQ' },
];

export const features = [
  {
    icon: 'calendar',
    title: 'Pesan sesuai jadwalmu',
    text: 'Tentukan layanan, alamat, dan waktu yang tersedia langsung dari aplikasi.',
  },
  {
    icon: 'clock',
    title: 'Pantau perjalanan cleaner',
    text: 'Lihat status pesanan dan perkiraan tiba saat lokasi petugas tersedia.',
  },
  {
    icon: 'faq',
    title: 'Tanya Boo saat perlu bantuan',
    text: 'Dapatkan panduan layanan, pembayaran, atau informasi tentang pesananmu.',
  },
] as const;

export const services = [
  {
    title: 'Bersih-bersih rumah',
    text: 'Perawatan rutin untuk ruang yang kamu gunakan setiap hari.',
    image: '/demo/service_daily_cleaning.jpeg',
  },
  {
    title: 'Deep cleaning',
    text: 'Pembersihan lebih menyeluruh untuk area yang butuh perhatian ekstra.',
    image: '/demo/service_deep_cleaning.jpeg',
  },
  {
    title: 'Perawatan sofa dan kasur',
    text: 'Pembersihan untuk furnitur yang sering dipakai di rumah.',
    image: '/demo/service_sofa_mattress.jpeg',
  },
];

export const bookingSteps = [
  {
    title: 'Pilih layanan',
    text: 'Cek harga dan cakupan di katalog aplikasi.',
  },
  {
    title: 'Atur waktu',
    text: 'Pilih alamat dan jadwal, lalu selesaikan checkout.',
  },
  {
    title: 'Pantau pesanan',
    text: 'Ikuti status layanan dari konfirmasi hingga selesai.',
  },
];

export const faqs = [
  {
    title: 'Di mana saya melihat harga dan jadwal yang tersedia?',
    text: 'Buka layanan yang kamu inginkan di aplikasi. Harga mengikuti katalog aktif dan pilihan jadwal ditampilkan pada saat booking.',
  },
  {
    title: 'Apakah saya bisa melihat kapan cleaner akan tiba?',
    text: 'Buka Lacak Pesanan di aplikasi untuk melihat status perjalanan. Perkiraan tiba ditampilkan ketika posisi cleaner dan rute tersedia.',
  },
  {
    title: 'Apa yang bisa dilakukan Boo?',
    text: 'Boo membantu menjawab pertanyaan tentang CleanGo, termasuk panduan booking dan status pesananmu. Fitur Analisis foto dapat menilai kekotoran yang terlihat apabila diaktifkan.',
  },
  {
    title: 'Di mana admin mengelola pesanan?',
    text: 'Pilih Masuk Admin dan gunakan akun admin untuk mengakses pesanan, jadwal, dan penugasan cleaner.',
  },
  {
    title: 'Bagaimana cara saya menjadi bagian dari CleanGo?',
    text: 'Untuk sementara, proses bergabung dengan CleanGo masih dilakukan secara manual.',
    showContact: true,
  },
];
