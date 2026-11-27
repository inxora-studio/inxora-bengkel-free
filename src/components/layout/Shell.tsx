import { siteConfig as b } from "@/config/site";
import Menu from "./Menu";
import { services } from "@/content/workshop";
import { guidePath, servicePath } from "@/content/routes";
import { guides } from "@/content/guides";
import { navigation } from "@/content/navigation";
function Logo() {
  return (
    <a href="/" className="logo">
      <span aria-hidden="true" className="mark">
        <i />
        <i />
        <i />
      </span>
      {b.name}
    </a>
  );
}
export function Header() {
  return (
    <>
      <a href="#utama" className="skip">
        Lewati ke konten
      </a>
      <header className="mast wrap">
        <Logo />
        <nav className="desk" aria-label="Navigasi utama">
          {navigation.map(([href, title]) => (
            <a href={href} key={href}>
              {title}
            </a>
          ))}
        </nav>
        <a className="mast-action" href="/kontak/">
          Tanyakan jadwal <span aria-hidden="true">↗</span>
        </a>
        <Menu />
      </header>
    </>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Logo />
            <p>{b.address}</p>
          </div>
          <div>
            <strong>Perawatan</strong>
            {services.map((x) => (
              <a key={x.slug} href={servicePath(x.slug)}>
                {x.name}
              </a>
            ))}
            <a href="/harga/">Harga & durasi</a>
            <a href="/galeri/">Galeri pengerjaan</a>
          </div>
          <div>
            <strong>Kunjungan</strong>
            {[
              ["/proses/", "Proses kerja"],
              ["/persiapan-kunjungan/", "Persiapan kunjungan"],
              ["/lokasi/", "Lokasi & jam buka"],
              ["/pertanyaan/", "Pertanyaan umum"],
              ["/kontak/", "Tanyakan jadwal"],
            ].map(([href, label]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <strong>Panduan</strong>
            {guides.map((g) => (
              <a key={g.slug} href={guidePath(g.slug)}>
                {g.title}
              </a>
            ))}
          </div>
        </div>
        <div className="foot-end">
          <span>
            {b.name} · {b.city}
          </span>
          {b.demo && (
            <span>Contoh studio & tarif · Template Inxora Studio</span>
          )}
        </div>
      </div>
    </footer>
  );
}
