import { Ledger, Pair } from "./fieldbook";
import { services } from "@/content/workshop";
import { siteConfig } from "@/config/site";
import { formatRupiah } from "@/lib/format";
import { servicePath } from "@/content/routes";
export function HomeLedger() {
  return (
    <section className="folio quick-list" data-motion="caliper">
      <header>
        <span className="caliper-rule" aria-hidden="true" />
        <h2>Berapa lama mobil di studio?</h2>
        <p>
          Bandingkan tarif awal dan perkiraan waktu per area sebelum mengatur
          perjalanan pulang.
        </p>
      </header>
      <div>
        {services.map((s) => (
          <a key={s.slug} href={servicePath(s.slug)}>
            <span>{s.area}</span>
            <strong>{s.time}</strong>
            <small>Mulai {formatRupiah(s.price)}</small>
          </a>
        ))}
      </div>
    </section>
  );
}
export function HomeVisit() {
  return (
    <section className="folio opening">
      <div>
        <h2>Jam kunjungan</h2>
        <p>{siteConfig.address}</p>
      </div>
      <dl>
        {siteConfig.openingHours.map((h) => (
          <div key={h.days}>
            <dt>{h.days}</dt>
            <dd>{h.time}</dd>
          </div>
        ))}
      </dl>
      <a className="text-link" href="/lokasi/">
        Atur kedatangan ↗
      </a>
    </section>
  );
}
export function HomePreparation() {
  return (
    <Pair
      title="Siapkan dua foto untuk konsultasi."
      left={[
        "Dari jarak satu badan mobil",
        "Ambil sisi yang bermasalah bersama panel di sekitarnya. Garis pintu atau bentuk roda memudahkan petugas menemukan lokasinya.",
      ]}
      right={[
        "Dari dekat",
        "Sertakan tekstur atau bekas yang ingin diperiksa. Jaga foto tetap tajam, gunakan cahaya biasa dan sebutkan area yang pernah dirawat.",
      ]}
    />
  );
}
export function ChooseArea() {
  return (
    <Ledger
      title="Mulai dari keluhannya."
      intro="Tentukan apa yang paling mengganggu saat mobil dipakai. Jika ada beberapa kebutuhan, bawa satu prioritas untuk dibahas lebih dulu."
      rows={[
        [
          "Bercak pada bagian luar",
          "Cek apakah bekas masih terlihat setelah panel kering. Sampaikan lokasinya ketika menanyakan cuci bodi dan velg.",
        ],
        [
          "Debu atau noda di dalam",
          "Catat jenis permukaan serta letak kursi atau panel. Jelaskan bila tempat duduk perlu dipakai pada hari yang sama.",
        ],
        [
          "Pantulan cat kurang rata",
          "Pilih panel yang mudah diperiksa dalam dua kondisi cahaya. Beri tahu riwayat cat saat menanyakan poles.",
        ],
      ]}
    />
  );
}
