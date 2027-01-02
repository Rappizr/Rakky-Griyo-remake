"use client";

import { usePathname } from "next/navigation";
import { PenghuniProvider, usePenghuni } from "@/components/penghuni/PenghuniContext";
import {
  PenghuniTopNav,
  PenghuniBottomNav,
} from "@/components/penghuni/PenghuniNav";

function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { loading, keluar } = usePenghuni();

  const judulMobile = pathname.startsWith("/penghuni/fasilitas")
    ? "Fasilitas & Tatib"
    : pathname.startsWith("/penghuni/laporan")
    ? "Laporan Kendala"
    : pathname.startsWith("/penghuni/kwitansi")
    ? "Kwitansi Pembayaran"
    : "Portal Penghuni";

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F2EC] text-xs text-[#0D1E2B]/60">
        Memuat portal penghuni...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F2EC] pb-24 text-[#0D1E2B] lg:pb-12">
      <PenghuniTopNav onKeluar={keluar} judulMobile={judulMobile} />
      {children}
      <PenghuniBottomNav />
    </div>
  );
}

export default function PenghuniLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Halaman login tidak pakai layout & context penghuni
  if (pathname.startsWith("/penghuni/login")) {
    return <>{children}</>;
  }

  return (
    <PenghuniProvider>
      <LayoutShell>{children}</LayoutShell>
    </PenghuniProvider>
  );
}