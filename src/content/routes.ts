import { services } from "./workshop";
import { guides } from "./guides";
export const pages = {
  layanan: [
    "Layanan",
    "Pilih perawatan sesuai area mobil dan waktu yang tersedia.",
  ],
  harga: [
    "Harga & durasi",
    "Bandingkan tarif awal, cakupan, dan perkiraan waktu untuk tiap perawatan.",
  ],
  galeri: [
    "Galeri pengerjaan",
    "Lihat dari dekat alat, bahan, dan permukaan yang dirawat.",
  ],
  proses: [
    "Proses kerja",
    "Dari pemeriksaan awal hingga kunci mobil kembali ke tanganmu.",
  ],
  panduan: [
    "Panduan perawatan",
    "Catatan singkat untuk merawat mobil dan mempersiapkan kunjungan.",
  ],
  studio: [
    "Tentang studio",
    "Kenali pendekatan kerja dan area yang ditangani studio.",
  ],
  kontak: [
    "Tanyakan jadwal",
    "Siapkan permintaan jadwal sesuai paket dan model kendaraan.",
  ],
  lokasi: [
    "Lokasi & jam buka",
    "Rencanakan waktu kedatangan dan periksa area layanan studio.",
  ],
  pertanyaan: [
    "Pertanyaan umum",
    "Jawaban tentang kunjungan, biaya dan persiapan kendaraan.",
  ],
} as const;
export const routes = [
  ...Object.entries(pages).map(([path, [title, description]]) => ({
    path,
    title,
    description,
  })),
  ...services.map((s) => ({
    path: "layanan/" + s.slug,
    title: s.name,
    description: s.scope,
  })),
  ...guides.map((g) => ({
    path: "panduan/" + g.slug,
    title: g.title,
    description: g.lead,
  })),
];
export const servicePath = (slug: string) => "/layanan/" + slug + "/";
export const guidePath = (slug: string) => "/panduan/" + slug + "/";
