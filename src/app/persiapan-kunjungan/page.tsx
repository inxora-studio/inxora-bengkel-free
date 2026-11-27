import { ArrivalNotes } from "@/components/sections/field-visits";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrivalChecklist } from "@/features/arrival-checklist";
import { VisitNote } from "@/features/visit-note";
import styles from "./checklist.module.css";

export const metadata: Metadata = {
  title: "Persiapan kunjungan",
  description:
    "Siapkan catatan kondisi mobil dan kebutuhan perawatan sebelum menyerahkannya ke studio.",
};

export default function ArrivalPage() {
  return (
    <main id="utama" className="wrap inner">
      <div className={"arrival-top " + styles.page}>
        <div className={styles.heading}>
          <h1>Sebelum ke studio.</h1>
          <p>
            Tandai yang sudah kamu siapkan. Bawa catatan tentang bagian mobil
            yang perlu diperiksa saat datang.
          </p>
          <Link href="/kontak/">Tanyakan jadwal</Link>
        </div>
        <ArrivalChecklist />
      </div>
      <VisitNote />
      <ArrivalNotes />
    </main>
  );
}
