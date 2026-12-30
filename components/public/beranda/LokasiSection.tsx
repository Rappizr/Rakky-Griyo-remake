"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink } from "lucide-react";
import { PengaturanBeranda } from "./types";

interface LokasiSectionProps {
  pengaturan: PengaturanBeranda;
  linkWa: string;
}

export function LokasiSection({ pengaturan, linkWa }: LokasiSectionProps) {
  const [petaDimuat, setPetaDimuat] = useState(false);
  const refWadahPeta = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const elemen = refWadahPeta.current;
    if (!elemen) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPetaDimuat(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(elemen);
    return () => observer.disconnect();
  }, []);

  const mapsUrl = pengaturan.alamat
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        pengaturan.alamat
      )}`
    : "https://www.google.com/maps/search/?api=1&query=-7.5696674,112.5403472";

  return (
    <section className="mx-auto mt-16 max-w-7xl px-4 sm:mt-20 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-6 overflow-hidden rounded-3xl bg-[#0D1E2B] p-5 text-white sm:gap-8 sm:p-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[#E9B97C]">
            03 — Lokasi &amp; Peta
          </p>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
            Lingkungan Asri &amp; Strategis
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-slate-300">
            {pengaturan.alamat ||
              "Alamat lengkap properti akan tampil di sini setelah diatur di halaman Admin Pengaturan."}
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
            {linkWa && (
              <a
                href={linkWa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E9B97C] px-5 py-2.5 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#dfb070]"
              >
                Jadwalkan Survey
              </a>
            )}
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-xs font-medium text-white transition hover:bg-white/10"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Buka Google Maps
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2 lg:col-span-6">
          <div
            ref={refWadahPeta}
            className="relative h-56 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#13293A] sm:h-64"
          >
            {petaDimuat ? (
              <iframe
                title={`Peta Lokasi ${pengaturan.namaProperti}`}
                src="https://maps.google.com/maps?q=-7.5696674,112.5403472&z=18&output=embed"
                className="h-full w-full border-0 brightness-90 contrast-110 grayscale-[0.2] hue-rotate-180 invert-[0.92]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
                Memuat peta...
              </div>
            )}
          </div>
          <div className="flex flex-col gap-1 px-1 text-[11px] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <span>{pengaturan.alamat || "-"}</span>
            <span className="text-[#E9B97C]">Survey 09.00–19.00</span>
          </div>
        </div>
      </div>
    </section>
  );
}