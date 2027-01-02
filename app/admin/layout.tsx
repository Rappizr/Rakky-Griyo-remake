"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { AdminProvider, useAdmin } from "@/components/admin/AdminContext";
import { AdminSidebar } from "@/app/admin/AdminSidebar";

function AdminShell({ children }: { children: React.ReactNode }) {
  const [sidebarTerbuka, setSidebarTerbuka] = useState(false);
  const { loading, terautentikasi, pesananList, laporanList } = useAdmin();

  const jumlahVerifikasi = pesananList.filter(
    (p) => p.status === "Perlu Verifikasi"
  ).length;
  const jumlahLaporanBaru = laporanList.filter(
    (l) => l.status === "Menunggu"
  ).length;

  if (!terautentikasi && !loading) return null;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F2EC] text-xs text-[#0D1E2B]/60">
        Memuat portal admin...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#F5F2EC] text-[#0D1E2B]">
      <AdminSidebar
        terbuka={sidebarTerbuka}
        onTutup={() => setSidebarTerbuka(false)}
        jumlahVerifikasi={jumlahVerifikasi}
        jumlahLaporan={jumlahLaporanBaru}
      />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  if (pathname.startsWith("/admin/login")) {
    return <>{children}</>;
  }

  return (
    <AdminProvider>
      <AdminShell>{children}</AdminShell>
    </AdminProvider>
  );
}