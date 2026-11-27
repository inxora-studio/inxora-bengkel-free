export const cover = {
  title: "Detailing mobil.",
  intro:
    "Perawatan cat, kabin, dan velg untuk mobil yang kamu pakai setiap hari.",
  photo: "/images/garasi.webp",
  alt: "Lampu depan dan kap coupe berwarna perak di ruang detailing.",
  action: "Temukan perawatan",
  locationLabel: "Studio detailing",
};
export const studies = [
  { name: "Bodi", image: cover.photo, alt: cover.alt },
  {
    name: "Interior",
    image: "/images/kabin.webp",
    alt: "Kuas lembut pada lipatan jok kulit cokelat.",
  },
  { name: "Velg", image: "/images/velg.webp", alt: "Kuas di sela velg perak." },
];
export const services = [
  {
    slug: "cuci-bodi-velg",
    area: "Bodi & velg",
    name: "Cuci bodi & velg",
    price: 125000,
    time: "1–2 jam",
    image: "/images/velg.webp",
    alt: "Kuas menyusuri celah velg perak yang basah.",
    scope:
      "Pencucian bodi dan muka velg, dilanjutkan pengeringan di sela panel dengan kain mikrofiber.",
    condition:
      "Untuk bodi berdebu dan kotoran jalan yang menempel setelah perjalanan harian.",
    steps: [
      "Petugas memeriksa titik kotor, kondisi velg, dan area yang perlu perhatian.",
      "Bodi dibilas dan dicuci. Alat untuk membersihkan velg dipisahkan dari kain bodi.",
      "Air di sela panel dikeringkan sebelum kendaraan diperiksa bersama.",
    ],
    limits: "Paket ini belum mencakup pemolesan atau pembersihan kabin.",
    guide: "setelah-hujan",
  },
  {
    slug: "detailing-kabin",
    area: "Interior",
    name: "Detailing kabin",
    price: 450000,
    time: "3–5 jam",
    image: "/images/kabin.webp",
    alt: "Kuas lembut membersihkan lipatan pada jok berwarna cokelat.",
    scope:
      "Vakum sela jok dan karpet serta bersihkan panel pintu dan dasbor sesuai bahan permukaan.",
    condition:
      "Untuk penumpukan debu di lipatan jok, sisa makanan, dan panel sentuh yang mulai kusam.",
    steps: [
      "Tunjukkan area yang paling sering dipakai dan noda yang ingin diperiksa.",
      "Debu dan remah diangkat. Petugas menyesuaikan bahan pembersih dengan material interior.",
      "Periksa kembali lipatan jok, ruang kaki, dan bagian yang perlu dikeringkan.",
    ],
    limits:
      "Noda lama atau warna bahan yang sudah berubah perlu dilihat langsung. Bongkar jok dibicarakan terpisah.",
    guide: "mengenali-bahan-kabin",
  },
  {
    slug: "poles-satu-tahap",
    area: "Permukaan cat",
    name: "Poles satu tahap",
    price: 750000,
    time: "5–7 jam",
    image: "/images/poles.webp",
    alt: "Bantalan poles bekerja pada panel gelap di bawah lampu inspeksi.",
    scope:
      "Persiapan bodi, inspeksi cat, poles satu tahap, lalu aplikasi wax pada permukaan yang disepakati.",
    condition:
      "Untuk permukaan cat yang tampak kusam atau memiliki bekas ringan setelah dicuci.",
    steps: [
      "Petugas membahas riwayat pengecatan dan menandai panel yang perlu ditinjau.",
      "Permukaan dibersihkan dan diperiksa di bawah lampu. Area kecil digunakan untuk menyepakati hasil yang masuk akal.",
      "Panel dikerjakan bertahap lalu diberi lapisan akhir sesuai kesepakatan.",
    ],
    limits:
      "Goresan dalam atau cat yang mengelupas membutuhkan penilaian berbeda. Hasil disepakati seusai inspeksi.",
    guide: "membaca-kondisi-cat",
  },
];
export const gallery = [
  {
    image: "/images/poles.webp",
    name: "Poles panel",
    alt: "Bantalan mesin poles menyentuh panel mobil di bawah lampu inspeksi.",
  },
  {
    image: "/images/kabin.webp",
    name: "Sela jahitan jok",
    alt: "Kuas lembut membersihkan lipatan jok kulit berwarna cokelat.",
  },
  {
    image: "/images/velg.webp",
    name: "Celah velg",
    alt: "Kuas membersihkan bagian dalam jari-jari velg perak yang basah.",
  },
  {
    image: "/images/study-5233279.webp",
    name: "Gerak bantalan poles",
    alt: "Detail mesin poles di atas permukaan cat putih.",
    credit: "Khunkorn Laowisit",
  },
  {
    image: "/images/study-35149468.webp",
    name: "Sudut kerja teknisi",
    alt: "Teknisi memegang mesin poles di ruang pengerjaan.",
    credit: "Melih Can",
  },
];
export const stages = [
  {
    title: "Ceritakan pemakaian mobil",
    body: "Sebutkan model, bagian yang ingin dirawat, dan kapan mobil perlu dipakai lagi. Petugas dapat menyarankan slot pemeriksaan.",
  },
  {
    title: "Lihat permukaan bersama",
    body: "Saat mobil tiba, tunjukkan area yang dimaksud. Petugas menjelaskan cakupan, biaya akhir, dan perkiraan waktu sebelum mulai.",
  },
  {
    title: "Pengerjaan per area",
    body: "Urutan kerja mengikuti paket yang disepakati. Jika kondisi di lapangan memerlukan pekerjaan tambahan, petugas menghubungi pemilik lebih dahulu.",
  },
  {
    title: "Periksa saat serah terima",
    body: "Lihat kembali area yang disepakati. Tanyakan cara merawat hasil pengerjaan dan hal yang perlu diperhatikan dalam pemakaian berikutnya.",
  },
];
export const questions = [
  {
    group: "Persiapan kabin",
    q: "Perlu melepas kursi anak sebelum datang?",
    a: "Tanyakan akses yang diperlukan untuk paketmu. Jika kursi anak perlu dipindahkan, diskusikan pelepasan dan pemasangannya kembali sebelum menyerahkan mobil.",
  },
  {
    group: "Kedatangan",
    q: "Apakah saya bisa langsung datang?",
    a: "Tanyakan slot studio lebih dahulu supaya petugas bisa menyiapkan ruang dan waktu untuk memeriksa kendaraan.",
  },
  {
    group: "Biaya & paket",
    q: "Apa yang dimaksud tarif mulai?",
    a: "Angka pada daftar tarif adalah harga dasar contoh untuk mobil kecil. Ukuran kendaraan, kondisi dan cakupan aktual dibahas sebelum pengerjaan.",
  },
  {
    group: "Kedatangan",
    q: "Bagaimana bila waktu saya terbatas?",
    a: "Sebutkan jam mobil harus kembali digunakan. Petugas bisa memperkirakan paket yang muat di jadwal atau menawarkan waktu lain.",
  },
  {
    group: "Persiapan kabin",
    q: "Apakah barang pribadi harus dikeluarkan?",
    a: "Untuk pekerjaan kabin, ambil dahulu barang pribadi, dokumen dan barang yang mudah pecah agar area kerja lebih mudah dijangkau.",
  },
  {
    group: "Biaya & paket",
    q: "Bisa meminta dua layanan sekaligus?",
    a: "Pilih kebutuhan utama saat membuat draf, lalu tambahkan kebutuhan lain saat menghubungi bengkel. Studio akan memeriksa gabungan waktu dan biayanya.",
  },
];
