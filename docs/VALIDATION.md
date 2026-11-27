# Verifikasi Garis Panel

Edisi 18 halaman diperiksa pada 19 November 2026.

- TypeScript, tujuh pengujian otomatis, dan pemeriksaan format berhasil. Kedua bentuk distribusi juga berhasil dibuat dengan `npm run build` dan `npm run build:static`.
- Seluruh 18 halaman pada hasil ekspor statis dibuka di Microsoft Edge pada lebar 320, 768, dan 1440 piksel. Masing-masing mengembalikan HTTP 200, mempunyai satu judul utama, dan muat sesuai lebar layar.
- Pemilih foto beranda mengubah studi aktif. Tombol menu seluler menerima Enter dan Escape. Galeri berpindah dengan tombol maupun panah keyboard dan ditutup dengan Escape.
- Pilihan paket detail kabin terbawa ke formulir kontak. Nama mobil muncul pada pesan dan isi clipboard cocok dengan draf. Nomor telepon demo sengaja kosong.
- Kotak centang persiapan memperbarui hitungan dan dapat dikosongkan. Seluruh judul halaman tersedia ketika JavaScript dimatikan. Pengujian antarmuka menggunakan preferensi pengurangan gerak.
- Pemilik yang mengisi nomor asli perlu mencoba tautan WhatsApp pada perangkat tujuan.
