"use client";

import Link from "next/link";
import {
  Wrench,
  Gavel,
  Snowflake,
  ShowerHead,
  Tv,
  Wifi,
  Armchair,
  Trees,
  CheckCircle2,
  Utensils,
  ParkingSquare,
  Video,
} from "lucide-react";
import { usePenghuni } from "@/components/penghuni/PenghuniContext";

function getIkonFasilitas(nama: string) {
  const teks = nama.toLowerCase();

  if (teks.includes("ac")) {
    return {
      icon: Snowflake,
      bg: "bg-[#F5E4D3] text-[#9A6A2C]",
    };
  }
  if (
    teks.includes("water heater") ||
    teks.includes("air hangat") ||
    teks.includes("km") ||
    teks.includes("kamar mandi") ||
    teks.includes("shower")
  ) {
    return {
      icon: ShowerHead,
      bg: "bg-[#DDEAF6] text-[#2B5D8F]",
    };
  }
  if (teks.includes("tv") || teks.includes("smart tv")) {
    return {
      icon: Tv,
      bg: "bg-[#D9F2E2] text-[#1C6E4B]",
    };
  }
  if (teks.includes("wifi") || teks.includes("internet")) {
    return {
      icon: Wifi,
      bg: "bg-[#F5E4D3] text-[#9A6A2C]",
    };
  }
  if (
    teks.includes("meja") ||
    teks.includes("lemari") ||
    teks.includes("kasur") ||
    teks.includes("kursi") ||
    teks.includes("bed")
  ) {
    return {
      icon: Armchair,
      bg: "bg-[#DDEAF6] text-[#2B5D8F]",
    };
  }
  if (teks.includes("balkon") || teks.includes("taman") || teks.includes("view")) {
    return {
      icon: Trees,
      bg: "bg-[#D9F2E2] text-[#1C6E4B]",
    };
  }

  return {
    icon: CheckCircle2,
    bg: "bg-[#E2EFE8] text-[#2E6F4E]",
  };
}

export default function HalamanFasilitasPenghuni() {
  const { profil, tataTertibList } = usePenghuni();

  return (
    <main className="mx-auto max-w-6xl space-y-5 px-4 pt-5 lg:space-y-6 lg:px-8 lg:pt-8">
      {/* Header Halaman */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9A6A2C]">
            {profil.kamar} • {profil.lantai}
          </p>
          <h1 className="mt-1 font-serif text-2xl font-bold sm:text-3xl">
            Fasilitas Kamar &amp; Tata Tertib
          </h1>
          <p className="mt-1 text-xs text-[#0D1E2B]/65">
            Daftar perlengkapan kamar, area bersama, serta aturan kenyamanan
            penghuni.
          </p>
        </div>

        <Link
          href="/penghuni/laporan"
          className="hidden items-center gap-1.5 rounded-full border border-[#0D1E2B]/15 bg-white px-4 py-2 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#EFECE6] lg:inline-flex"
        >
          <Wrench className="h-3.5 w-3.5" />
          Laporkan Kerusakan Fasilitas
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
        {/* Kolom Kiri: Fasilitas Kamar + Bersama */}
        <div className="space-y-5 lg:col-span-7">
          <section className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-lg font-bold">
                Fasilitas {profil.kamar}
              </h2>
              <span className="rounded-full bg-[#D9F2E2] px-3 py-1 text-[10px] font-semibold text-[#1C6E4B]">
                Lengkap
              </span>
            </div>

            {profil.fasilitas.length === 0 ? (
              <p className="mt-4 text-xs text-[#0D1E2B]/55">
                Belum ada data fasilitas kamar.
              </p>
            ) : (
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3">
                {profil.fasilitas.map((item) => {
                  const { icon: Icon, bg } = getIkonFasilitas(item);
                  return (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 rounded-2xl border border-[#0D1E2B]/8 bg-[#F3EFE8]/70 px-3 py-2.5 sm:gap-3 sm:px-4 sm:py-3"
                    >
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full sm:h-9 sm:w-9 ${bg}`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="truncate text-[11px] font-semibold text-[#0D1E2B] sm:text-xs">
                        {item}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <section className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6">
            <h2 className="font-serif text-lg font-bold">
              Fasilitas Area Bersama
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-3 rounded-2xl border border-[#0D1E2B]/8 bg-[#F3EFE8]/70 p-3.5 sm:block sm:p-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5E4D3] text-[#9A6A2C] sm:h-auto sm:w-auto sm:justify-start sm:bg-transparent sm:p-0">
                  <Utensils className="h-4 w-4" />
                </div>
                <div className="sm:mt-2">
                  <p className="text-xs font-bold text-[#0D1E2B]">
                    Dapur &amp; Kulkas
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#0D1E2B]/60">
                    Kompor &amp; dispenser 24 jam.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-[#0D1E2B]/8 bg-[#F3EFE8]/70 p-3.5 sm:block sm:p-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E5E7EB] text-[#0D1E2B] sm:h-auto sm:w-auto sm:justify-start sm:bg-transparent sm:p-0">
                  <ParkingSquare className="h-4 w-4" />
                </div>
                <div className="sm:mt-2">
                  <p className="text-xs font-bold text-[#0D1E2B]">
                    Parkir Berkanopi
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#0D1E2B]/60">
                    Gratis motor &amp; mobil.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-[#0D1E2B]/8 bg-[#F3EFE8]/70 p-3.5 sm:block sm:p-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D9F2E2] text-[#1C6E4B] sm:h-auto sm:w-auto sm:justify-start sm:bg-transparent sm:p-0">
                  <Video className="h-4 w-4" />
                </div>
                <div className="sm:mt-2">
                  <p className="text-xs font-bold text-[#0D1E2B]">
                    CCTV &amp; Smart Lock
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#0D1E2B]/60">
                    Keamanan &amp; pantauan 24/7.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Kolom Kanan: Kartu Gelap Tata Tertib */}
        <section className="rounded-3xl bg-[#0D1E2B] p-5 text-white shadow-sm sm:p-6 lg:col-span-5">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D4A373] text-[#0D1E2B]">
              <Gavel className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-[#D4A373]">
                Peraturan Kost
              </p>
              <h2 className="font-serif text-lg font-bold">
                Tata Tertib Penghuni
              </h2>
            </div>
          </div>

          {tataTertibList.length === 0 ? (
            <p className="mt-4 text-xs text-slate-300">
              Belum ada catatan tata tertib dari pemilik kost.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {tataTertibList.map((aturan, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#D4A373]/20 text-[11px] font-bold text-[#D4A373]">
                    {idx + 1}
                  </span>
                  <p className="text-xs leading-relaxed text-slate-200">
                    {aturan}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}