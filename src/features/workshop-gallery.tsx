"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { gallery } from "@/content/workshop";

export function WorkshopGallery() {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const selected = gallery[index];
  function openPhoto(i: number, button: HTMLButtonElement) {
    setIndex(i);
    trigger.current = button;
    dialog.current?.showModal();
  }
  function change(delta: number) {
    setIndex((i) => (i + delta + gallery.length) % gallery.length);
  }
  return (
    <>
      <div className="gallery">
        {gallery.map((item, i) => (
          <button
            className="gallery-item"
            key={item.image}
            type="button"
            onClick={(e) => openPhoto(i, e.currentTarget)}
            aria-label={"Perbesar foto " + item.name}
          >
            <span className="image-window">
              <Image
                src={item.image}
                alt={item.alt}
                width={900}
                height={600}
                sizes="(max-width: 600px) 92vw,(max-width: 900px) 45vw, 32vw"
              />
            </span>
            <span className="caption">
              {item.name}
              <span aria-hidden="true" className="expand">
                ↗
              </span>
            </span>
          </button>
        ))}
      </div>
      <dialog
        className="lightbox"
        ref={dialog}
        aria-labelledby="foto-judul"
        onClose={() => trigger.current?.focus()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            change(1);
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            change(-1);
          }
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        <div className="viewer">
          <div className="viewer-head">
            <span role="status" id="foto-judul">
              {selected.name} · {index + 1}/{gallery.length}
            </span>
            <button type="button" onClick={() => dialog.current?.close()}>
              Tutup
            </button>
          </div>
          <Image
            src={selected.image}
            width={900}
            height={600}
            sizes="(max-width: 900px) 94vw, 900px"
            alt={selected.alt}
          />
          <div className="viewer-nav">
            <button onClick={() => change(-1)} type="button">
              Foto sebelumnya
            </button>
            <button onClick={() => change(1)} type="button">
              Foto berikutnya
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
