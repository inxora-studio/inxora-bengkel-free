"use client";
import { useState } from "react";
import { services } from "@/content/workshop";
import { formatRupiah } from "@/lib/format";
export function EstimateWorksheet() {
  const [slugs, setSlugs] = useState<string[]>([]);
  const selected = services.filter((s) => slugs.includes(s.slug));
  const sum = selected.reduce((total, s) => total + s.price, 0);
  return (
    <section className="folio estimator">
      <div>
        <h2>Hitung tarif dasar.</h2>
        <p>
          Tandai pekerjaan yang ingin kamu gabungkan. Studio akan memeriksa
          cakupan dan waktu yang bisa dikerjakan bersamaan.
        </p>
        <fieldset>
          <legend>Pilih layanan</legend>
          {services.map((s) => (
            <label key={s.slug}>
              <input
                type="checkbox"
                checked={slugs.includes(s.slug)}
                onChange={(e) =>
                  setSlugs((previous) =>
                    e.target.checked
                      ? [...previous, s.slug]
                      : previous.filter((v) => v !== s.slug),
                  )
                }
              />
              <span>{s.name}</span>
              <small>{formatRupiah(s.price)}</small>
            </label>
          ))}
        </fieldset>
      </div>
      <aside>
        <span>Jumlah tarif awal</span>
        <output aria-live="polite">{formatRupiah(sum)}</output>
        <p>
          {selected.length
            ? selected.map((s) => s.name).join(" + ")
            : "Pilih satu atau lebih layanan untuk mulai."}
        </p>
        <small>Harga akhir disepakati setelah pemeriksaan kendaraan.</small>
      </aside>
    </section>
  );
}
