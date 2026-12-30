"use client";

import Link from "next/link";
import { Home, ReceiptText, Compass, MessageCircle, LogOut } from "lucide-react";

interface PenghuniNavProps {
  onKeluar: () => void;
}

export function PenghuniHeader({ onKeluar }: PenghuniNavProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#0D1E2B]/8 bg-[#FAF8F4]/95 px-4 py-3 backdrop-blur-xs lg:px-8 lg:py-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-xs">
            <img
              src="/images/hero/Logo-Utama.png"
              alt="Logo Rakky Griyo Asri"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <p className="font-serif text-sm font-bold lg:text-base">
              Portal Penghuni
            </p>
            <p className="hidden text-[11px] text-[#9A6A2C] lg:block">
              Rakky Griyo Asri • Kutorejo
            </p>
          </div>
        </div>

        {/* Desktop */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href="/"
            className="rounded-full border border-[#0D1E2B]/15 bg-white px-4 py-2 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#EFECE6]"
          >
            Beranda Kost
          </Link>
          <a
            href="https://wa.me/628883199088"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#2E6F4E] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#24593E]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Hubungi Pemilik
          </a>
          <button
            type="button"
            onClick={onKeluar}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#EFECE6] px-4 py-2 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#E2DCD2]"
          >
            <LogOut className="h-3.5 w-3.5" />
            Keluar
          </button>
        </div>

        {/* Mobile */}
        <button
          type="button"
          onClick={onKeluar}
          className="rounded-full bg-[#EFECE6] px-3.5 py-1.5 text-[11px] font-semibold text-[#0D1E2B] lg:hidden"
        >
          Keluar
        </button>
      </div>
    </header>
  );
}

export function PenghuniBottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-[#0D1E2B]/10 bg-[#FAF8F4]/95 px-2 py-2.5 backdrop-blur-xs lg:hidden">
      <Link
        href="/penghuni"
        className="flex flex-col items-center gap-1 text-[10px] font-bold text-[#0D1E2B]"
      >
        <Home className="h-4.5 w-4.5" />
        Kamarku
      </Link>
      <Link
        href="/cek-pesanan"
        className="flex flex-col items-center gap-1 text-[10px] font-medium text-[#0D1E2B]/55"
      >
        <ReceiptText className="h-4.5 w-4.5" />
        Kwitansi
      </Link>
      <Link
        href="/"
        className="flex flex-col items-center gap-1 text-[10px] font-medium text-[#0D1E2B]/55"
      >
        <Compass className="h-4.5 w-4.5" />
        Beranda
      </Link>
      <a
        href="https://wa.me/628883199088"
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 text-[10px] font-medium text-[#2E6F4E]"
      >
        <MessageCircle className="h-4.5 w-4.5" />
        Pemilik
      </a>
    </nav>
  );
}