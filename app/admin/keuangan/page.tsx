"use client";

import { useMemo, useState } from "react";
import { Plus, Pencil, Trash2, Menu, X, Check } from "lucide-react";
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

  // State modal pop-up Tambah / Edit
  const [modeForm, setModeForm] = useState<"tambah" | "edit" | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [formTanggal, setFormTanggal] = useState("");
  const [formKeterangan, setFormKeterangan] = useState("");
  const [formJenis, setFormJenis] = useState<JenisTransaksi>("Pemasukan");
  const [formNominal, setFormNominal] = useState("");

  // State modal pop-up konfirmasi hapus & notifikasi
  const [transaksiHapus, setTransaksiHapus] = useState<Transaksi | null>(null);
  const [pesanNotif, setPesanNotif] = useState("");

  const tersaring = useMemo(() => {
    if (filterTab === "semua") return transaksi;
    return transaksi.filter((t) => t.jenis === filterTab);
  }, [transaksi, filterTab]);

  const totalPemasukan = useMemo(
    () =>
      transaksi
        .filter((t) => t.jenis === "Pemasukan")
        .reduce((acc, t) => acc + t.nominal, 0),
    [transaksi]
  );

  const totalPengeluaran = useMemo(
    () =>
      transaksi
        .filter((t) => t.jenis === "Pengeluaran")
        .reduce((acc, t) => acc + t.nominal, 0),
    [transaksi]
  );

  const labaBersih = totalPemasukan - totalPengeluaran;
  const margin =
    totalPemasukan > 0 ? ((labaBersih / totalPemasukan) * 100).toFixed(1) : "0";

  const tampilkanNotif = (teks: string) => {
    setPesanNotif(teks);
    setTimeout(() => setPesanNotif(""), 2500);
  };

  const bukaFormTambah = () => {
    setModeForm("tambah");
    setEditId(null);
    setFormTanggal("28 Des 2026");
    setFormKeterangan("");
    setFormJenis("Pemasukan");
    setFormNominal("");
  };

  const bukaFormEdit = (item: Transaksi) => {
    setModeForm("edit");
    setEditId(item.id);
    setFormTanggal(item.tanggal);
    setFormKeterangan(item.keterangan);
    setFormJenis(item.jenis);
    setFormNominal(String(item.nominal));
  };

  const tutupForm = () => {
    setModeForm(null);
    setEditId(null);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formKeterangan.trim()) return;

    if (modeForm === "tambah") {
      const transaksiBaru: Transaksi = {
        id: String(Date.now()),
        tanggal: formTanggal.trim() || "28 Des 2026",
        keterangan: formKeterangan.trim(),
        jenis: formJenis,
        nominal: Number(formNominal) || 0,
      };
      setTransaksi((prev) => [transaksiBaru, ...prev]);
      tampilkanNotif("Transaksi baru berhasil dicatat.");
    } else if (modeForm === "edit" && editId) {
      setTransaksi((prev) =>
        prev.map((item) =>
          item.id === editId
            ? {
                ...item,
                tanggal: formTanggal.trim() || item.tanggal,
                keterangan: formKeterangan.trim(),
                jenis: formJenis,
                nominal: Number(formNominal) || 0,
              }
            : item
        )
      );
      tampilkanNotif("Data transaksi berhasil diperbarui.");
    }

    tutupForm();
  };

  const konfirmasiHapus = (id: string) => {
    setTransaksi((prev) => prev.filter((item) => item.id !== id));
    setTransaksiHapus(null);
    if (editId === id) tutupForm();
    tampilkanNotif("Transaksi berhasil dihapus.");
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
            onClick={bukaFormTambah}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#193042]"
          >
            <Plus className="h-3.5 w-3.5" />
            Catat Transaksi
          </button>
        </div>

        {/* Notifikasi Inline */}
        {pesanNotif && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-[#D9F2E2] px-4 py-2.5 text-xs font-semibold text-[#1C6E4B]">
            <Check className="h-4 w-4" />
            {pesanNotif}
          </div>
        )}

        {/* 3 Kartu Ringkasan Keuangan */}
        <section className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-3xl bg-[#0D1E2B] p-6 text-white shadow-sm">
            <p className="text-xs text-[#D4A373]">Total Pemasukan</p>
            <p className="mt-2 font-serif text-3xl font-bold">
              {formatRupiah(totalPemasukan)}
            </p>
            <p className="mt-2 text-[11px] text-slate-300">
              {transaksi.filter((t) => t.jenis === "Pemasukan").length}{" "}
              transaksi masuk tercatat
            </p>
          </div>

          <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-6 shadow-xs">
            <p className="text-xs text-[#0D1E2B]/60">Pengeluaran Operasional</p>
            <p className="mt-2 font-serif text-3xl font-bold">
              {formatRupiah(totalPengeluaran)}
            </p>
            <p className="mt-2 text-[11px] text-[#0D1E2B]/55">
              {transaksi.filter((t) => t.jenis === "Pengeluaran").length}{" "}
              transaksi keluar tercatat
            </p>
          </div>

          <div className="rounded-3xl border border-[#2E6F4E]/40 bg-[#FAF8F4] p-6 shadow-xs">
            <p className="text-xs font-medium text-[#2E6F4E]">
              Laba Bersih Saat Ini
            </p>
            <p className="mt-2 font-serif text-3xl font-bold text-[#1C6E4B]">
              {formatRupiah(labaBersih)}
            </p>
            <p className="mt-2 text-[11px] text-[#0D1E2B]/55">
              Margin operasional {margin}%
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
                {tersaring.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-8 text-center text-[#0D1E2B]/55"
                    >
                      Belum ada transaksi pada filter ini.
                    </td>
                  </tr>
                ) : (
                  tersaring.map((item) => (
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
                            onClick={() => bukaFormEdit(item)}
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ECE7DF] text-[#0D1E2B] hover:bg-[#E0D9CE]"
                            aria-label="Edit transaksi"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setTransaksiHapus(item)}
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FBEAE8] text-[#B33A3A] hover:bg-[#F5D6D2]"
                            aria-label="Hapus transaksi"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* MODAL POP-UP TAMBAH / EDIT TRANSAKSI */}
      {modeForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={tutupForm}
        >
          <form
            onSubmit={handleSubmitForm}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#0D1E2B]/12 bg-[#FAF8F4] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-lg font-bold">
                {modeForm === "tambah"
                  ? "Catat Transaksi Baru"
                  : "Edit Transaksi"}
              </h2>
              <button
                type="button"
                onClick={tutupForm}
                className="rounded-full p-1.5 text-[#0D1E2B]/60 hover:bg-[#ECE7DF]"
                aria-label="Tutup modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
                    Tanggal
                  </label>
                  <input
                    type="text"
                    required
                    value={formTanggal}
                    onChange={(e) => setFormTanggal(e.target.value)}
                    placeholder="28 Des 2026"
                    className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
                    Jenis Transaksi
                  </label>
                  <select
                    value={formJenis}
                    onChange={(e) =>
                      setFormJenis(e.target.value as JenisTransaksi)
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs font-medium outline-none focus:border-[#0D1E2B] focus:bg-white"
                  >
                    <option value="Pemasukan">Pemasukan</option>
                    <option value="Pengeluaran">Pengeluaran</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
                  Keterangan
                </label>
                <input
                  type="text"
                  required
                  value={formKeterangan}
                  onChange={(e) => setFormKeterangan(e.target.value)}
                  placeholder="Contoh: Sewa Kamar Deluxe B3 — Bagas"
                  className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
                  Nominal (Rp)
                </label>
                <input
                  type="number"
                  required
                  min={0}
                  value={formNominal}
                  onChange={(e) => setFormNominal(e.target.value)}
                  placeholder="1500000"
                  className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
                />
              </div>
            </div>

            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={tutupForm}
                className="rounded-full bg-[#ECE7DF] px-5 py-2.5 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#DDD5C8]"
              >
                Batal
              </button>
              <button
                type="submit"
                className="rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#193042]"
              >
                {modeForm === "tambah" ? "Simpan Transaksi" : "Simpan Perubahan"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL POP-UP KONFIRMASI HAPUS */}
      {transaksiHapus && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setTransaksiHapus(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl border border-[#0D1E2B]/12 bg-[#FAF8F4] p-6 text-center shadow-2xl"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FBEAE8] text-[#B33A3A]">
              <Trash2 className="h-5 w-5" />
            </div>

            <h3 className="mt-4 font-serif text-lg font-bold text-[#0D1E2B]">
              Hapus Transaksi?
            </h3>
            <p className="mt-1.5 text-xs text-[#0D1E2B]/65">
              Yakin ingin menghapus transaksi{" "}
              <span className="font-semibold text-[#0D1E2B]">
                {transaksiHapus.keterangan}
              </span>{" "}
              ({formatRupiah(transaksiHapus.nominal)})? Tindakan ini tidak bisa
              dibatalkan.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setTransaksiHapus(null)}
                className="rounded-full bg-[#ECE7DF] py-2.5 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#DDD5C8]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => konfirmasiHapus(transaksiHapus.id)}
                className="rounded-full bg-[#B33A3A] py-2.5 text-xs font-semibold text-white transition hover:bg-[#962f2f]"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}