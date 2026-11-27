"use client";
import { useRef } from "react";
import { navigation } from "@/content/navigation";
export default function Menu() {
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <details
      className="menu"
      ref={ref}
      onKeyDown={(e) => {
        if (e.key === "Escape" && ref.current) {
          ref.current.open = false;
          ref.current.querySelector("summary")?.focus();
        }
      }}
    >
      <summary>
        Menu <span aria-hidden="true">☰</span>
      </summary>
      <nav
        aria-label="Menu seluler"
        onClick={() => {
          if (ref.current) ref.current.open = false;
        }}
      >
        {navigation.map(([href, title]) => (
          <a key={href} href={href}>
            {title}
          </a>
        ))}
        <a href="/kontak/">Tanyakan jadwal ↗</a>
      </nav>
    </details>
  );
}
