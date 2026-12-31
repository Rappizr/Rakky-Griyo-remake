"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface LoginPenghuniBannerProps {
  fotoBanner?: string;
}

export function LoginPenghuniBanner({
  fotoBanner = "/images/hero/loginpeng.png",
}: LoginPenghuniBannerProps) {
  return (
    <div className="relative h-60 overflow-hidden bg-[#0D1E2B] lg:col-span-6 lg:h-auto lg:min-h-screen">
      {fotoBanner && (
        <img
          src={fotoBanner}
          alt="Kamar Rakky Griyo Asri"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D1E2B] via-[#0D1E2B]/55 to-[#0D1E2B]/30" />

      {/* Konten Banner Mobile */}
      <div className="absolute inset-0 flex flex-col justify-between p-4 lg:hidden">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0D1E2B]/75 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-xs"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Beranda
          </Link>
          <span className="rounded-full bg-[#D4A373] px-3 py-1 text-[10px] font-bold text-[#0D1E2B]">
            Portal Penghuni
          </span>
        </div>

        <div className="flex items-center gap-3 pb-1">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-md">
            <img
              src="/images/hero/Logo-Utama.png"
              alt="Logo Rakky Griyo Asri"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="leading-tight text-white">
            <p className="font-serif text-lg font-bold">Rakky Griyo Asri</p>
            <p className="text-[11px] text-slate-200">
              Tagihan, Smart Lock, &amp; Layanan Kamar
            </p>
          </div>
        </div>
      </div>

      {/* Konten Banner Desktop */}
      <div className="absolute inset-0 hidden flex-col justify-between p-10 text-white lg:flex">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-md">
            <img
              src="/images/hero/Logo-Utama.png"
              alt="Logo Rakky Griyo Asri"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <p className="font-serif text-base font-bold">Rakky Griyo Asri</p>
            <p className="text-xs text-[#D4A373]">Portal Penghuni Kost</p>
          </div>
        </div>

        <div className="max-w-md">
          <h1 className="font-serif text-4xl font-bold leading-tight">
            Kelola Tagihan, Perpanjangan, &amp; Kenyamanan Kamar Anda
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-200/90">
            Masuk untuk melihat jatuh tempo sewa, kode akses Smart Lock, riwayat
            kwitansi digital, serta kirim laporan perbaikan kamar kapan saja.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium backdrop-blur-xs">
              Perpanjang 1 Klik
            </span>
            <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium backdrop-blur-xs">
              Lapor Kendala 24/7
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}