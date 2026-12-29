"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Building2,
  DoorOpen,
  Plus,
  UserPlus,
  ReceiptText,
  ArrowUpRight,
} from "lucide-react";
import { AdminSidebar } from "@/app/admin/AdminSidebar";

type StatusPesanan = "Perlu Verifikasi" | "Aktif" | "Ditolak";
type FilterTab = "semua" | "verifikasi" | "aktif";

interface Pesanan {
  id: string;
  penghuni: string;
  telepon: string;
  kamar: string;
  periode: string;
  periodeSingkat: string;
  nominal: number;
  bukti: boolean;
  status: StatusPesanan;
}

const DATA_AWAL_PESANAN: Pesanan[] = [
  {
    id: "1",
    penghuni: "Nadia Kusuma",
    telepon: "0813-9876-5432",
    kamar: "VIP Suite A1",
    periode: "01 Des 2026 – 01 Jan 2027",
    periodeSingkat: "01 Des – 01 Jan",
    nominal: 2900000,
    bukti: true,
    status: "Perlu Verifikasi",
  },
  {
    id: "2",
    penghuni: "Bagas Setiawan",
    telepon: "0812-2233-4455",
    kamar: "Deluxe B3",
    periode: "05 Des 2026 – 05 Mar 2027",
    periodeSingkat: "05 Des – 05 Mar",
    nominal: 5772500,
    bukti: true,
    status: "Perlu Verifikasi",
  },
  {
    id: "3",
    penghuni: "Siti Rahma",
    telepon: "0856-7788-9900",
    kamar: "Standar C2",
    periode: "10 Nov 2026 – 10 Mar 2027",
    periodeSingkat: "10 Nov – 10 Mar",
    nominal: 1450000,
    bukti: false,
    status: "Aktif",
  },
];

function formatRupiah(nominal: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nominal);
}

export default function AdminDashboardPage() {
  const [sidebarTerbuka, setSidebarTerbuka] = useState(false);
  const [daftarPesanan, setDaftarPesanan] =
    useState<Pesanan[]>(DATA_AWAL_PESANAN);
  const [filterTab, setFilterTab] = useState<FilterTab>("semua");

  const pesananVerifikasi = useMemo(
    () => daftarPesanan.filter((p) => p.status === "Perlu Verifikasi"),
    [daftarPesanan]
  );

  const jumlahVerifikasi = pesananVerifikasi.length;

  const pesananTersaring = useMemo(() => {
    if (filterTab === "verifikasi") {
      return daftarPesanan.filter((p) => p.status === "Perlu Verifikasi");
    }
    if (filterTab === "aktif") {
      return daftarPesanan.filter((p) => p.status === "Aktif");
    }
    return daftarPesanan;
  }, [daftarPesanan, filterTab]);

  const ubahStatus = (id: string, statusBaru: StatusPesanan) => {
    setDaftarPesanan((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: statusBaru } : item
      )
    );
  };

  return (
    <div className="flex min-h-screen bg-[#F5F2EC] text-[#0D1E2B]">
      <AdminSidebar
        terbuka={sidebarTerbuka}
        onTutup={() => setSidebarTerbuka(false)}
        jumlahVerifikasi={jumlahVerifikasi}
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
          <section className="grid grid-cols-2 gap-3">
            <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-4 shadow-xs">
              <p className="text-[11px] text-[#0D1E2B]/65">Total Kamar</p>
              <p className="mt-1 font-serif text-2xl font-bold">16</p>
            </div>

            <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-4 shadow-xs">
              <p className="text-[11px] text-[#0D1E2B]/65">Hunian</p>
              <p className="mt-1 font-serif text-2xl font-bold text-[#2E6F4E]">
                87.5%
              </p>
            </div>

            <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-4 shadow-xs">
              <p className="text-[11px] text-[#0D1E2B]/65">Kamar Kosong</p>
              <p className="mt-1 font-serif text-2xl font-bold">2 Unit</p>
            </div>

            <div className="rounded-3xl bg-[#0D1E2B] p-4 text-white shadow-sm">
              <p className="text-[11px] text-[#D4A373]">Pendapatan (+12%)</p>
              <p className="mt-1 font-serif text-xl font-bold">Rp 22,5 Jt</p>
            </div>
          </section>

          <section className="mt-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-lg font-bold">
                Perlu Verifikasi ({jumlahVerifikasi})
              </h2>
              <span className="text-xs font-medium text-[#9A6A2C]">
                {jumlahVerifikasi > 0 ? "Menunggu" : "Selesai"}
              </span>
            </div>

            <div className="mt-3 space-y-3">
              {pesananVerifikasi.length === 0 ? (
                <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-6 text-center text-xs text-[#0D1E2B]/60">
                  Semua pesanan sudah diverifikasi.
                </div>
              ) : (
                pesananVerifikasi.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-4 shadow-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-[#0D1E2B]">
                          {item.penghuni}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#0D1E2B]/60">
                          {item.kamar} • {item.periodeSingkat}
                        </p>
                      </div>
                      <p className="text-sm font-bold text-[#0D1E2B]">
                        {formatRupiah(item.nominal)}
                      </p>
                    </div>

                    <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => ubahStatus(item.id, "Aktif")}
                        className="rounded-full bg-[#3A6B4C] py-2 text-xs font-semibold text-white"
                      >
                        Terima
                      </button>
                      <button
                        type="button"
                        onClick={() => ubahStatus(item.id, "Ditolak")}
                        className="rounded-full bg-[#FBEAE8] py-2 text-xs font-semibold text-[#B33A3A]"
                      >
                        Tolak
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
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

        <section className="mt-6 grid grid-cols-4 gap-4">
          <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs text-[#0D1E2B]/60">
              <span>Total Kamar</span>
              <Building2 className="h-4.5 w-4.5 text-[#0D1E2B]" />
            </div>
            <p className="mt-3 font-serif text-3xl font-bold">16</p>
            <p className="mt-2 text-[11px] text-[#0D1E2B]/55">
              8 Lantai 1 • 8 Lantai 2
            </p>
          </div>

          <div className="flex items-center justify-between rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs">
            <div>
              <p className="text-xs text-[#0D1E2B]/60">Tingkat Hunian</p>
              <p className="mt-3 font-serif text-3xl font-bold">87.5%</p>
              <p className="mt-2 text-[11px] font-medium text-[#2E6F4E]">
                14 dari 16 terisi
              </p>
            </div>
            <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="26" fill="none" stroke="#EAE5DC" strokeWidth="6" />
              <circle
                cx="32"
                cy="32"
                r="26"
                fill="none"
                stroke="#2E6F4E"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 26 * 0.875} ${2 * Math.PI * 26}`}
              />
            </svg>
          </div>

          <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs text-[#0D1E2B]/60">
              <span>Kamar Kosong</span>
              <DoorOpen className="h-4.5 w-4.5 text-[#2E6F4E]" />
            </div>
            <p className="mt-3 font-serif text-3xl font-bold">2</p>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-[11px] text-[#0D1E2B]/55">
                VIP A1 &amp; Deluxe B3
              </span>
              <Link
                href="/admin/kamar"
                className="rounded-full bg-[#EAE5DC] px-3 py-1 text-[10px] font-semibold text-[#0D1E2B] hover:bg-[#DDD5C8]"
              >
                Kelola
              </Link>
            </div>
          </div>

          <div className="rounded-3xl bg-[#0D1E2B] p-5 text-white shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#D4A373]">Pendapatan Bulan Ini</span>
              <span className="rounded-full bg-[#2E6F4E]/40 px-2.5 py-0.5 text-[10px] font-semibold text-[#7CE0A8]">
                +12%
              </span>
            </div>
            <p className="mt-3 font-serif text-[26px] font-bold">Rp 22.500.000</p>
            <p className="mt-2 text-[11px] text-slate-300">
              Target bulanan tercapai 96%
            </p>
          </div>
        </section>

        <section className="mt-6 rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-6 shadow-xs">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-[#9A6A2C]">
                Analitik Properti
              </p>
              <h2 className="mt-1 font-serif text-xl font-bold">
                Tren Pendapatan &amp; Okupansi (6 Bulan)
              </h2>
            </div>
            <div className="flex items-center gap-4 text-[11px] font-medium text-[#0D1E2B]/70">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#D4A373]" />
                Pendapatan (Jt)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2E6F4E]" />
                Okupansi (%)
              </span>
            </div>
          </div>

          <div className="mt-5 w-full overflow-x-auto">
            <svg viewBox="0 0 800 200" className="h-48 w-full min-w-135" preserveAspectRatio="none">
              <defs>
                <linearGradient id="gradPendapatan" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#D4A373" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#D4A373" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              {[40, 85, 130, 175].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="800"
                  y2={y}
                  stroke="#0D1E2B"
                  strokeOpacity="0.08"
                  strokeDasharray="4 4"
                />
              ))}
              <path
                d="M 0 135 C 120 120, 200 95, 320 98 C 440 100, 560 60, 680 42 C 740 33, 770 28, 800 24 L 800 185 L 0 185 Z"
                fill="url(#gradPendapatan)"
              />
              <path
                d="M 0 135 C 120 120, 200 95, 320 98 C 440 100, 560 60, 680 42 C 740 33, 770 28, 800 24"
                fill="none"
                stroke="#D4A373"
                strokeWidth="3"
              />
              <path
                d="M 0 152 C 160 142, 300 120, 480 96 C 620 78, 720 68, 800 62"
                fill="none"
                stroke="#2E6F4E"
                strokeWidth="2.5"
                strokeDasharray="6 5"
              />
            </svg>
            <div className="mt-2 grid min-w-135 grid-cols-6 text-center text-[11px] text-[#0D1E2B]/60">
              <span>Jul</span>
              <span>Agu</span>
              <span>Sep</span>
              <span>Okt</span>
              <span>Nov</span>
              <span className="font-bold text-[#0D1E2B]">Des</span>
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-bold">
              Daftar Pesanan &amp; Penghuni
            </h2>
            <div className="flex w-fit items-center gap-1 rounded-full bg-[#EFECE6] p-1 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setFilterTab("semua")}
                className={`rounded-full px-3.5 py-1.5 transition ${
                  filterTab === "semua"
                    ? "bg-[#0D1E2B] text-white"
                    : "text-[#0D1E2B]/65 hover:text-[#0D1E2B]"
                }`}
              >
                Semua
              </button>
              <button
                type="button"
                onClick={() => setFilterTab("verifikasi")}
                className={`rounded-full px-3.5 py-1.5 transition ${
                  filterTab === "verifikasi"
                    ? "bg-[#0D1E2B] text-white"
                    : "text-[#0D1E2B]/65 hover:text-[#0D1E2B]"
                }`}
              >
                Perlu Verifikasi ({jumlahVerifikasi})
              </button>
              <button
                type="button"
                onClick={() => setFilterTab("aktif")}
                className={`rounded-full px-3.5 py-1.5 transition ${
                  filterTab === "aktif"
                    ? "bg-[#0D1E2B] text-white"
                    : "text-[#0D1E2B]/65 hover:text-[#0D1E2B]"
                }`}
              >
                Aktif
              </button>
            </div>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-170 text-left text-xs">
              <thead>
                <tr className="bg-[#ECE7DF] text-[11px] font-semibold text-[#0D1E2B]/65">
                  <th className="rounded-l-xl px-4 py-3">Penghuni</th>
                  <th className="px-4 py-3">Kamar</th>
                  <th className="px-4 py-3">Periode Sewa</th>
                  <th className="px-4 py-3">Nominal</th>
                  <th className="px-4 py-3">Bukti</th>
                  <th className="rounded-r-xl px-4 py-3">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0D1E2B]/8">
                {pesananTersaring.map((item) => (
                  <tr key={item.id} className="hover:bg-white/60">
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-[#0D1E2B]">
                        {item.penghuni}
                      </p>
                      <p className="text-[11px] text-[#0D1E2B]/55">
                        {item.telepon}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 font-medium text-[#0D1E2B]">
                      {item.kamar}
                    </td>
                    <td className="px-4 py-3.5 text-[#0D1E2B]/70">
                      {item.periode}
                    </td>
                    <td className="px-4 py-3.5 font-bold text-[#0D1E2B]">
                      {formatRupiah(item.nominal)}
                    </td>
                    <td className="px-4 py-3.5">
                      {item.bukti && item.status === "Perlu Verifikasi" ? (
                        <button
                          type="button"
                          onClick={() =>
                            alert(`Membuka struk pembayaran ${item.penghuni}`)
                          }
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#ECE7DF] px-3 py-1.5 text-[11px] font-semibold text-[#0D1E2B] hover:bg-[#E0D9CE]"
                        >
                          <ReceiptText className="h-3.5 w-3.5" />
                          Lihat Struk
                        </button>
                      ) : (
                        <span className="font-semibold text-[#2E6F4E]">
                          Terverifikasi
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      {item.status === "Perlu Verifikasi" ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => ubahStatus(item.id, "Aktif")}
                            className="rounded-full bg-[#2E6F4E] px-3.5 py-1.5 text-[11px] font-semibold text-white hover:bg-[#24583D]"
                          >
                            Terima
                          </button>
                          <button
                            type="button"
                            onClick={() => ubahStatus(item.id, "Ditolak")}
                            className="rounded-full bg-[#FBEAE8] px-3.5 py-1.5 text-[11px] font-semibold text-[#B33A3A] hover:bg-[#F5D6D2]"
                          >
                            Tolak
                          </button>
                        </div>
                      ) : item.status === "Aktif" ? (
                        <span className="inline-block rounded-full bg-[#D9F2E2] px-3.5 py-1 text-[11px] font-semibold text-[#1C6E4B]">
                          Aktif
                        </span>
                      ) : (
                        <span className="inline-block rounded-full bg-[#FBEAE8] px-3.5 py-1 text-[11px] font-semibold text-[#B33A3A]">
                          Ditolak
                        </span>
                      )}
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