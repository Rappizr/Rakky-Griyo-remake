"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Home,
  BedDouble,
  ReceiptText,
  MessageCircle,
  UserRound,
} from "lucide-react";
import { supabase } from "@/lib/supabase";

const TAUTAN_NAVIGASI = [
  { label: "Beranda", href: "/" },
  {
    label: "Eksplor Kamar",
    href: "/#koleksi-kamar",
    sectionId: "koleksi-kamar",
  },
  {
    label: "Denah & Fasilitas",
    href: "/#denah-fasilitas",
    sectionId: "denah-fasilitas",
  },
  { label: "FAQ", href: "/#faq", sectionId: "faq" },
  { label: "Cek Pesanan", href: "/cek-pesanan" },
];

function formatNomorWa(telepon: string) {
  const digits = telepon.replace(/\D/g, "");
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  return digits;
}

export function Navbar() {
  const pathname = usePathname();
  const [activeHash, setActiveHash] = useState<string>("");
  const [whatsappPemilik, setWhatsappPemilik] = useState<string>("");
  const [sudahLogin, setSudahLogin] = useState<boolean>(false);

  useEffect(() => {
    const cekSesi = () => {
      try {
        const raw =
          localStorage.getItem("penghuni_session") ||
          sessionStorage.getItem("penghuni_session");
        setSudahLogin(Boolean(raw));
      } catch {
        setSudahLogin(false);
      }
    };
    cekSesi();
  }, [pathname]);

  useEffect(() => {
    const fetchWhatsapp = async () => {
      const { data } = await supabase
        .from("pengaturan")
        .select("whatsapp")
        .limit(1)
        .maybeSingle();

      if (data?.whatsapp) {
        setWhatsappPemilik(formatNomorWa(data.whatsapp));
      }
    };
    fetchWhatsapp();
  }, []);

  // Sembunyikan Navbar di halaman checkout & seluruh portal penghuni (login + dashboard)
  if (pathname.startsWith("/checkout") || pathname.startsWith("/penghuni")) {
    return null;
  }

  const scrollKeSection = (sectionId?: string) => {
    setActiveHash(sectionId ?? "");
    if (sectionId) {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const isAktif = (href: string, sectionId?: string) => {
    if (href === "/cek-pesanan") return pathname.startsWith("/cek-pesanan");
    if (sectionId === "koleksi-kamar" && pathname.startsWith("/kamar"))
      return true;
    if (sectionId) return pathname === "/" && activeHash === sectionId;
    return pathname === "/" && !activeHash;
  };

  const linkWa = whatsappPemilik ? `https://wa.me/${whatsappPemilik}` : "#";
  const hrefAkun = sudahLogin ? "/penghuni" : "/penghuni/login";

  return (
    <>
      <div className="sticky top-0 z-50 hidden w-full bg-[#F7F3EC]/85 px-3 pb-2 pt-3 backdrop-blur-md sm:px-6 sm:pb-3 sm:pt-4 md:block lg:px-8">
        <header className="mx-auto flex h-14 max-w-7xl items-center justify-between rounded-full border border-white/10 bg-[#2C363F]/95 px-3 shadow-lg backdrop-blur-md sm:h-16 sm:px-5">
          {/* Identitas Brand */}
          <Link
            href="/"
            onClick={() => setActiveHash("")}
            className="flex min-w-0 items-center gap-2.5 sm:gap-3"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-sm sm:h-10 sm:w-10">
              <Image
                src="/images/hero/Logo-Utama.png"
                alt="Logo Rakky Griyo Asri"
                width={40}
                height={40}
                className="h-full w-full object-contain p-1"
                priority
              />
            </div>
            <div className="truncate leading-tight">
              <p className="truncate text-xs font-semibold text-white sm:text-sm">
                Rakky Griyo Asri
              </p>
              <p className="truncate text-[10px] text-[#E9B97C] sm:text-[11px]">
                Boutique Kost &amp; Residence
              </p>
            </div>
          </Link>

          {/* Menu Navigasi Tengah (Desktop) */}
          <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 md:flex">
            {TAUTAN_NAVIGASI.map((tautan) => {
              const aktif = isAktif(tautan.href, tautan.sectionId);
              const className = `rounded-full px-4 py-1.5 text-xs font-medium ${
                aktif
                  ? "bg-[#E9B97C] text-[#0D1E2B]"
                  : "text-slate-200 hover:text-white"
              }`;

              if (pathname === "/" && tautan.href !== "/cek-pesanan") {
                return (
                  <button
                    key={tautan.label}
                    type="button"
                    onClick={() => scrollKeSection(tautan.sectionId)}
                    className={className}
                  >
                    {tautan.label}
                  </button>
                );
              }

              return (
                <Link
                  key={tautan.label}
                  href={tautan.href}
                  className={className}
                >
                  {tautan.label}
                </Link>
              );
            })}
          </nav>

          {/* Tombol Masuk Penghuni / Dashboard + CTA WA */}
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href={hrefAkun}
              className="hidden items-center gap-1.5 rounded-full border border-white/25 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/10 sm:inline-flex"
            >
              <UserRound className="h-3.5 w-3.5" />
              {sudahLogin ? "Dashboard" : "Masuk"}
            </Link>

            {whatsappPemilik && (
              <a
                href={linkWa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#2E6F4E] px-3.5 py-2 text-[11px] font-semibold text-white transition hover:bg-[#24593E] sm:gap-2 sm:px-4 sm:text-xs"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                <span className="sm:hidden">Tanya</span>
                <span className="hidden sm:inline">Tanya Pemilik</span>
              </a>
            )}
          </div>
        </header>
      </div>

      {/* Bottom Navigation Bar (Khusus Mobile) */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/95 px-2 py-2 backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
          <Link
            href="/"
            onClick={() => setActiveHash("")}
            className={`flex flex-col items-center gap-0.5 text-[10px] ${
              pathname === "/" && !activeHash
                ? "font-semibold text-[#0D1E2B]"
                : "font-medium text-slate-500"
            }`}
          >
            <Home className="h-4 w-4" />
            Beranda
          </Link>
          <Link
            href="/#koleksi-kamar"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                scrollKeSection("koleksi-kamar");
              }
            }}
            className={`flex flex-col items-center gap-0.5 text-[10px] ${
              pathname.startsWith("/kamar") ||
              (pathname === "/" && activeHash === "koleksi-kamar")
                ? "font-semibold text-[#0D1E2B]"
                : "font-medium text-slate-500"
            }`}
          >
            <BedDouble className="h-4 w-4" />
            Kamar
          </Link>
          <Link
            href="/cek-pesanan"
            className={`flex flex-col items-center gap-0.5 text-[10px] ${
              pathname.startsWith("/cek-pesanan")
                ? "font-semibold text-[#0D1E2B]"
                : "font-medium text-slate-500"
            }`}
          >
            <ReceiptText className="h-4 w-4" />
            Pesanan
          </Link>
          {whatsappPemilik ? (
            <a
              href={linkWa}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-0.5 text-[10px] font-medium text-[#1C6E4B]"
            >
              <MessageCircle className="h-4 w-4" />
              Chat
            </a>
          ) : (
            <Link
              href="/cek-pesanan"
              className="flex flex-col items-center gap-0.5 text-[10px] font-medium text-slate-400"
            >
              <MessageCircle className="h-4 w-4" />
              Chat
            </Link>
          )}
          <Link
            href={hrefAkun}
            className={`flex flex-col items-center gap-0.5 text-[10px] ${
              pathname.startsWith("/penghuni")
                ? "font-semibold text-[#0D1E2B]"
                : "font-medium text-slate-500"
            }`}
          >
            <UserRound className="h-4 w-4" />
            {sudahLogin ? "Dashboard" : "Akun"}
          </Link>
        </div>
      </nav>
    </>
  );
}