import Image from "next/image";
import { services } from "@/content/workshop";
import { guides } from "@/content/guides";
import { servicePath, guidePath } from "@/content/routes";
import { formatRupiah } from "@/lib/format";
export function Picture({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      preload={priority}
      width={1100}
      height={700}
      sizes="(max-width:700px) 94vw,55vw"
    />
  );
}
export function Button({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a className="action" href={href}>
      {children}
      <span aria-hidden="true">↗</span>
    </a>
  );
}
export function Intro({
  title,
  desc,
  parent,
  href,
}: {
  title: string;
  desc: string;
  parent?: string;
  href?: string;
}) {
  return (
    <header className="intro">
      <nav aria-label="Jejak halaman" className="crumb">
        <a href="/">Beranda</a>
        {parent && href && (
          <>
            {" "}
            / <a href={href}>{parent}</a>
          </>
        )}
      </nav>
      <div className="intro-inner">
        <h1>{title}</h1>
        <p>{desc}</p>
      </div>
    </header>
  );
}
export function SectionTitle({
  title,
  href,
  link,
}: {
  title: string;
  href?: string;
  link?: string;
}) {
  return (
    <div className="section-title">
      <h2>{title}</h2>
      {href && (
        <a className="text-link" href={href}>
          {link} <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  );
}
export function ServiceGrid() {
  return (
    <div className="cards">
      {services.map((s) => (
        <a className="card" key={s.slug} href={servicePath(s.slug)}>
          <div className="media">
            <Picture src={s.image} alt={s.alt} />
          </div>
          <div className="meta">
            {s.area}
            <span>{s.time}</span>
          </div>
          <h3>
            {s.name} <span aria-hidden="true">↗</span>
          </h3>
          <p>{s.scope}</p>
          <small>Mulai {formatRupiah(s.price)}</small>
        </a>
      ))}
    </div>
  );
}
export function GuideList() {
  return (
    <div className="guide-list">
      {guides.map((g) => (
        <a href={guidePath(g.slug)} key={g.slug}>
          <div className="media">
            <Picture src={g.image} alt={g.alt} />
          </div>
          <div>
            <small>{g.topic}</small>
            <h3>{g.title}</h3>
          </div>
          <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}
export function Steps({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ol className="steps">
      {items.map((s) => (
        <li key={s.title}>
          <div>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
