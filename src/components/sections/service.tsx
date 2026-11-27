import { Bench, Ledger, Pair, Ticket } from "./fieldbook";
import { ChooseArea } from "./home-fields";
import { articleSheets, serviceSheets } from "@/content/fieldbook";
import { EstimateWorksheet } from "@/features/estimate-worksheet";
import { services } from "@/content/workshop";
import { guides } from "@/content/guides";
import { formatRupiah } from "@/lib/format";
import { guidePath, servicePath } from "@/content/routes";
import {
  Intro,
  Picture,
  Button,
  SectionTitle,
  GuideList,
  ServiceGrid,
} from "./ui";
export function ServiceIndex() {
  return (
    <>
      <Intro
        title="Pilih perawatan."
        desc="Mulai dari area mobil yang ingin diperiksa. Setiap layanan mencantumkan pekerjaan, waktu, dan tarif awal."
      />
      <ServiceGrid />
      <ChooseArea />
      <Bench
        title="Bila satu mobil punya dua keluhan"
        body="Dahulukan bagian yang paling memengaruhi pemakaian hari itu. Ceritakan pekerjaan kedua saat inspeksi agar petugas bisa menyusun waktu untuk keduanya."
        image="/images/kabin.webp"
        alt="Kuas pada lipatan tempat duduk mobil."
        href="/proses/"
        link="Lihat urutan pemeriksaan"
      />
      <Pair
        title="Foto yang membantu memilih layanan"
        left={[
          "Permukaan bersih dan kering",
          "Untuk cat, cari sudut yang memperlihatkan bekas. Gunakan satu garis panel sebagai penanda lokasi.",
        ]}
        right={[
          "Satu sisi, lalu satu detail",
          "Untuk kabin dan roda, ambil satu foto utuh dan satu foto dekat agar posisi kotoran mudah ditemukan.",
        ]}
      />
      <section className="inline-cta">
        <h2>Punya batas waktu?</h2>
        <Button href="/harga/">Bandingkan durasi</Button>
      </section>
    </>
  );
}
export function Pricing() {
  return (
    <>
      <Intro
        title="Harga & durasi."
        desc="Tarif awal berikut berlaku untuk mobil kecil. Kondisi aktual dan ukuran kendaraan dibahas saat pemeriksaan."
      />
      <div className="table-scroll">
        <table>
          <caption>Perbandingan layanan</caption>
          <thead>
            <tr>
              <th>Layanan</th>
              <th>Perkiraan waktu</th>
              <th>Harga mulai</th>
            </tr>
          </thead>
          <tbody>
            {services.map((s) => (
              <tr key={s.slug}>
                <th scope="row">
                  <a href={servicePath(s.slug)}>{s.name} ↗</a>
                </th>
                <td>{s.time}</td>
                <td>{formatRupiah(s.price)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <EstimateWorksheet />
      <Ledger
        title="Apa yang bisa mengubah estimasi?"
        intro="Jumlah di atas membantu menyiapkan anggaran. Petugas mencatat tiga hal berikut sebelum menyebut angka akhir."
        rows={[
          [
            "Ukuran kendaraan",
            "Luas panel, jumlah baris jok dan akses ke bagian belakang dapat mengubah beban pengerjaan.",
          ],
          [
            "Kondisi saat datang",
            "Tunjukkan noda lama, debu yang menumpuk di celah atau panel yang pernah diperbaiki.",
          ],
          [
            "Pekerjaan tambahan",
            "Minta rincian bagian tambahan, biaya, dan perubahan waktu sebelum memberi persetujuan.",
          ],
        ]}
      />
      <Pair
        title="Atur waktu dengan perkiraan yang sama."
        left={[
          "Waktu pengerjaan",
          "Durasi pada tabel adalah perkiraan kerja per paket. Jadwal dua paket perlu diperiksa bersama petugas.",
        ]}
        right={[
          "Waktu pengambilan",
          "Beritahukan jam mobil perlu dipakai lagi. Minta konfirmasi kapan mobil dapat diambil setelah dirawat.",
        ]}
      />
      <section className="inline-cta">
        <div>
          <h2>Minta perkiraan untuk mobilmu.</h2>
          <p>
            Sebutkan area yang ingin ditangani sekaligus. Studio akan menghitung
            satu perkiraan untuk mobilmu.
          </p>
        </div>
        <Button href="/kontak/">Tanyakan estimasi</Button>
      </section>
    </>
  );
}
export function ServiceDetail({
  service: s,
}: {
  service: (typeof services)[number];
}) {
  const sheet = serviceSheets[s.slug];
  const guide = guides.find((g) => g.slug === s.guide);
  return (
    <>
      <Intro
        parent="Layanan"
        href="/layanan/"
        title={s.name}
        desc={s.condition}
      />
      <div className="detail-split">
        <div className="detail-photo media">
          <Picture src={s.image} alt={s.alt} priority />
        </div>
        <aside className="spec">
          <p className="kicker">{s.area}</p>
          <h2>Rincian perawatan</h2>
          <dl>
            <div>
              <dt>Tarif mulai</dt>
              <dd>{formatRupiah(s.price)}</dd>
            </div>
            <div>
              <dt>Perkiraan waktu</dt>
              <dd>{s.time}</dd>
            </div>
          </dl>
          <Button href={"/kontak/?paket=" + s.slug}>Tanyakan paket ini</Button>
        </aside>
      </div>
      <div className="content-columns section">
        <div>
          <h2>Pekerjaan dalam paket</h2>
          <p>{s.scope}</p>
          <ol className="plain-steps">
            {s.steps.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
        </div>
        <aside className="side-note">
          <h3>Saat inspeksi</h3>
          <p>{s.limits}</p>
          {guide && (
            <a className="text-link" href={guidePath(guide.slug)}>
              {guide.title} ↗
            </a>
          )}
        </aside>
      </div>
      {sheet && (
        <>
          <Ledger title={sheet.title} intro={sheet.intro} rows={sheet.rows} />
          <Bench
            title={"Di balik perawatan " + s.area.toLowerCase()}
            body={sheet.note}
            image={sheet.photo}
            alt={sheet.alt}
          />
          <Pair
            title="Sebelum dan sesudah pengerjaan"
            left={sheet.prepare}
            right={sheet.pickup}
          />
        </>
      )}
    </>
  );
}
export function GuideIndex() {
  return (
    <>
      <Intro
        title="Panduan perawatan."
        desc="Baca sesuai kebutuhan, mulai dari kotoran setelah hujan hingga pemeriksaan saat mengambil mobil."
      />
      <section>
        <h2 className="guide-directory-heading">Panduan menurut area</h2>
        <GuideList />
      </section>
      <Bench
        title="Bawa catatan pendek ke inspeksi."
        body="Dua panel yang sama-sama terlihat kusam bisa punya riwayat berbeda. Catat bagian mobil, kapan bekas pertama terlihat dan perawatan yang pernah dilakukan."
        image="/images/study-35149468.webp"
        alt="Teknisi sedang mengamati panel di ruang kerja."
        href="/panduan/membaca-kondisi-cat/"
        link="Baca panduan cat"
      />
      <Ledger
        title="Baca sesuai waktu kunjungan."
        intro="Gunakan panduan sebagai teman mencatat kondisi mobil sejak di rumah sampai saat kunci kembali."
        rows={[
          [
            "Sebelum membuat janji",
            "Periksa dampak hujan, bahan kabin, atau kondisi cat sesuai keluhan. Tandai satu area yang ingin diprioritaskan.",
          ],
          [
            "Saat kendaraan masuk",
            "Cocokkan area tersebut dengan petugas dan sepakati batas pengerjaan.",
          ],
          [
            "Ketika mengambil kunci",
            "Gunakan panduan serah terima untuk memeriksa cakupan serta menanyakan petunjuk perawatan berikutnya.",
          ],
        ]}
      />
      <Pair
        title="Foto yang bisa dibandingkan lagi"
        left={[
          "Simpan titik acuan",
          "Sisakan garis sambungan pintu, tepi jok atau jari-jari roda dalam bingkai. Petugas bisa mencocokkan lokasi yang kamu maksud saat mobil tiba.",
        ]}
        right={[
          "Ulangi dari posisi awal",
          "Saat memeriksa lagi, ambil gambar dari sisi dan pencahayaan yang serupa. Perubahan arah cahaya saja bisa mengubah tampilan pantulan.",
        ]}
      />
      <Ticket
        title="Dari panduan ke catatan mobilmu"
        body="Tuliskan lokasi dengan penanda yang mudah ditemukan kembali. Misalnya, tepi pintu depan kiri setinggi gagang. Tambahkan hal yang pernah kamu coba, lalu simpan catatan itu untuk petugas."
        href="/persiapan-kunjungan/#catatan-kunjungan"
        link="Isi lembar pengamatan"
      />
    </>
  );
}
export function GuideDetail({ guide: g }: { guide: (typeof guides)[number] }) {
  const sheet = articleSheets[g.slug];
  const service = services.find((s) => s.slug === g.related);
  return (
    <>
      <Intro title={g.title} desc={g.lead} parent="Panduan" href="/panduan/" />
      <div className="article-pic media">
        <Picture src={g.image} alt={g.alt} priority />
      </div>
      <div className="content-columns article section">
        <article>
          {g.sections.map((s, i) => (
            <section key={s.title} id={"bagian-" + (i + 1)}>
              <h2>{s.title}</h2>
              <p>{s.body}</p>
            </section>
          ))}
        </article>
        <aside className="side-note">
          <h3>Dalam artikel</h3>
          {g.sections.map((s, i) => (
            <a key={s.title} href={"#bagian-" + (i + 1)}>
              {s.title}
            </a>
          ))}
          {service && (
            <>
              <h3>Perawatan terkait</h3>
              <a href={servicePath(service.slug)}>{service.name} ↗</a>
            </>
          )}
        </aside>
      </div>
      {sheet && (
        <>
          <Ledger title={sheet.title} intro={sheet.intro} rows={sheet.rows} />
          <Bench
            quote
            title={sheet.noteTitle}
            body={sheet.sample}
            image={sheet.photo}
            alt={sheet.alt}
          />
          <Ticket title={sheet.nextTitle} body={sheet.nextText} />
        </>
      )}
      <div className="folio">
        <SectionTitle
          title="Panduan lainnya"
          href="/panduan/"
          link="Semua panduan"
        />
        <div className="related">
          {guides
            .filter((x) => x.slug !== g.slug)
            .map((x) => (
              <a href={guidePath(x.slug)} key={x.slug}>
                {x.title} ↗
              </a>
            ))}
        </div>
      </div>
    </>
  );
}
