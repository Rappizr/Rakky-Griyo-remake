"use client";

import { useState } from "react";
import Link from "next/link";
import { ShieldCheck, Video } from "lucide-react";
import { KamarBeranda, formatRupiah } from "./types";

interface DenahInteraktifProps {
  rooms: KamarBeranda[];
}

export function DenahInteraktif({ rooms }: DenahInteraktifProps) {
  const [lantaiAktif, setLantaiAktif] = useState<1 | 2>(1);
  const [idTerpilih, setIdTerpilih] = useState<string>("");

  const roomsLantai = rooms.filter((k) => k.floor === lantaiAktif);
  const kamarTerpilih =
    roomsLantai.find((k) => k.id === idTerpilih) ?? roomsLantai[0];

  return (
    <section
      id="denah-fasilitas"
      className="mx-auto mt-16 max-w-7xl px-4 sm:mt-20 sm:px-6 lg:px-8"
    >
      <p className="text-[11px] font-semibold uppercase tracking-widest text-[#9C6F3E]">
        02 — Arsitektur &amp; Denah
      </p>
      <h2 className="mt-1 text-2xl font-bold text-[#0D1E2B] sm:text-3xl">
        Fasilitas Bersama &amp; Denah Interaktif
      </h2>
      <p className="mt-1 text-xs text-slate-500">
        Klik nomor unit pada denah untuk melihat status ketersediaan dan
        spesifikasi lantai secara langsung.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:mt-8 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="flex min-h-52 flex-col justify-end rounded-3xl bg-[#1A2B38] p-5 text-white shadow-sm sm:min-h-56 sm:p-6">
            <p className="text-sm font-semibold">
              Co-working Lounge &amp; Dapur Modern
            </p>
            <p className="mt-1 text-xs text-slate-300">
              Kulkas bersama, kompor induksi, dan ruang kerja nyaman 24 jam.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs sm:p-4">
              <ShieldCheck className="h-5 w-5 text-[#9C6F3E]" />
              <p className="mt-2 text-xs font-bold text-[#0D1E2B]">
                Smart Door Lock
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                Akses gerbang &amp; kamar pakai kartu RFID dan PIN.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs sm:p-4">
              <Video className="h-5 w-5 text-[#9C6F3E]" />
              <p className="mt-2 text-xs font-bold text-[#0D1E2B]">
                CCTV 24/7 &amp; Parkir
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                Parkir motor &amp; mobil beratap kanopi aman.
              </p>
            </div>
          </div>
        </div>

        <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0B1924] p-5 text-white shadow-sm sm:p-6 lg:col-span-7">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />

          <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[#E9B97C]">
                Arsitektur Denah
              </p>
              <h3 className="text-lg font-bold">Denah Unit Interaktif</h3>
            </div>
            <div className="flex w-fit rounded-full border border-white/10 bg-[#0D1E2B]/90 p-1">
              {([1, 2] as const).map((nomorLantai) => (
                <button
                  key={nomorLantai}
                  type="button"
                  onClick={() => setLantaiAktif(nomorLantai)}
                  className={`rounded-full px-3.5 py-1 text-xs font-medium transition ${
                    lantaiAktif === nomorLantai
                      ? "bg-[#E9B97C] text-[#0D1E2B]"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  Lantai {nomorLantai}
                </button>
              ))}
            </div>
          </div>

          <div className="relative z-10 my-5 grid grid-cols-2 gap-3 sm:my-6 sm:grid-cols-4">
            {roomsLantai.length === 0 ? (
              <div className="col-span-full rounded-xl border border-dashed border-white/20 bg-[#132634]/50 p-6 text-center text-xs text-slate-300">
                Belum ada unit terdaftar di Lantai {lantaiAktif}.
              </div>
            ) : (
              roomsLantai.map((kamar) => (
                <button
                  key={kamar.id}
                  type="button"
                  onClick={() => setIdTerpilih(kamar.id)}
                  className={`rounded-xl border p-3.5 text-left backdrop-blur-xs transition sm:p-4 ${
                    kamarTerpilih?.id === kamar.id
                      ? "border-[#E9B97C] bg-[#3A352C]/80 ring-1 ring-[#E9B97C]/60"
                      : "border-white/10 bg-[#132634]/85 hover:border-white/25"
                  }`}
                >
                  <p className="truncate text-xs font-bold">{kamar.name}</p>
                  <p
                    className={`mt-1 text-[11px] ${
                      kamar.status === "Tersedia"
                        ? "text-emerald-400"
                        : "text-slate-400"
                    }`}
                  >
                    ● {kamar.status}
                  </p>
                </button>
              ))
            )}
          </div>

          {kamarTerpilih && (
            <div className="relative z-10 flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#132634]/90 p-4 backdrop-blur-xs sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold">{kamarTerpilih.name}</p>
                <p className="text-[11px] text-slate-300">
                  {kamarTerpilih.status} •{" "}
                  {formatRupiah(kamarTerpilih.pricePerMonth)}/bln
                </p>
              </div>
              <Link
                href={`/kamar/${kamarTerpilih.slug}`}
                className="inline-flex w-full items-center justify-center rounded-full bg-[#E9B97C] px-4 py-2 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#dfb070] sm:w-auto"
              >
                Buka Detail
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}