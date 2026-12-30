"use client";

import Image from "next/image";
import { Search, Calendar } from "lucide-react";
import { PengaturanBeranda } from "./types";

interface HeroSectionProps {
  pengaturan: PengaturanBeranda;
  jumlahTersedia: number;
  durasiSewa: string;
  skemaSewa: "Kost" | "Kontrak";
  onChangeDurasi: (durasi: string) => void;
  onChangeSkema: (skema: "Kost" | "Kontrak") => void;
}

export function HeroSection({
  pengaturan,
  jumlahTersedia,
  durasiSewa,
  skemaSewa,
  onChangeDurasi,
  onChangeSkema,
}: HeroSectionProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8">
      <div className="relative overflow-hidden rounded-2xl bg-[#0D1E2B] text-white shadow-xl sm:rounded-3xl">
        <Image
          src="/images/hero/Hero1.png"
          alt={pengaturan.namaProperti || "Rakky Griyo Asri"}
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#0D1E2B]/90 via-[#0D1E2B]/70 to-[#0D1E2B]/30" />

        <div className="relative z-10 flex min-h-96 flex-col justify-between p-5 sm:min-h-105 sm:p-10 lg:p-14">
          {/* Lencana Atas */}
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-medium backdrop-blur sm:px-3.5 sm:text-[11px]">
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
              {jumlahTersedia} Unit Tersedia
              {pengaturan.alamat ? ` • ${pengaturan.alamat}` : ""}
            </span>
          </div>

          {/* Teks Utama Hero */}
          <div className="mt-8 flex flex-col gap-5 sm:mt-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E9B97C] sm:text-[11px]">
                01 / {pengaturan.namaProperti || "Boutique Kost & Residence"}
              </p>
              <h1 className="mt-2.5 text-3xl font-bold leading-tight tracking-tight sm:mt-3 sm:text-5xl">
                {pengaturan.judulHero || "Hunian Eksklusif, Nyaman & Asri"}
              </h1>
              <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:mt-4 sm:text-sm">
                {pengaturan.subjudulHero ||
                  "Reservasi transparan langsung dari pemilik."}
              </p>
            </div>
            <a
              href="#koleksi-kamar"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-medium transition hover:bg-white/20 sm:px-5 sm:py-2.5"
            >
              Jelajahi Pilihan Rumah ↓
            </a>
          </div>

          {/* Bilah Pencarian & Filter Cepat */}
          <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-[#0A1721]/90 p-3 backdrop-blur sm:mt-8 md:grid-cols-12 md:items-center">
            <div className="flex items-center gap-2.5 rounded-xl bg-white/5 px-3.5 py-2.5 md:col-span-3">
              <Calendar className="h-4 w-4 shrink-0 text-[#E9B97C]" />
              <div>
                <p className="text-[10px] text-slate-400">Tanggal Check-in</p>
                <p className="text-xs font-medium">Pilih saat booking</p>
              </div>
            </div>

            <div className="px-1 md:col-span-4 md:px-2">
              <p className="mb-1.5 text-[10px] text-slate-400">Durasi Sewa</p>
              <div className="grid grid-cols-4 gap-1.5 sm:flex sm:flex-wrap">
                {["1 Bln", "3 Bln", "6 Bln", "1 Thn"].map((pilihanDurasi) => (
                  <button
                    key={pilihanDurasi}
                    type="button"
                    onClick={() => {
                      onChangeDurasi(pilihanDurasi);
                      onChangeSkema(
                        pilihanDurasi === "1 Thn" ? "Kontrak" : "Kost"
                      );
                    }}
                    className={`rounded-full px-2 py-1.5 text-[11px] font-medium transition sm:px-3 sm:py-1 ${
                      durasiSewa === pilihanDurasi
                        ? "bg-[#E9B97C] text-[#0D1E2B]"
                        : "bg-white/5 text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    {pilihanDurasi}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-white/5 px-3.5 py-2 md:col-span-3">
              <p className="text-[10px] text-slate-400">Skema Sewa</p>
              <select
                value={skemaSewa}
                onChange={(e) =>
                  onChangeSkema(e.target.value as "Kost" | "Kontrak")
                }
                className="w-full bg-transparent text-xs font-medium text-white outline-none"
              >
                <option value="Kost" className="text-black">
                  Kost (Bulanan)
                </option>
                <option value="Kontrak" className="text-black">
                  Kontrak (Tahunan)
                </option>
              </select>
            </div>

            <div className="md:col-span-2">
              <a
                href="#koleksi-kamar"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E9B97C] px-4 py-3 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#dfb070]"
              >
                <Search className="h-3.5 w-3.5" />
                Cek Unit
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}