export type Lines = [string, string][];
type FieldSheet = {
  title: string;
  intro: string;
  rows: Lines;
  prepare: [string, string];
  pickup: [string, string];
  note: string;
  photo: string;
  alt: string;
};
export const serviceSheets: Record<string, FieldSheet | undefined> = {
  "cuci-bodi-velg": {
    title: "Baca bekas dari bawah bodi.",
    intro:
      "Tunjuk satu bagian yang mudah ditemukan kembali. Bekas jalan, noda air dan kerusakan lama perlu dicatat terpisah.",
    rows: [
      [
        "Percikan di pintu bawah",
        "Tunjukkan batas atas cipratan dan apakah kotoran juga masuk ke lengkung roda.",
      ],
      [
        "Muka velg berubah gelap",
        "Tandai roda yang paling terlihat kotor supaya petugas dapat membandingkannya dengan roda lain.",
      ],
      [
        "Bercak setelah bodi kering",
        "Minta pemeriksaan ulang bercak di panel bersih sebelum menyetujui pekerjaan tambahan.",
      ],
    ],
    prepare: [
      "Sebelum mobil dibilas",
      "Sebutkan stiker, aksesori, lapisan pelindung, atau trim longgar yang perlu dihindari.",
    ],
    pickup: [
      "Saat bodi sudah kering",
      "Periksa bawah pintu dan sela kaca spion. Tunjukkan kembali lokasi percikan yang tadi dicatat.",
    ],
    note: "Di sisi belakang jari-jari velg, kotoran dapat tersembunyi dari arah pandang depan. Tunjuk sisi roda yang ingin dinilai saat inspeksi.",
    photo: "/images/velg.webp",
    alt: "Bulu kuas menjangkau celah pada velg perak.",
  },
  "detailing-kabin": {
    title: "Pilah kebutuhan setiap bahan.",
    intro:
      "Catatan kecil tentang bahan dan asal noda membantu petugas merencanakan bagian interior yang perlu ditangani lebih dulu.",
    rows: [
      [
        "Jahitan atau rel jok berdebu",
        "Tunjukkan posisi jok sehari-hari agar petugas melihat celah tempat debu dan remah berkumpul.",
      ],
      [
        "Bekas minuman pada kain",
        "Sebutkan jenis minuman, kapan tumpah, dan apakah area pernah diberi cairan pembersih.",
      ],
      [
        "Panel pintu terasa lengket",
        "Tandai bagian sentuh dan sampaikan produk yang pernah digunakan pada panel tersebut.",
      ],
    ],
    prepare: [
      "Kosongkan ruang kaki",
      "Keluarkan benda kecil, kartu dan dokumen dari kantong pintu. Tanyakan kepada petugas bila ada kursi anak yang terpasang.",
    ],
    pickup: [
      "Raba bahan bersama petugas",
      "Periksa kembali lokasi noda dan tanyakan bagian yang masih memerlukan pengeringan sebelum jok digunakan.",
    ],
    note: "Debu di jahitan dapat terlihat jelas saat bantalan sedikit tertekan. Foto lebar membantu menemukan joknya, foto dekat menunjukkan lipatan yang dimaksud.",
    photo: "/images/kabin.webp",
    alt: "Kuas lembut mengikuti garis jahitan jok cokelat.",
  },
  "poles-satu-tahap": {
    title: "Petakan kondisi sebelum poles.",
    intro:
      "Catat panel, sudut pandang, dan riwayat cat. Petugas perlu melihat permukaan langsung untuk menyepakati hasil pengerjaan.",
    rows: [
      [
        "Pantulan tampak kusam",
        "Pilih satu panel pembanding dan tunjukkan di bawah cahaya yang sama saat pemeriksaan.",
      ],
      [
        "Bekas melingkar halus",
        "Tunjukkan dari sudut tempat bekas terlihat. Minta contoh hasil pada area kecil.",
      ],
      [
        "Panel pernah dicat ulang",
        "Sebutkan panel dan waktu perbaikan bila diketahui supaya petugas bisa menilai pendekatannya.",
      ],
    ],
    prepare: [
      "Siapkan riwayat panel",
      "Bawa catatan pelapisan, wax atau perbaikan terakhir bila tersedia. Tandai juga film pelindung dan stiker.",
    ],
    pickup: [
      "Bandingkan sudut yang sama",
      "Lihat area contoh bersama petugas. Tanyakan cara mencuci berikutnya sesuai lapisan akhir yang digunakan.",
    ],
    note: "Bantalan bertemu cat pada area yang sudah diperiksa. Foto memperlihatkan alat dan permukaan yang dibahas saat memperkirakan cakupan kerja.",
    photo: "/images/study-5233279.webp",
    alt: "Bantalan mesin poles berkontak dengan panel putih.",
  },
};
type FieldArticle = {
  title: string;
  intro: string;
  rows: Lines;
  noteTitle: string;
  sample: string;
  photo: string;
  alt: string;
  observation: string;
  nextTitle: string;
  nextText: string;
};
export const articleSheets: Record<string, FieldArticle | undefined> = {
  "setelah-hujan": {
    title: "Tiga titik yang mudah dibandingkan",
    intro:
      "Gunakan urutan yang sama setelah menempuh rute basah supaya perbandingan antarkunjungan lebih jelas.",
    rows: [
      [
        "Pintu terluar",
        "Cari garis percikan dari roda depan menuju tepi bawah pintu.",
      ],
      [
        "Lekuk di atas roda",
        "Amati lumpur yang tertinggal dari sisi luar tanpa meraih ke balik roda.",
      ],
      [
        "Muka velg",
        "Periksa satu jari-jari sebagai titik pembanding setelah pencucian.",
      ],
    ],
    noteTitle: "Contoh catatan setelah hujan",
    sample:
      "Percikan tampak pada pintu kiri bawah dan velg depan kiri. Bercak di pintu masih terlihat saat panel sudah kering.",
    photo: "/images/garasi.webp",
    alt: "Permukaan kap pada mobil yang sudah kering.",
    observation:
      "Pantulan yang utuh membantu menemukan lokasi bekas air pada panel kering.",
    nextTitle: "Setelah pencucian pertama",
    nextText:
      "Periksa titik yang sama pada kondisi kering. Bila bercak bertahan, tunjukkan lokasinya dan minta penjelasan sebelum memilih pekerjaan lanjutan.",
  },
  "mengenali-bahan-kabin": {
    title: "Bedakan area duduk dan bagian sentuh",
    intro:
      "Ringkas kebutuhan dengan menyebut posisi komponen serta kejadian yang mendahului noda.",
    rows: [
      [
        "Jok depan dan belakang",
        "Tulis sisi kiri atau kanan, bagian alas atau sandaran, dan tekstur permukaan.",
      ],
      [
        "Karpet dan ruang kaki",
        "Tandai bekas tumpahan atau bagian lembap, termasuk karpet lepas bila ada.",
      ],
      [
        "Dasbor dan panel pintu",
        "Catat area yang sering disentuh dan pernah diberi semir atau cairan lain.",
      ],
    ],
    noteTitle: "Contoh catatan interior",
    sample:
      "Di alas jok belakang kiri ada noda kopi sejak akhir pekan. Jok belum dibersihkan. Saya perlu memakai kursi itu lagi sore hari.",
    photo: "/images/kabin.webp",
    alt: "Kuas di antara lipatan bahan jok.",
    observation:
      "Satu foto detail memperlihatkan tekstur, sementara foto lebar menunjukkan posisi noda di kursi.",
    nextTitle: "Saat tempat duduk akan dipakai lagi",
    nextText:
      "Minta petugas memastikan bagian yang sudah kering. Bila perlu menunggu, sepakati kapan kursi dan karpet boleh digunakan kembali.",
  },
  "membaca-kondisi-cat": {
    title: "Catatan untuk satu panel percobaan",
    intro:
      "Batasi pengamatan pada bagian yang sama sebelum beralih ke bagian mobil lain.",
    rows: [
      [
        "Sumber cahaya",
        "Catat apakah bekas tampak di luar ruangan, di garasi, atau tepat di bawah lampu.",
      ],
      [
        "Letak pada panel",
        "Gunakan gagang pintu, lengkung kap, atau garis bodi sebagai titik acuan.",
      ],
      [
        "Riwayat permukaan",
        "Sebutkan pengecatan ulang atau penggunaan pelindung yang diketahui.",
      ],
    ],
    noteTitle: "Contoh instruksi pemeriksaan",
    sample:
      "Lingkaran tipis terlihat di atas gagang pintu kanan saat mobil menghadap lampu garasi. Panel ini pernah dicat ulang.",
    photo: "/images/poles.webp",
    alt: "Mesin poles pada permukaan panel gelap.",
    observation:
      "Pilih panel percobaan sebelum menilai seberapa jauh bekas dapat dikurangi.",
    nextTitle: "Sepakati batas sebelum mulai",
    nextText:
      "Mintalah petugas menunjukkan bekas yang masih mungkin tampak. Simpan kesepakatan cakupan supaya hasil dapat diperiksa di tempat yang sama.",
  },
  "serah-terima": {
    title: "Periksa dari area yang dikerjakan",
    intro:
      "Gunakan catatan saat datang sebagai urutan pemeriksaan bersama orang yang menyerahkan kendaraan.",
    rows: [
      [
        "Bodi atau roda",
        "Lihat kembali letak bekas awal saat bodi sudah kering dan cahaya cukup.",
      ],
      [
        "Kabin",
        "Pastikan barang yang dipindahkan sudah kembali, lalu cek area yang masih perlu dikeringkan.",
      ],
      [
        "Setelah pemolesan",
        "Tanyakan lapisan akhir yang dipakai dan petunjuk perawatan yang berlaku untuk produk tersebut.",
      ],
    ],
    noteTitle: "Contoh catatan untuk dibawa pulang",
    sample:
      "Hari ini petugas membersihkan jok belakang kiri. Karpet sudah kembali ke posisinya. Saya sudah menanyakan kapan jok boleh digunakan.",
    photo: "/images/study-35149468.webp",
    alt: "Teknisi bekerja pada mobil di area detailing.",
    observation:
      "Cocokkan pekerjaan yang selesai dengan daftar area yang disepakati saat mobil masuk.",
    nextTitle: "Jika ada bagian yang perlu dilihat lagi",
    nextText:
      "Foto lokasinya dalam cahaya biasa, tulis waktu pertama kali terlihat, dan hubungi studio dengan menyebut paket serta tanggal kunjungan.",
  },
};
