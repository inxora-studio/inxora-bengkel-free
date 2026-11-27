# Garis Panel

Template Next.js Free untuk studio detailing atau perawatan kendaraan. Delapan belas halaman contoh membawa pengunjung dari memilih area perawatan, membandingkan biaya dan durasi, hingga menyiapkan pertanyaan jadwal.

## Jalankan

Gunakan Node.js 22.18 atau lebih baru. Jalankan `npm ci` lalu `npm run dev -- --port 3105` dan buka `http://localhost:3105`. Pilih port lain jika diperlukan. `npm run check` memeriksa kode dan pengujian. `npm run build` menyiapkan aplikasi Next.js. `npm run build:static` menulis versi hosting statis ke `out/`.

## Sesuaikan untuk usaha lain

| Kebutuhan                                                                              | Tempat mengubah             |
| -------------------------------------------------------------------------------------- | --------------------------- |
| Nama, deskripsi, alamat, jam, kontak, dan penanda demo                                 | `src/config/business.json`  |
| Warna permukaan, aksen, tinta, lebar halaman, dan tipografi                            | `src/app/theme.css`         |
| Judul beranda, studi foto, layanan, tarif, durasi, proses, pertanyaan umum, dan galeri | `src/content/workshop.ts`   |
| Artikel pendek beserta kaitan ke paket                                                 | `src/content/guides.ts`     |
| Butir persiapan kedatangan                                                             | `src/content/arrival.ts`    |
| Menu utama ponsel dan desktop                                                          | `src/content/navigation.ts` |
| Nama dan deskripsi halaman untuk pencarian                                             | `src/content/routes.ts`     |

Lembar inspeksi untuk setiap paket dan contoh catatan untuk setiap artikel disimpan di `src/content/fieldbook.ts`. Kunci data mengikuti slug layanan atau panduan. Kalkulator pada halaman harga menjumlahkan tarif dasar paket yang dipilih. Formulir kontak dapat memasukkan catatan kondisi dan jam pengambilan dalam draf.

Saat menambahkan paket, berikan slug yang unik, harga dalam rupiah, durasi, cakupan, foto, dan langkah kerja. Halaman detail, pilihan pesan, tabel harga, dan tautan footer akan ikut terbentuk. Artikel juga memakai slug unik. Gunakan nilai `guide` pada paket dan `related` pada artikel untuk menghubungkan keduanya.

Isi nomor WhatsApp dan data usaha sebelum mematikan `demo`. Kontak kosong tetap memungkinkan pengunjung menyalin draf permintaan. Pemilik mengonfirmasi slot dan tarif akhir melalui percakapan. Untuk foto sendiri, ganti berkas lokal dan teks alternatifnya. [Aset dan lisensi](docs/ASSETS.md)

## Halaman

Beranda, indeks layanan, tiga halaman paket, perbandingan harga, galeri, proses, indeks panduan, empat artikel, profil studio, lokasi dan jam, persiapan kunjungan, pertanyaan umum dan kontak. Halaman kontak menerima parameter `paket` sesuai slug layanan, misalnya `/kontak/?paket=detailing-kabin`.

Salin `.env.example` ke `.env.local` untuk mengatur alamat publik serta pengindeksan. [Brief desain](docs/DESIGN-BRIEF.md) · [Deployment](docs/DEPLOYMENT.md) · [Verifikasi](docs/VALIDATION.md)
