"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Plus, UserPlus, ArrowUpRight, Check } from "lucide-react";
import { AdminSidebar } from "@/app/admin/AdminSidebar";
import { supabase } from "@/lib/supabase";
import {
  FilterTab,
  Pesanan,
  StatistikDashboard,
  StatusPesanan,
} from "@/components/admin/dashboard/types";
import { DashboardStats } from "@/components/admin/dashboard/DashboardStats";
import { DashboardChart } from "@/components/admin/dashboard/DashboardChart";
import { DashboardPesananTable } from "@/components/admin/dashboard/DashboardPesananTable";

const STATS_KOSONG: StatistikDashboard = {
  totalKamar: 0,
  kamarTerisi: 0,
  kamarKosong: 0,
  pendapatanBulanIni: 0,
};

export default function AdminDashboardPage() {
  const [sidebarTerbuka, setSidebarTerbuka] = useState(false);
  const [stats, setStats] = useState<StatistikDashboard>(STATS_KOSONG);
  const [daftarPesanan, setDaftarPesanan] = useState<Pesanan[]>([]);
  const [filterTab, setFilterTab] = useState<FilterTab>("semua");
  const [loading, setLoading] = useState(true);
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

  useEffect(() => {
    const fetchDashboard = async () => {
      setLoading(true);
      try {
        const [
          { data: dataKamar, error: errKamar },
          { data: dataPesanan, error: errPesanan },
          { data: dataKeuangan, error: errKeuangan },
        ] = await Promise.all([
          supabase.from("kamar").select("id, status"),
          supabase
            .from("pesanan")
            .select("id, penghuni, telepon, nama_kamar, periode, nominal, status")
            .order("id", { ascending: false }),
          supabase
            .from("transaksi_keuangan")
            .select("nominal, jenis")
            .eq("jenis", "Pemasukan"),
        ]);

        if (errKamar || errPesanan || errKeuangan) {
          tampilkanError("Sebagian data gagal dimuat dari database.");
        }

        const totalKamar = dataKamar?.length ?? 0;
        const kamarTerisi =
          dataKamar?.filter((k) => k.status === "Terisi").length ?? 0;
        const kamarKosong = Math.max(0, totalKamar - kamarTerisi);

        const pendapatanBulanIni =
          dataKeuangan?.reduce(
            (acc, t) => acc + (Number(t.nominal) || 0),
            0
          ) ?? 0;

        setStats({
          totalKamar,
          kamarTerisi,
          kamarKosong,
          pendapatanBulanIni,
        });

        if (dataPesanan) {
          setDaftarPesanan(
            dataPesanan.map((row) => {
              const periodeStr = String(row.periode || "-");
              const statusValid: StatusPesanan =
                row.status === "Aktif"
                  ? "Aktif"
                  : row.status === "Ditolak"
                    ? "Ditolak"
                    : "Perlu Verifikasi";

              return {
                id: String(row.id),
                penghuni: String(row.penghuni || "-"),
                telepon: String(row.telepon || "-"),
                kamar: String(row.nama_kamar || "-"),
                periode: periodeStr,
                periodeSingkat: periodeStr,
                nominal: Number(row.nominal) || 0,
                bukti: statusValid === "Perlu Verifikasi",
                status: statusValid,
              };
            })
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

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

    setDaftarPesanan((prev) =>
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
    <div className="flex min-h-screen bg-[#F5F2EC] text-[#0D1E2B]">
      <AdminSidebar
        terbuka={sidebarTerbuka}
        onTutup={() => setSidebarTerbuka(false)}
        jumlahVerifikasi={pesananVerifikasi.length}
      />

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

          {loading ? (
            <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-8 text-center text-xs text-[#0D1E2B]/60">
              Memuat ringkasan dashboard...
            </div>
          ) : (
            <>
              <DashboardStats stats={stats} variant="mobile" />
              <DashboardPesananTable
                daftarPesanan={daftarPesanan}
                pesananVerifikasi={pesananVerifikasi}
                pesananTersaring={pesananTersaring}
                filterTab={filterTab}
                onFilterChange={setFilterTab}
                onUbahStatus={ubahStatus}
              />
            </>
          )}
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

        {loading ? (
          <div className="mt-6 rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-10 text-center text-xs text-[#0D1E2B]/60">
            Memuat ringkasan operasional...
          </div>
        ) : (
          <>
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
          </>
        )}
      </main>
    </div>
  );
}