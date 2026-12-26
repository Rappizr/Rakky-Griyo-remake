"use client";

import { useMemo, useState } from "react";
import { Plus, Pencil, Trash2, Menu } from "lucide-react";
import { AdminSidebar } from "@/app/admin/AdminSidebar";

type JenisTransaksi = "Pemasukan" | "Pengeluaran";
type FilterTab = "semua" | "Pemasukan" | "Pengeluaran";

interface Transaksi {
  id: string;
  tanggal: string;
  keterangan: string;
  jenis: JenisTransaksi;
  nominal: number;
}

const DATA_AWAL: Transaksi[] = [
  {
    id: "1",
    tanggal: "27 Nov 2026",
    keterangan: "Sewa Kamar VIP A1 — Nadia Kusuma",
    jenis: "Pemasukan",
    nominal: 2900000,
  },
  {
    id: "2",
    tanggal: "25 Nov 2026",
    keterangan: "Tagihan WiFi Fiber 100Mbps & Kebersihan",
    jenis: "Pengeluaran",
    nominal: 850000,
  },
];

function formatRupiah(nominal: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nominal);
}

export default function AdminKeuanganPage() {
  const [sidebarTerbuka, setSidebarTerbuka] = useState(false);
  const [transaksi, setTransaksi] = useState<Transaksi[]>(DATA_AWAL);
  const [filterTab, setFilterTab] = useState<FilterTab>("semua");

  const tersaring = useMemo(() => {
    if (filterTab === "semua") return transaksi;
    return transaksi.filter((t) => t.jenis === filterTab);
  }, [transaksi, filterTab]);

  const hapus = (id: string) => {
    setTransaksi((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="flex min-h-screen bg-[#F5F2EC] text-[#0D1E2B]">
      <AdminSidebar
        terbuka={sidebarTerbuka}
        onTutup={() => setSidebarTerbuka(false)}
      />

      {/* KONTEN UTAMA */}
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <button
              type="button"
              onClick={() => setSidebarTerbuka(true)}
              className="mt-1 rounded-xl border border-[#0D1E2B]/15 bg-white p-2 lg:hidden"
              aria-label="Buka menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">
                Keuangan &amp; Pembukuan Kost
              </h1>
              <p className="mt-1 text-xs text-[#0D1E2B]/65">
                Pantau pemasukan sewa, pengeluaran operasional, dan arus kas
                bulanan.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#193042]"
          >
            <Plus className="h-3.5 w-3.5" />
            Catat Transaksi
          </button>
        </div>

        {/* 3 Kartu Ringkasan Keuangan */}
        <section className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-3xl bg-[#0D1E2B] p-6 text-white shadow-sm">
            <p className="text-xs text-[#D4A373]">Total Pemasukan (Des)</p>
            <p className="mt-2 font-serif text-3xl font-bold">Rp 22.500.000</p>
            <p className="mt-2 text-[11px] text-slate-300">
              14 kamar lunas • +12% dari bulan lalu
            </p>
          </div>

          <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-6 shadow-xs">
            <p className="text-xs text-[#0D1E2B]/60">Pengeluaran Operasional</p>
            <p className="mt-2 font-serif text-3xl font-bold">Rp 2.850.000</p>
            <p className="mt-2 text-[11px] text-[#0D1E2B]/55">
              WiFi, air, kebersihan &amp; perawatan
            </p>
          </div>

          <div className="rounded-3xl border border-[#2E6F4E]/40 bg-[#FAF8F4] p-6 shadow-xs">
            <p className="text-xs font-medium text-[#2E6F4E]">
              Laba Bersih Bulan Ini
            </p>
            <p className="mt-2 font-serif text-3xl font-bold text-[#1C6E4B]">
              Rp 19.650.000
            </p>
            <p className="mt-2 text-[11px] text-[#0D1E2B]/55">
              Margin operasional sehat 87.3%
            </p>
          </div>
        </section>

        {/* Riwayat Transaksi */}
        <section className="mt-6 rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-serif text-xl font-bold">Riwayat Transaksi</h2>
            <div className="flex w-fit items-center gap-1 rounded-full bg-[#EFECE6] p-1 text-[11px] font-semibold">
              {(["semua", "Pemasukan", "Pengeluaran"] as FilterTab[]).map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilterTab(tab)}
                    className={`rounded-full px-3.5 py-1.5 transition ${
                      filterTab === tab
                        ? "bg-[#0D1E2B] text-white"
                        : "text-[#0D1E2B]/65 hover:text-[#0D1E2B]"
                    }`}
                  >
                    {tab === "semua" ? "Semua" : tab}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-160 text-left text-xs">
              <thead>
                <tr className="bg-[#ECE7DF] text-[11px] font-semibold text-[#0D1E2B]/65">
                  <th className="rounded-l-xl px-4 py-3">Tanggal</th>
                  <th className="px-4 py-3">Keterangan</th>
                  <th className="px-4 py-3">Jenis</th>
                  <th className="px-4 py-3">Nominal</th>
                  <th className="rounded-r-xl px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0D1E2B]/8">
                {tersaring.map((item) => (
                  <tr key={item.id} className="hover:bg-white/60">
                    <td className="px-4 py-3.5 text-[#0D1E2B]/65">
                      {item.tanggal}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-[#0D1E2B]">
                      {item.keterangan}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-[11px] font-semibold ${
                          item.jenis === "Pemasukan"
                            ? "bg-[#D9F2E2] text-[#1C6E4B]"
                            : "bg-[#FBEAE8] text-[#B33A3A]"
                        }`}
                      >
                        {item.jenis}
                      </span>
                    </td>
                    <td
                      className={`px-4 py-3.5 font-bold ${
                        item.jenis === "Pemasukan"
                          ? "text-[#1C6E4B]"
                          : "text-[#B33A3A]"
                      }`}
                    >
                      {item.jenis === "Pemasukan" ? "+" : "-"}
                      {formatRupiah(item.nominal)}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ECE7DF] text-[#0D1E2B] hover:bg-[#E0D9CE]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => hapus(item.id)}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FBEAE8] text-[#B33A3A] hover:bg-[#F5D6D2]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}