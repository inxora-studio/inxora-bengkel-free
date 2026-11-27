import {
  HomeLedger,
  HomePreparation,
  HomeVisit,
} from "@/components/sections/home-fields";
import { siteConfig as b } from "@/config/site";
import { cover, services } from "@/content/workshop";
import { HeroStudy } from "@/features/hero-study";
import {
  Button,
  Picture,
  SectionTitle,
  ServiceGrid,
  GuideList,
} from "@/components/sections/ui";
export default function Home() {
  return (
    <main id="utama">
      <div className="wrap">
        <header className="home-heading">
          <p className="place">
            <span className="signal" aria-hidden="true" />
            {cover.locationLabel} / {b.city}
          </p>
          <div className="hero-type">
            <h1>{cover.title}</h1>
            <div>
              <p>{cover.intro}</p>
              <a className="text-link" href="#layanan">
                {cover.action} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </header>
        <HeroStudy />
        <section className="section" id="layanan" data-motion="inspection">
          <span className="inspection-rule" aria-hidden="true" />
          <SectionTitle
            title="Perawatan per area"
            href="/harga/"
            link="Bandingkan harga"
          />
          <ServiceGrid />
        </section>
        <section
          className="section editorial"
          id="galeri"
          data-motion="inspection"
        >
          <div className="tall-photo media">
            <Picture
              src="/images/study-5233279.webp"
              alt="Bantalan poles menyentuh permukaan cat putih."
            />
          </div>
          <div>
            <span className="inspection-rule" aria-hidden="true" />
            <p className="kicker">Di ruang kerja</p>
            <h2>Sebelum mesin poles menyala.</h2>
            <p>
              Setiap mobil masuk dengan kondisi cat yang berbeda. Lihat cara
              kami membaca permukaan dan menyepakati area pengerjaan bersama
              pemilik.
            </p>
            <Button href="/proses/">Lihat proses kerja</Button>
            <a className="text-link" href="/galeri/">
              Buka galeri ↗
            </a>
          </div>
        </section>
        <HomeLedger />
        <section className="section" id="studio">
          <SectionTitle
            title="Catatan dari studio"
            href="/studio/"
            link="Kenali studio"
          />
          <GuideList />
        </section>
        <HomePreparation />
        <HomeVisit />
        <section className="visit" id="tanya">
          <div>
            <p className="kicker">{b.address}</p>
            <h2>Kapan mobilmu bisa masuk?</h2>
            <p>
              {services.length} pilihan perawatan. Cek waktu pengerjaan dan
              tanyakan slot studio.
            </p>
          </div>
          <Button href="/kontak/">Tanyakan jadwal</Button>
        </section>
      </div>
    </main>
  );
}
