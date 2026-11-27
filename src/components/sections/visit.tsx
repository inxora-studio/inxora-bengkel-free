import {
  GalleryNotes,
  ProcessNotes,
  StudioNotes,
  ContactNotes,
  LocationNotes,
  FaqNotes,
} from "./field-visits";
import { siteConfig as b } from "@/config/site";
import { stages, questions } from "@/content/workshop";
import { WorkshopGallery } from "@/features/workshop-gallery";
import { WorkshopInquiry } from "@/features/workshop-inquiry";
import { Intro, Picture, Button, Steps } from "./ui";
function Hours() {
  return (
    <dl className="hours">
      {b.openingHours.map((h) => (
        <div key={h.days}>
          <dt>{h.days}</dt>
          <dd>{h.time}</dd>
        </div>
      ))}
    </dl>
  );
}
export function Gallery() {
  return (
    <>
      <Intro
        title="Galeri pengerjaan."
        desc="Permukaan, tekstur, dan alat di ruang detailing. Pilih foto untuk melihat detail lebih dekat."
      />
      <WorkshopGallery />
      <GalleryNotes />
      <div className="inline-cta">
        <h2>Urutan di balik pengerjaan</h2>
        <Button href="/proses/">Jelajahi proses</Button>
      </div>
    </>
  );
}
export function Process() {
  return (
    <>
      <Intro
        title="Proses kerja."
        desc="Empat tahap yang dilalui mobil, mulai dari permintaan jadwal hingga kembali ke jalan."
      />
      <div className="content-columns process">
        <Steps items={stages} />
        <figure className="media">
          <Picture
            src="/images/study-35149468.webp"
            alt="Teknisi memoles panel mobil di studio."
          />
          <figcaption>Inspeksi dan pemolesan permukaan cat.</figcaption>
        </figure>
      </div>
      <ProcessNotes />
      <section className="inline-cta">
        <h2>Sebelum datang ke studio</h2>
        <Button href="/persiapan-kunjungan/">Cek persiapan</Button>
      </section>
    </>
  );
}
export function Studio() {
  return (
    <>
      <Intro title={"Tentang " + b.name + "."} desc={b.description} />
      <div className="article-pic media">
        <Picture
          src="/images/garasi.webp"
          alt="Mobil perak dengan pantulan lampu pada permukaan kap."
          priority
        />
      </div>
      <div className="content-columns section">
        <article>
          <h2>Perawatan dimulai dari mobil yang datang.</h2>
          <p>
            Kendaraan harian membutuhkan perhatian berbeda pada cat, kabin, dan
            roda. Di studio, pemilik bisa memulai dari satu masalah yang paling
            terasa, lalu memeriksa area itu bersama petugas.
          </p>
          <p>
            Kami membicarakan waktu, cakupan, dan hasil yang masuk akal sebelum
            pengerjaan. Saat mobil diserahkan kembali, area yang sama menjadi
            acuan pemeriksaan.
          </p>
          <Button href="/proses/">Kenali proses kerja</Button>
        </article>
        <aside className="side-note">
          <h3>Area studio</h3>
          <p>{b.address}</p>
          <a className="text-link" href="/lokasi/">
            Jam kunjungan ↗
          </a>
        </aside>
      </div>
      <StudioNotes />
    </>
  );
}
export function Contact() {
  return (
    <>
      <Intro
        title="Tanyakan jadwal."
        desc="Pilih perawatan dan tulis model mobil untuk menyiapkan pesan ke studio. Kesepakatan waktu dilakukan bersama petugas."
      />
      <div className="content-columns inquiry" id="tanya">
        <section>
          <h2>Pesan untuk studio</h2>
          <WorkshopInquiry name={b.name} phone={b.whatsapp} />
        </section>
        <aside className="side-note">
          <h3>Jam layanan</h3>
          <Hours />
          <a href="/persiapan-kunjungan/">Cek persiapan kunjungan ↗</a>
          {b.email && <a href={"mailto:" + b.email}>{b.email}</a>}
        </aside>
      </div>
      <ContactNotes />
    </>
  );
}
export function Location() {
  return (
    <>
      <Intro
        title="Lokasi & jam buka."
        desc={
          "Rencanakan kunjungan ke " +
          b.name +
          " di " +
          b.city +
          ". Tanyakan waktu pemeriksaan sebelum membawa mobil."
        }
      />
      <div className="detail-split">
        <div className="spec">
          <p className="kicker">{b.city}</p>
          <h2>{b.address}</h2>
          <Hours />
          <Button href="/kontak/">Konfirmasi kunjungan</Button>
        </div>
        <div className="detail-photo media">
          <Picture
            src="/images/garasi.webp"
            alt="Mobil perak di tempat perawatan."
            priority
          />
        </div>
      </div>
      <LocationNotes />
      <section className="inline-cta">
        <div>
          <h2>Sebelum berangkat</h2>
          <p>
            Minta titik temu dan instruksi masuk dari petugas saat waktu
            kunjungan sudah disepakati.
          </p>
        </div>
        <Button href="/persiapan-kunjungan/">Lihat persiapan</Button>
      </section>
    </>
  );
}
export function FAQ() {
  return (
    <>
      <Intro
        title="Pertanyaan umum."
        desc="Hal yang paling sering perlu dipastikan sebelum menyerahkan kendaraan untuk perawatan."
      />
      <div className="content-columns">
        <div className="faq">
          {Array.from(new Set(questions.map((q) => q.group))).map((group) => (
            <section key={group} className="faq-group">
              <h2>{group}</h2>
              {questions
                .filter((q) => q.group === group)
                .map((q) => (
                  <details key={q.q}>
                    <summary>{q.q}</summary>
                    <p>{q.a}</p>
                  </details>
                ))}
            </section>
          ))}
        </div>
        <aside className="side-note">
          <h3>Ada kondisi khusus?</h3>
          <p>
            Siapkan nama mobil dan area yang butuh perhatian ketika menghubungi
            studio.
          </p>
          <Button href="/kontak/">Siapkan pesan</Button>
        </aside>
      </div>
      <FaqNotes />
    </>
  );
}
