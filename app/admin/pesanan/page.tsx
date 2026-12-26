"use client";

import { useMemo, useState } from "react";
import {
  Users,
  UserPlus,
  Search,
  Pencil,
  Trash2,
  Hourglass,
  CalendarClock,
  ReceiptText,
  Menu,
} from "lucide-react";
import { AdminSidebar } from "@/app/admin/AdminSidebar";

type StatusPesanan = "Perlu Verifikasi" | "Aktif";
type FilterTab = "semua" | "verifikasi" | "aktif";

interface Pesanan {
  id: string;
  kode: string;
  penghuni: string;
  telepon: string;
  kamar: string;
  periode: string;
  nominal: number;
  status: StatusPesanan;
}

const DATA_AWAL: Pesanan[] = [
  {
    id: "1",
    kode: "RGA-2026-0842",
    penghuni: "Nadia Kusuma",
    telepon: "0813-9876-5432",
    kamar: "VIP Suite A1",
    periode: "01 Des 2026 – 01 Jan 2027",
    nominal: 2900000,
    status: "Perlu Verifikasi",
  },
  {
    id: "2",
    kode: "RGA-2026-0843",
    penghuni: "Bagas Setiawan",
    telepon: "0812-2233-4455",
    kamar: "Deluxe B3",
    periode: "05 Des 2026 – 05 Mar 2027",
    nominal: 5772500,
    status: "Perlu Verifikasi",
  },
  {
    id: "3",
    kode: "RGA-2026-0791",
    penghuni: "Siti Rahma",
    telepon: "0856-7788-9900",
    kamar: "Standar C2",
    periode: "10 Nov 2026 – 10 Mar 2027",
    nominal: 1450000,
    status: "Aktif",
  },
  {
    id: "4",
    kode: "RGA-2026-0754",
    penghuni: "Dimas Pratama",
    telepon: "0819-4455-6677",
    kamar: "Deluxe B2",
    periode: "01 Nov 2026 – 01 Feb 2027",
    nominal: 1850000,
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

export default function AdminPesananPage() {
  const [sidebarTerbuka, setSidebarTerbuka] = useState(false);
  const [data, setData] = useState<Pesanan[]>(DATA_AWAL);
  const [filterTab, setFilterTab] = useState<FilterTab>("semua");
  const [cari, setCari] = useState("");

  const jumlahVerifikasi = useMemo(
    () => data.filter((d) => d.status === "Perlu Verifikasi").length,
    [data]
  );
  const jumlahAktif = useMemo(
    () => data.filter((d) => d.status === "Aktif").length,
    [data]
  );

  const dataTersaring = useMemo(() => {
    return data.filter((item) => {
      const cocokTab =
        filterTab === "semua" ||
        (filterTab === "verifikasi" && item.status === "Perlu Verifikasi") ||
        (filterTab === "aktif" && item.status === "Aktif");
      const q = cari.toLowerCase().trim();
      const cocokCari =
        !q ||
        item.penghuni.toLowerCase().includes(q) ||
        item.kode.toLowerCase().includes(q) ||
        item.kamar.toLowerCase().includes(q);
      return cocokTab && cocokCari;
    });
  }, [data, filterTab, cari]);

  const toggleVerifikasi = (id: string) => {
    setData((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: "Aktif" } : item
      )
    );
  };

  const hapusData = (id: string) => {
    setData((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="flex min-h-screen bg-[#F5F2EC] text-[#0D1E2B]">
      <AdminSidebar
        terbuka={sidebarTerbuka}
        onTutup={() => setSidebarTerbuka(false)}
        jumlahVerifikasi={jumlahVerifikasi}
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
                Kelola Pesanan &amp; Data Penyewa
              </h1>
              <p className="mt-1 text-xs text-[#0D1E2B]/65">
                Verifikasi bukti transfer, perpanjang sewa, ubah data penghuni,
                atau batalkan pesanan.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#193042]"
          >
            <UserPlus className="h-3.5 w-3.5" />
            Catat Pesanan Baru
          </button>
        </div>

        {/* 3 Kartu Statistik */}
        <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex items-center justify-between rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs">
            <div>
              <p className="text-xs text-[#0D1E2B]/60">Penghuni Aktif</p>
              <p className="mt-2 font-serif text-3xl font-bold">14</p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D9F2E2] text-[#1C6E4B]">
              <Users className="h-5 w-5" />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-3xl border border-[#D4A373]/40 bg-[#FAF8F4] p-5 shadow-xs">
            <div>
              <p className="text-xs text-[#0D1E2B]/60">Perlu Verifikasi</p>
              <p className="mt-2 font-serif text-3xl font-bold text-[#9A6A2C]">
                {jumlahVerifikasi}
              </p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F8EBD8] text-[#9A6A2C]">
              <Hourglass className="h-5 w-5" />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs">
            <div>
              <p className="text-xs text-[#0D1E2B]/60">Jatuh Tempo 7 Hari</p>
              <p className="mt-2 font-serif text-3xl font-bold">3</p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAE5DC] text-[#0D1E2B]">
              <CalendarClock className="h-5 w-5" />
            </div>
          </div>
        </section>

        {/* Tabel Pesanan */}
        <section className="mt-6 rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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
                Semua ({data.length})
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
                Aktif ({jumlahAktif})
              </button>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0D1E2B]/45" />
              <input
                type="text"
                value={cari}
                onChange={(e) => setCari(e.target.value)}
                placeholder="Cari nama atau kode booking..."
                className="w-full rounded-full border border-[#0D1E2B]/15 bg-[#F3EFE8] py-2 pl-9 pr-4 text-xs text-[#0D1E2B] outline-none focus:border-[#0D1E2B] focus:bg-white"
              />
            </div>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-175 text-left text-xs">
              <thead>
                <tr className="bg-[#ECE7DF] text-[11px] font-semibold text-[#0D1E2B]/65">
                  <th className="rounded-l-xl px-4 py-3">Kode &amp; Penghuni</th>
                  <th className="px-4 py-3">Kamar</th>
                  <th className="px-4 py-3">Periode</th>
                  <th className="px-4 py-3">Nominal</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="rounded-r-xl px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0D1E2B]/8">
                {dataTersaring.map((item) => (
                  <tr key={item.id} className="hover:bg-white/60">
                    <td className="px-4 py-3.5">
                      <p className="font-mono text-[10px] font-semibold text-[#9A6A2C]">
                        {item.kode}
                      </p>
                      <p className="font-semibold text-[#0D1E2B]">
                        {item.penghuni}
                      </p>
                      <p className="text-[11px] text-[#0D1E2B]/55">
                        {item.telepon}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 font-medium">{item.kamar}</td>
                    <td className="px-4 py-3.5 text-[#0D1E2B]/70">
                      {item.periode}
                    </td>
                    <td className="px-4 py-3.5 font-bold">
                      {formatRupiah(item.nominal)}
                    </td>
                    <td className="px-4 py-3.5">
                      {item.status === "Perlu Verifikasi" ? (
                        <button
                          type="button"
                          onClick={() => toggleVerifikasi(item.id)}
                          title="Klik untuk setujui / aktifkan"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#F8EBD8] px-3 py-1 text-[11px] font-semibold text-[#9A6A2C] hover:bg-[#f2dec0]"
                        >
                          <ReceiptText className="h-3.5 w-3.5" />
                          Verifikasi
                        </button>
                      ) : (
                        <span className="inline-block rounded-full bg-[#D9F2E2] px-3 py-1 text-[11px] font-semibold text-[#1C6E4B]">
                          Aktif
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ECE7DF] text-[#0D1E2B] hover:bg-[#E0D9CE]"
                          aria-label="Edit pesanan"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => hapusData(item.id)}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FBEAE8] text-[#B33A3A] hover:bg-[#F5D6D2]"
                          aria-label="Hapus pesanan"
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