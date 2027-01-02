"use client";

import { useMemo, useState } from "react";
import {
  Bell,
  Wrench,
  CheckCircle2,
  Snowflake,
  Droplets,
  Lightbulb,
  X,
} from "lucide-react";
import { StatusLaporan, useAdmin } from "@/components/admin/AdminContext";

type FilterLaporan = "semua" | StatusLaporan;

function getIkonLaporan(judul: string) {
  const teks = judul.toLowerCase();
  if (teks.includes("ac") || teks.includes("dingin")) {
    return { icon: Snowflake, bg: "bg-[#F5E4D3] text-[#9A6A2C]" };
  }
  if (
    teks.includes("air") ||
    teks.includes("kran") ||
    teks.includes("shower") ||
    teks.includes("bocor")
  ) {
    return { icon: Droplets, bg: "bg-[#DDEAF6] text-[#2B5D8F]" };
  }
  if (teks.includes("lampu") || teks.includes("listrik")) {
    return { icon: Lightbulb, bg: "bg-[#D9F2E2] text-[#1C6E4B]" };
  }
  return { icon: Wrench, bg: "bg-[#EFECE6] text-[#0D1E2B]" };
}

export default function AdminLaporanPage() {
  const { laporanList, ubahStatusLaporan } = useAdmin();
  const [filterTab, setFilterTab] = useState<FilterLaporan>("semua");
  const [fotoZoom, setFotoZoom] = useState<{
    url: string;
    judul: string;
  } | null>(null);

  const jumlahMenunggu = useMemo(
    () => laporanList.filter((l) => l.status === "Menunggu").length,
    [laporanList]
  );
  const jumlahDiproses = useMemo(
    () => laporanList.filter((l) => l.status === "Diproses").length,
    [laporanList]
  );
  const jumlahSelesai = useMemo(
    () => laporanList.filter((l) => l.status === "Selesai").length,
    [laporanList]
  );

  const tersaring = useMemo(() => {
    if (filterTab === "semua") return laporanList;
    return laporanList.filter((l) => l.status === filterTab);
  }, [laporanList, filterTab]);

  return (
    <main className="min-w-0 flex-1 px-4 pb-24 pt-4 sm:px-6 lg:px-8 lg:py-8">
      {/* Header Mobile */}
      <div className="flex items-center justify-between border-b border-[#0D1E2B]/8 pb-3 lg:hidden">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F4F4F4] p-1 shadow-xs">
            <img
              src="/images/hero/Logo-Utama.png"
              alt="Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <h1 className="font-serif text-base font-bold">Laporan Penghuni</h1>
        </div>
        {jumlahMenunggu > 0 && (
          <span className="rounded-full bg-[#F8EBD8] px-3 py-1 text-[10px] font-semibold text-[#9A6A2C]">
            {jumlahMenunggu} Baru
          </span>
        )}
      </div>

      {/* Header Desktop + Tabs */}
      <div className="hidden items-center justify-between gap-4 lg:flex">
        <div>
          <h1 className="font-serif text-3xl font-bold tracking-tight">
            Laporan Kendala Penghuni
          </h1>
          <p className="mt-1 text-xs text-[#0D1E2B]/65">
            Pantau keluhan fasilitas kamar dari penghuni dan ubah status
            pengerjaan teknisi.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-full bg-[#EFECE6] p-1 text-[11px] font-semibold">
          {(
            [
              { id: "semua", label: `Semua (${laporanList.length})` },
              { id: "Menunggu", label: `Menunggu (${jumlahMenunggu})` },
              { id: "Diproses", label: `Diproses (${jumlahDiproses})` },
              { id: "Selesai", label: `Selesai (${jumlahSelesai})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterTab(tab.id)}
              className={`rounded-full px-3.5 py-1.5 transition ${
                filterTab === tab.id
                  ? "bg-[#0D1E2B] text-white"
                  : "text-[#0D1E2B]/65 hover:text-[#0D1E2B]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tabs Mobile */}
      <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1 lg:hidden">
        {(
          [
            { id: "semua", label: `Semua (${laporanList.length})` },
            { id: "Menunggu", label: `Menunggu (${jumlahMenunggu})` },
            { id: "Diproses", label: `Diproses (${jumlahDiproses})` },
            { id: "Selesai", label: `Selesai (${jumlahSelesai})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilterTab(tab.id)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition ${
              filterTab === tab.id
                ? "bg-[#0D1E2B] text-white"
                : "border border-[#0D1E2B]/10 bg-white text-[#0D1E2B]/70"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 3 Kartu Statistik Desktop */}
      <section className="mt-6 hidden grid-cols-3 gap-4 lg:grid">
        <div className="flex items-center justify-between rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs">
          <div>
            <p className="text-xs text-[#0D1E2B]/60">Laporan Masuk Baru</p>
            <p className="mt-2 font-serif text-3xl font-bold text-[#9A6A2C]">
              {jumlahMenunggu}
            </p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F8EBD8] text-[#9A6A2C]">
            <Bell className="h-5 w-5" />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs">
          <div>
            <p className="text-xs text-[#0D1E2B]/60">Sedang Dikerjakan</p>
            <p className="mt-2 font-serif text-3xl font-bold text-[#0D1E2B]">
              {jumlahDiproses}
            </p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#DDEAF6] text-[#2B5D8F]">
            <Wrench className="h-5 w-5" />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs">
          <div>
            <p className="text-xs text-[#0D1E2B]/60">Terselesaikan Bulan Ini</p>
            <p className="mt-2 font-serif text-3xl font-bold text-[#1C6E4B]">
              {jumlahSelesai}
            </p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D9F2E2] text-[#1C6E4B]">
            <CheckCircle2 className="h-5 w-5" />
          </div>
        </div>
      </section>

      {/* Daftar Laporan */}
      <section className="mt-4 space-y-3 lg:mt-6 lg:rounded-3xl lg:border lg:border-[#0D1E2B]/8 lg:bg-[#FAF8F4] lg:p-6 lg:shadow-xs">
        {tersaring.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#0D1E2B]/20 bg-[#FAF8F4] p-10 text-center text-xs text-[#0D1E2B]/60 lg:bg-[#F3EFE8]/60">
            Belum ada laporan kendala pada kategori ini.
          </div>
        ) : (
          tersaring.map((item) => {
            const { icon: Icon, bg } = getIkonLaporan(item.judul);
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-4 shadow-xs lg:flex-row lg:items-center lg:rounded-2xl lg:bg-[#F3EFE8]/70 lg:p-5 lg:shadow-none"
              >
                <div className="flex items-start gap-3.5 lg:items-center">
                  <div
                    className={`hidden h-10 w-10 shrink-0 items-center justify-center rounded-full lg:flex ${bg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wide text-[#9A6A2C]">
                        {item.kamar} • {item.penghuni}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                          item.status === "Menunggu"
                            ? "bg-[#F8EBD8] text-[#9A6A2C]"
                            : item.status === "Diproses"
                            ? "bg-[#DDEAF6] text-[#2B5D8F]"
                            : "bg-[#D9F2E2] text-[#1C6E4B]"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-bold text-[#0D1E2B]">
                      {item.judul}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#0D1E2B]/65">
                      Dilaporkan {item.tanggal}
                      {item.keterangan ? ` • ${item.keterangan}` : ""}
                    </p>
                    {item.fotoUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setFotoZoom({
                            url: item.fotoUrl!,
                            judul: item.judul,
                          })
                        }
                        className="mt-2 inline-block overflow-hidden rounded-xl border border-[#0D1E2B]/10"
                      >
                        <img
                          src={item.fotoUrl}
                          alt={item.judul}
                          className="h-20 w-28 object-cover transition hover:opacity-90"
                        />
                      </button>
                    )}
                  </div>
                </div>

<div className="flex shrink-0 items-center gap-2">
                  {item.status === "Menunggu" && (
                    <button
                      type="button"
                      onClick={() => ubahStatusLaporan(item.id, "Diproses")}
                      className="w-full rounded-full bg-[#0D1E2B] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#193042] lg:w-auto lg:py-1.5 lg:text-[11px]"
                    >
                      Mulai Proses
                    </button>
                  )}
                  {item.status === "Diproses" && (
                    <button
                      type="button"
                      onClick={() => ubahStatusLaporan(item.id, "Selesai")}
                      className="w-full rounded-full bg-[#3A6B4C] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#2E573D] lg:w-auto lg:py-1.5 lg:text-[11px]"
                    >
                      Tandai Selesai
                    </button>
                  )}
                  {item.status === "Selesai" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#D9F2E2] px-3 py-1 text-[11px] font-semibold text-[#1C6E4B]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Tuntas
                    </span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </section>

      {fotoZoom && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setFotoZoom(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-[#0D1E2B] p-2 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setFotoZoom(null)}
              aria-label="Tutup foto"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={fotoZoom.url}
              alt={fotoZoom.judul}
              className="max-h-[80vh] w-full rounded-2xl object-contain"
            />

            {fotoZoom.judul && (
              <p className="px-3 pb-2 pt-3 text-center text-xs font-medium text-white/90">
                {fotoZoom.judul}
              </p>
            )}
          </div>
        </div>
      )}
    </main>
  );
}