"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutGrid,
  BedDouble,
  Users,
  Wallet,
  Settings,
  ExternalLink,
  LogOut,
  X,
} from "lucide-react";
import { supabase } from "@/lib/supabase";

interface AdminSidebarProps {
  terbuka: boolean;
  onTutup: () => void;
  jumlahVerifikasi?: number;
}

const MENU_ADMIN = [
  { label: "Dashboard", mobileLabel: "Beranda", href: "/admin", icon: LayoutGrid },
  { label: "Kelola Kamar", mobileLabel: "Kamar", href: "/admin/kamar", icon: BedDouble },
  {
    label: "Pesanan & Penyewa",
    mobileLabel: "Pesanan",
    href: "/admin/pesanan",
    icon: Users,
    badge: true,
  },
  { label: "Keuangan", mobileLabel: "Keuangan", href: "/admin/keuangan", icon: Wallet },
  {
    label: "Pengaturan Kost",
    mobileLabel: "Setelan",
    href: "/admin/pengaturan",
    icon: Settings,
  },
];

export function AdminSidebar({
  terbuka,
  onTutup,
  jumlahVerifikasi = 2,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [terautentikasi, setTerautentikasi] = useState<boolean | null>(null);

  useEffect(() => {
    let aktif = true;

    const cekSesi = async () => {
      const { data } = await supabase.auth.getSession();
      if (!aktif) return;

      if (!data.session) {
        setTerautentikasi(false);
        router.replace("/admin/login");
      } else {
        setTerautentikasi(true);
      }
    };

    cekSesi();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!session) {
          setTerautentikasi(false);
          router.replace("/admin/login");
        } else {
          setTerautentikasi(true);
        }
      }
    );

    return () => {
      aktif = false;
      listener.subscription.unsubscribe();
    };
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  };

  // Jangan tampilkan sidebar saat sesi belum terkonfirmasi
  if (terautentikasi === false) {
    return null;
  }

  return (
    <>
      {/* Overlay Mobile (opsional jika drawer dibuka) */}
      {terbuka && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onTutup}
        />
      )}

      {/* Sidebar Desktop */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col justify-between overflow-y-auto bg-[#0D1E2B] px-4 py-5 text-white transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          terbuka ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Atas: Logo & Menu */}
        <div>
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F4F4F4] p-1 shadow-sm">
                <img
                  src="/images/hero/Logo-Utama.png"
                  alt="Logo Rakky Griyo Asri"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="leading-tight">
                <p className="font-serif text-sm font-bold text-white">
                  Rakky Griyo Asri
                </p>
                <p className="text-[11px] text-slate-400">
                  Owner Luxury Portal
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onTutup}
              className="rounded-lg p-1 text-slate-400 hover:bg-white/10 lg:hidden"
              aria-label="Tutup menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="mt-6 space-y-1.5 text-xs font-medium">
            {MENU_ADMIN.map((item) => {
              const Icon = item.icon;
              const aktif =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onTutup}
                  className={`flex items-center justify-between rounded-full px-4 py-2.5 transition ${
                    aktif
                      ? "bg-[#D4A373] font-semibold text-[#0D1E2B] shadow-xs"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </span>

                  {item.badge && jumlahVerifikasi > 0 && (
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${
                        aktif
                          ? "bg-[#0D1E2B] text-white"
                          : "bg-[#D4A373] text-[#0D1E2B]"
                      }`}
                    >
                      {jumlahVerifikasi}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bawah: Link Website Publik, Logout & Profil */}
        <div className="mt-6 space-y-3">
          <Link
            href="/"
            className="flex items-center justify-between rounded-full border border-white/20 px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:bg-white/10"
          >
            <span>Buka Website Publik</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#D4A373]" />
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-between rounded-full border border-red-400/30 px-4 py-2.5 text-xs font-medium text-red-200 transition hover:bg-red-500/15"
          >
            <span>Keluar</span>
            <LogOut className="h-3.5 w-3.5" />
          </button>

          <div className="flex items-center gap-3 border-t border-white/10 px-2 pt-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D4A373] text-xs font-bold text-[#0D1E2B]">
              HR
            </div>
            <div className="leading-tight">
              <p className="text-xs font-semibold text-white">Hendra Rakky</p>
              <p className="text-[11px] text-slate-400">Pemilik Kost</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Bottom Navigation Bar (Otomatis Muncul di Semua Halaman Admin Mobile) */}
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-[#0D1E2B]/10 bg-[#FAF8F4]/95 px-2 py-2.5 backdrop-blur-xs lg:hidden">
        {MENU_ADMIN.map((item) => {
          const Icon = item.icon;
          const aktif =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex flex-col items-center gap-1 text-[10px] transition ${
                aktif
                  ? "font-bold text-[#0D1E2B]"
                  : "font-medium text-[#0D1E2B]/55"
              }`}
            >
              <Icon className="h-4.5 w-4.5" />
              <span>{item.mobileLabel}</span>
              {item.badge && jumlahVerifikasi > 0 && (
                <span className="absolute right-3.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#D4A373] text-[9px] font-bold text-[#0D1E2B]">
                  {jumlahVerifikasi}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </>
  );
}