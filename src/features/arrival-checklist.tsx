"use client";
import { useState } from "react";
import { arrivalChecklist } from "@/content/arrival";
import styles from "@/app/persiapan-kunjungan/checklist.module.css";

export function ArrivalChecklist() {
  const [done, setDone] = useState<number[]>([]);
  const total = arrivalChecklist.length;
  function toggle(index: number) {
    setDone((previous) =>
      previous.includes(index)
        ? previous.filter((value) => value !== index)
        : [...previous, index],
    );
  }
  return (
    <section aria-label="Daftar persiapan" className={styles.list}>
      <div className={styles.count}>
        <h2>Persiapan kunjungan</h2>
        <span role="status">
          {done.length} dari {total} siap
        </span>
      </div>
      <progress
        aria-label="Persiapan diselesaikan"
        max={total}
        value={done.length}
      />
      {arrivalChecklist.map((item, i) => (
        <label key={item.title} className={styles.line}>
          <input
            type="checkbox"
            checked={done.includes(i)}
            onChange={() => toggle(i)}
          />
          <span>
            <strong>{item.title}</strong>
            <span className={styles.expl}>{item.body}</span>
          </span>
        </label>
      ))}
      {done.length > 0 && (
        <button
          className={styles.reset}
          type="button"
          onClick={() => setDone([])}
        >
          Kosongkan tanda centang
        </button>
      )}
    </section>
  );
}
