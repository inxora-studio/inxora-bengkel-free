"use client";
import { useState } from "react";
import Image from "next/image";
import { studies } from "@/content/workshop";
export function HeroStudy() {
  const [active, setActive] = useState(0);
  const shot = studies[active];
  return (
    <div className="study">
      <figure className="hero-figure">
        <Image
          key={shot.image}
          src={shot.image}
          alt={shot.alt}
          preload
          width={1440}
          height={850}
          sizes="(max-width:700px) 96vw, 75vw"
        />
        <figcaption aria-live="polite">
          Studi permukaan <span> / </span> {shot.name}
        </figcaption>
      </figure>
      <section className="study-sheet" aria-label="Pilihan foto">
        <div className="sheet-heading">Lihat permukaan</div>
        <div className="study-tabs">
          {studies.map((s, i) => (
            <button
              aria-pressed={i === active}
              key={s.name}
              type="button"
              onClick={() => setActive(i)}
            >
              <span>{s.name}</span>
              <span aria-hidden="true">{i === active ? "●" : "↗"}</span>
            </button>
          ))}
        </div>
        <a href="/galeri/">
          Galeri pengerjaan <span aria-hidden="true">→</span>
        </a>
      </section>
    </div>
  );
}
