"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Building2,
  Wrench,
  ReceiptText,
  MessageCircle,
  LogOut,
} from "lucide-react";

interface PenghuniNavProps {
  onKeluar: () => void;
  judulMobile?: string;
  aksiMobile?: React.ReactNode;
}

const MENU_PENGHUNI = [
  { label: "Dashboard", labelMobile: "Dashboard", href: "/penghuni", icon: Home, exact: true },
  { label: "Fasilitas & Tatib", labelMobile: "Fasilitas", href: "/penghuni/fasilitas", icon: Building2 },
  { label: "Laporan", labelMobile: "Laporan", href: "/penghuni/laporan", icon: Wrench },
  { label: "Kwitansi", labelMobile: "Kwitansi", href: "/penghuni/kwitansi", icon: ReceiptText },
];

export function PenghuniTopNav({
  onKeluar,
  judulMobile = "Portal Penghuni",
  aksiMobile,
}: PenghuniNavProps) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-[#0D1E2B]/8 bg-[#FAF8F4]/95 px-4 py-3 backdrop-blur-xs lg:px-8 lg:py-3.5">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        {/* Kiri: Logo & Judul */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-xs">
            <img
              src="/images/hero/Logo-Utama.png"
              alt="Logo Rakky Griyo Asri"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <p className="font-serif text-sm font-bold text-[#0D1E2B] lg:hidden">
              {judulMobile}
            </p>
            <p className="hidden font-serif text-base font-bold text-[#0D1E2B] lg:block">
              Portal Penghuni
            </p>
            <p className="hidden text-[11px] font-medium text-[#9A6A2C] lg:block">
              Rakky Griyo Asri • Kutorejo
            </p>
          </div>
        </div>

        {/* Tengah: Pill Menu Navigasi (Khusus Desktop) */}
        <nav className="hidden items-center gap-1 rounded-full border border-[#0D1E2B]/10 bg-[#EFECE6] p-1 lg:flex">
          {MENU_PENGHUNI.map((item) => {
            const aktif = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                  aktif
                    ? "bg-[#0D1E2B] text-white shadow-xs"
                    : "text-[#0D1E2B]/70 hover:text-[#0D1E2B]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Kanan: Aksi Desktop */}
        <div className="hidden items-center gap-2 lg:flex">
          <a
            href="https://wa.me/628883199088"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#2E6F4E] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#24593E]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Pemilik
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

        {/* Kanan: Aksi Mobile */}
        <div className="lg:hidden">
          {aksiMobile ? (
            aksiMobile
          ) : (
            <button
              type="button"
              onClick={onKeluar}
              className="rounded-full bg-[#EFECE6] px-3.5 py-1.5 text-[11px] font-semibold text-[#0D1E2B]"
            >
              Keluar
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export function PenghuniBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-[#0D1E2B]/10 bg-[#FAF8F4]/95 px-2 py-2.5 backdrop-blur-xs lg:hidden">
      {MENU_PENGHUNI.map((item) => {
        const Icon = item.icon;
        const aktif = item.exact
          ? pathname === item.href
          : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1 text-[10px] ${
              aktif
                ? "font-bold text-[#0D1E2B]"
                : "font-medium text-[#0D1E2B]/55"
            }`}
          >
            <Icon className="h-4.5 w-4.5" />
            {item.labelMobile}
          </Link>
        );
      })}
    </nav>
  );
}