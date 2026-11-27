"use client";
import { useState } from "react";
import business from "@/config/business.json";
import styles from "@/app/persiapan-kunjungan/checklist.module.css";

export function VisitNote() {
  const [area, setArea] = useState("");
  const [history, setHistory] = useState("");
  const [pickup, setPickup] = useState("");
  const content = [
    "Catatan kunjungan · " + business.name,
    "",
    "Bagian mobil: " + area.trim(),
    "Yang sudah dicoba: " + (history.trim() || "Belum dicatat"),
    "Waktu mobil dibutuhkan: " + (pickup.trim() || "Belum ditentukan"),
  ].join("\n");

  return (
    <section id="catatan-kunjungan" className={styles.note}>
      <div>
        <h2>Buat catatan untuk petugas</h2>
        <p>
          Tuliskan titik yang perlu dilihat saat mobil tiba. Simpan catatan di
          ponsel untuk ditunjukkan ketika menyerahkan kunci.
        </p>
      </div>
      <div className={styles.paper}>
        <label>
          Bagian mobil yang perlu diperiksa
          <input
            value={area}
            onChange={(event) => setArea(event.target.value)}
            placeholder="Misalnya, jok belakang kiri"
            maxLength={140}
          />
        </label>
        <label>
          Yang sudah dicoba <span>(opsional)</span>
          <textarea
            value={history}
            onChange={(event) => setHistory(event.target.value)}
            placeholder="Kapan bekasnya muncul dan apa yang pernah dipakai?"
            rows={2}
            maxLength={500}
          />
        </label>
        <label>
          Kapan mobil dibutuhkan? <span>(opsional)</span>
          <input
            value={pickup}
            onChange={(event) => setPickup(event.target.value)}
            placeholder="Misalnya, Sabtu sebelum pukul 15.00"
            maxLength={120}
          />
        </label>
        {area.trim() ? (
          <a
            className={styles.save}
            href={
              "data:text/plain;charset=utf-8," + encodeURIComponent(content)
            }
            download="catatan-kunjungan.txt"
          >
            Unduh catatan (.txt)
          </a>
        ) : (
          <button className={styles.save} type="button" disabled>
            Unduh catatan (.txt)
          </button>
        )}
      </div>
    </section>
  );
}
