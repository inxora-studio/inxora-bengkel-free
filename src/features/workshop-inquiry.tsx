"use client";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { services } from "@/content/workshop";
import { getWhatsAppUrl } from "@/lib/contact";

export function WorkshopInquiry({
  name,
  phone,
}: {
  name: string;
  phone: string;
}) {
  const [service, setService] = useState<string>(services[0].name);
  const [car, setCar] = useState("");
  const [notes, setNotes] = useState("");
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState("");
  const resultRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (message) resultRef.current?.focus();
  }, [message]);
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("paket");
    const selected = services.find((s) => s.slug === slug);
    if (selected) setService(selected.name);
  }, []);
  const resetMessage = () => {
    setMessage("");
    setFeedback("");
  };
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const model = car.trim();
    if (!model) {
      event.currentTarget.querySelector("input")?.focus();
      setFeedback("Isi nama atau model mobil terlebih dahulu.");
      return;
    }
    setMessage(
      `Halo ${name}, saya ingin menanyakan jadwal ${service.toLowerCase()} untuk ${model}. Kapan ada waktu dan berapa perkiraan biayanya?${notes.trim() ? "\n\n" + notes.trim() : ""}`,
    );
    setFeedback("");
  }
  const whatsapp = message ? getWhatsAppUrl(phone, message) : null;
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setFeedback("Pesan tersalin.");
    } catch {
      resultRef.current?.select();
      setFeedback("Teks sudah dipilih. Gunakan perintah salin di perangkatmu.");
    }
  }
  return (
    <form onSubmit={prepare}>
      <div className="fields">
        <label>
          Paket perawatan
          <select
            value={service}
            onChange={(e) => {
              setService(e.target.value);
              resetMessage();
            }}
          >
            {services.map((s) => (
              <option key={s.name}>{s.name}</option>
            ))}
          </select>
        </label>
        <label>
          Mobil kamu
          <input
            value={car}
            type="text"
            maxLength={90}
            autoComplete="off"
            required
            placeholder="Mis. Honda Brio"
            onChange={(e) => {
              setCar(e.target.value);
              resetMessage();
            }}
          />
        </label>
      </div>
      <label className="inquiry-note">
        Catatan kondisi atau waktu <span>(opsional)</span>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => {
            setNotes(e.target.value);
            resetMessage();
          }}
          maxLength={500}
          placeholder="Mis. Noda kopi di jok belakang kiri, mobil dibutuhkan lagi sore hari."
        />
      </label>
      <button type="submit" className="action dark-action">
        Siapkan pesan
      </button>
      {message && (
        <div className="message-box">
          <label>
            Pesan untuk bengkel
            <textarea rows={4} ref={resultRef} value={message} readOnly />
          </label>
          {whatsapp ? (
            <a className="action dark-action" href={whatsapp}>
              Buka WhatsApp
            </a>
          ) : (
            <p>
              Kontak WhatsApp belum diisi. Kamu bisa menyalin contoh pesan ini.
            </p>
          )}
          <button type="button" className="text-button" onClick={copy}>
            Salin pesan
          </button>
        </div>
      )}
      <p className="feedback" role="status">
        {feedback}
      </p>
    </form>
  );
}
