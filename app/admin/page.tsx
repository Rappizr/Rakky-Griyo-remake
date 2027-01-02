"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, UserPlus, ArrowUpRight, Check } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAdmin } from "@/components/admin/AdminContext";
import {
  FilterTab,
  Pesanan,
  StatistikDashboard,
  StatusPesanan,
} from "@/components/admin/dashboard/types";
import { DashboardStats } from "@/components/admin/dashboard/DashboardStats";
import { DashboardChart } from "@/components/admin/dashboard/DashboardChart";
import { DashboardPesananTable } from "@/components/admin/dashboard/DashboardPesananTable";

export default function AdminDashboardPage() {
  const { kamarList, pesananList, setPesananList, transaksiList } = useAdmin();
  const [filterTab, setFilterTab] = useState<FilterTab>("semua");
  const [pesanNotif, setPesanNotif] = useState("");
  const [pesanError, setPesanError] = useState("");

  const tampilkanNotif = (teks: string) => {
    setPesanError("");
    setPesanNotif(teks);
    setTimeout(() => setPesanNotif(""), 2500);
  };

  const tampilkanError = (teks: string) => {
    setPesanNotif("");
    setPesanError(teks);
    setTimeout(() => setPesanError(""), 3500);
  };

  const stats: StatistikDashboard = useMemo(() => {
    const totalKamar = kamarList.length;
    const kamarTerisi = kamarList.filter((k) => k.status === "Terisi").length;
    const kamarKosong = Math.max(0, totalKamar - kamarTerisi);
    const pendapatanBulanIni = transaksiList
      .filter((t) => t.jenis === "Pemasukan")
      .reduce((acc, t) => acc + (Number(t.nominal) || 0), 0);

    return {
      totalKamar,
      kamarTerisi,
      kamarKosong,
      pendapatanBulanIni,
    };
  }, [kamarList, transaksiList]);

  const daftarPesanan: Pesanan[] = useMemo(
    () =>
      pesananList.map((row) => ({
        id: row.id,
        penghuni: row.penghuni,
        telepon: row.telepon,
        kamar: row.kamar,
        periode: row.periode,
        periodeSingkat: row.periode,
        nominal: row.nominal,
        bukti: row.status === "Perlu Verifikasi",
        status: row.status,
      })),
    [pesananList]
  );

  const pesananVerifikasi = useMemo(
    () => daftarPesanan.filter((p) => p.status === "Perlu Verifikasi"),
    [daftarPesanan]
  );

  const pesananTersaring = useMemo(() => {
    if (filterTab === "verifikasi") {
      return daftarPesanan.filter((p) => p.status === "Perlu Verifikasi");
    }
    if (filterTab === "aktif") {
      return daftarPesanan.filter((p) => p.status === "Aktif");
    }
    return daftarPesanan;
  }, [daftarPesanan, filterTab]);

  const ubahStatus = async (id: string, statusBaru: StatusPesanan) => {
    const { error } = await supabase
      .from("pesanan")
      .update({ status: statusBaru })
      .eq("id", id);

    if (error) {
      tampilkanError("Gagal memperbarui status pesanan di database.");
      return;
    }

    setPesananList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: statusBaru } : item
      )
    );
    tampilkanNotif(
      statusBaru === "Aktif"
        ? "Pesanan berhasil diterima & diaktifkan."
        : "Pesanan telah ditolak."
    );
  };

  return (
    <>
      {/* ==================== TAMPILAN MOBILE (< lg) ==================== */}
      <div className="flex min-h-screen w-full flex-col pb-24 lg:hidden">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#0D1E2B]/8 bg-[#FAF8F4]/95 px-4 py-3 backdrop-blur-xs">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F4F4F4] p-1 shadow-xs">
              <img
                src="/images/hero/Logo-Utama.png"
                alt="Logo Rakky Griyo Asri"
                className="h-full w-full object-contain"
              />
            </div>
            <p className="font-serif text-sm font-bold tracking-tight text-[#0D1E2B]">
              Admin Command Center
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-1 rounded-full bg-[#EFECE6] px-3 py-1.5 text-[11px] font-semibold text-[#0D1E2B]"
          >
            Website
            <ArrowUpRight className="h-3 w-3" />
          </Link>
        </header>

        <div className="flex-1 px-4 pt-4">
          {pesanNotif && (
            <div className="mb-3 inline-flex items-center gap-2 rounded-2xl bg-[#D9F2E2] px-4 py-2.5 text-xs font-semibold text-[#1C6E4B]">
              <Check className="h-4 w-4" />
              {pesanNotif}
            </div>
          )}

          {pesanError && (
            <div className="mb-3 rounded-2xl bg-[#FBEAE8] px-4 py-2.5 text-xs font-semibold text-[#B33A3A]">
              {pesanError}
            </div>
          )}

          <DashboardStats stats={stats} variant="mobile" />
          <DashboardPesananTable
            daftarPesanan={daftarPesanan}
            pesananVerifikasi={pesananVerifikasi}
            pesananTersaring={pesananTersaring}
            filterTab={filterTab}
            onFilterChange={setFilterTab}
            onUbahStatus={ubahStatus}
          />
        </div>
      </div>

      {/* ==================== TAMPILAN DESKTOP (lg:) ==================== */}
      <main className="hidden min-w-0 flex-1 px-8 py-8 lg:block">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-bold tracking-tight">
              Ringkasan Operasional Kost
            </h1>
            <p className="mt-1 text-xs text-[#0D1E2B]/65">
              Pembaruan langsung hunian &amp; verifikasi pesanan masuk hari ini.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/admin/pesanan"
              className="inline-flex items-center gap-2 rounded-full bg-[#D4A373] px-4 py-2.5 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#c69362]"
            >
              <UserPlus className="h-3.5 w-3.5" />
              Catat Pesanan
            </Link>
            <Link
              href="/admin/kamar"
              className="inline-flex items-center gap-2 rounded-full bg-[#0D1E2B] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#193042]"
            >
              <Plus className="h-3.5 w-3.5" />
              Tambah Kamar Baru
            </Link>
          </div>
        </div>

        {pesanNotif && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-[#D9F2E2] px-4 py-2.5 text-xs font-semibold text-[#1C6E4B]">
            <Check className="h-4 w-4" />
            {pesanNotif}
          </div>
        )}

        {pesanError && (
          <div className="mt-4 rounded-2xl bg-[#FBEAE8] px-4 py-2.5 text-xs font-semibold text-[#B33A3A]">
            {pesanError}
          </div>
        )}

        <DashboardStats stats={stats} variant="desktop" />
        <DashboardChart />
        <DashboardPesananTable
          daftarPesanan={daftarPesanan}
          pesananVerifikasi={pesananVerifikasi}
          pesananTersaring={pesananTersaring}
          filterTab={filterTab}
          onFilterChange={setFilterTab}
          onUbahStatus={ubahStatus}
        />
      </main>
    </>
  );
}