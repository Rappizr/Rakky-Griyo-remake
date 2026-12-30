"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus, Pencil, Trash2, Check } from "lucide-react";
import { AdminSidebar } from "@/app/admin/AdminSidebar";
import { supabase } from "@/lib/supabase";
import {
  FilterTab,
  Transaksi,
  formatRupiah,
} from "@/components/admin/keuangan/types";
import { ModalFormTransaksi } from "@/components/admin/keuangan/ModalFormTransaksi";
import { ModalHapusTransaksi } from "@/components/admin/keuangan/ModalHapusTransaksi";

export default function AdminKeuanganPage() {
  const [sidebarTerbuka, setSidebarTerbuka] = useState(false);
  const [transaksi, setTransaksi] = useState<Transaksi[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterTab, setFilterTab] = useState<FilterTab>("semua");

  const [modeForm, setModeForm] = useState<"tambah" | "edit" | null>(null);
  const [transaksiEdit, setTransaksiEdit] = useState<Transaksi | null>(null);
  const [transaksiHapus, setTransaksiHapus] = useState<Transaksi | null>(null);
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

  // Ambil data transaksi dari Supabase saat halaman dibuka
  useEffect(() => {
    const fetchTransaksi = async () => {
      setLoading(true);
const { data, error } = await supabase
  .from("transaksi_keuangan")
  .select("id, tanggal, keterangan, jenis, nominal")
  .order("tanggal", { ascending: false });

      if (error) {
        tampilkanError("Gagal memuat data transaksi dari database.");
      } else if (data) {
        setTransaksi(
          data.map((row) => ({
            id: String(row.id),
            tanggal: String(row.tanggal || "-"),
            keterangan: String(row.keterangan || ""),
            jenis: row.jenis === "Pengeluaran" ? "Pengeluaran" : "Pemasukan",
            nominal: Number(row.nominal) || 0,
          }))
        );
      }
      setLoading(false);
    };

    fetchTransaksi();
  }, []);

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

  const bukaFormTambah = () => {
    setTransaksiEdit(null);
    setModeForm("tambah");
  };

  const bukaFormEdit = (item: Transaksi) => {
    setTransaksiEdit(item);
    setModeForm("edit");
  };

  const tutupForm = () => {
    setModeForm(null);
    setTransaksiEdit(null);
  };

  const handleSimpanTransaksi = async (
    data: Omit<Transaksi, "id">,
    editId?: string
  ) => {
    if (editId) {
      const { error } = await supabase
        .from("transaksi_keuangan")
        .update({
          tanggal: data.tanggal,
          keterangan: data.keterangan,
          jenis: data.jenis,
          nominal: data.nominal,
        })
        .eq("id", editId);

      if (error) {
        tampilkanError("Gagal memperbarui transaksi di database.");
        return;
      }

      setTransaksi((prev) =>
        prev.map((item) => (item.id === editId ? { id: editId, ...data } : item))
      );
      tampilkanNotif("Data transaksi berhasil diperbarui.");
    } else {
      const { data: inserted, error } = await supabase
        .from("transaksi_keuangan")
        .insert({
          tanggal: data.tanggal,
          keterangan: data.keterangan,
          jenis: data.jenis,
          nominal: data.nominal,
        })
        .select("id, tanggal, keterangan, jenis, nominal")
        .single();

      if (error || !inserted) {
        tampilkanError("Gagal mencatat transaksi ke database.");
        return;
      }

      const transaksiBaru: Transaksi = {
        id: String(inserted.id),
        tanggal: String(inserted.tanggal || "-"),
        keterangan: String(inserted.keterangan || ""),
        jenis: inserted.jenis === "Pengeluaran" ? "Pengeluaran" : "Pemasukan",
        nominal: Number(inserted.nominal) || 0,
      };
      setTransaksi((prev) => [transaksiBaru, ...prev]);
      tampilkanNotif("Transaksi baru berhasil dicatat.");
    }
    tutupForm();
  };

  const konfirmasiHapus = async (id: string) => {
    const { error } = await supabase
      .from("transaksi_keuangan")
      .delete()
      .eq("id", id);

    if (error) {
      tampilkanError("Gagal menghapus transaksi dari database.");
      return;
    }

    setTransaksi((prev) => prev.filter((item) => item.id !== id));
    setTransaksiHapus(null);
    if (transaksiEdit?.id === id) tutupForm();
    tampilkanNotif("Transaksi berhasil dihapus.");
  };

  return (
    <div className="flex min-h-screen bg-[#F5F2EC] text-[#0D1E2B]">
      <AdminSidebar
        terbuka={sidebarTerbuka}
        onTutup={() => setSidebarTerbuka(false)}
      />

      <main className="min-w-0 flex-1 px-4 pb-24 pt-4 sm:px-6 lg:px-8 lg:py-8">
        {/* Header Mobile */}
        <div className="flex items-center justify-between border-b border-[#0D1E2B]/8 pb-3 lg:hidden">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F4F4F4] p-1 shadow-xs">
              <img
                src="/images/hero/Logo-Utama.png"
                alt="Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <h1 className="font-serif text-base font-bold">
              Keuangan &amp; Kas
            </h1>
          </div>
          <button
            type="button"
            onClick={bukaFormTambah}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0D1E2B] px-3.5 py-2 text-[11px] font-semibold text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            Catat
          </button>
        </div>

        {/* Header Desktop */}
        <div className="hidden items-center justify-between gap-4 lg:flex">
          <div>
            <h1 className="font-serif text-3xl font-bold tracking-tight">
              Keuangan &amp; Pembukuan Kost
            </h1>
            <p className="mt-1 text-xs text-[#0D1E2B]/65">
              Pantau pemasukan sewa, pengeluaran operasional, dan arus kas
              bulanan.
            </p>
          </div>
          <button
            type="button"
            onClick={bukaFormTambah}
            className="inline-flex items-center gap-2 rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#193042]"
          >
            <Plus className="h-3.5 w-3.5" />
            Catat Transaksi
          </button>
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

        {/* 3 Kartu Ringkasan Keuangan */}
        <section className="mt-4 grid grid-cols-2 gap-3 lg:mt-6 lg:grid-cols-3 lg:gap-4">
          <div className="col-span-2 rounded-3xl bg-[#0D1E2B] p-5 text-white shadow-sm lg:col-span-1 lg:p-6">
            <p className="text-xs text-[#D4A373]">Total Pemasukan</p>
            <p className="mt-1.5 font-serif text-3xl font-bold">
              {formatRupiah(totalPemasukan)}
            </p>
            <p className="mt-1.5 text-[11px] text-slate-300">
              {transaksi.filter((t) => t.jenis === "Pemasukan").length}{" "}
              transaksi masuk tercatat
            </p>
          </div>

          <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-4 shadow-xs lg:p-6">
            <p className="text-[11px] text-[#0D1E2B]/60 lg:text-xs">
              Pengeluaran
            </p>
            <p className="mt-1.5 font-serif text-lg font-bold lg:mt-2 lg:text-3xl">
              {formatRupiah(totalPengeluaran)}
            </p>
            <p className="mt-1.5 hidden text-[11px] text-[#0D1E2B]/55 lg:block">
              {transaksi.filter((t) => t.jenis === "Pengeluaran").length}{" "}
              transaksi keluar tercatat
            </p>
          </div>

          <div className="rounded-3xl border border-[#2E6F4E]/40 bg-[#FAF8F4] p-4 shadow-xs lg:p-6">
            <p className="text-[11px] font-medium text-[#2E6F4E] lg:text-xs">
              Laba Bersih
            </p>
            <p className="mt-1.5 font-serif text-lg font-bold text-[#1C6E4B] lg:mt-2 lg:text-3xl">
              {formatRupiah(labaBersih)}
            </p>
            <p className="mt-1.5 hidden text-[11px] text-[#0D1E2B]/55 lg:block">
              Margin operasional {margin}%
            </p>
          </div>
        </section>

        {/* Header Riwayat & Tab */}
        <div className="mt-6 flex items-center justify-between gap-3">
          <h2 className="font-serif text-lg font-bold lg:text-xl">
            <span className="lg:hidden">Riwayat</span>
            <span className="hidden lg:inline">Riwayat Transaksi</span>
          </h2>
          <div className="flex w-fit items-center gap-1 rounded-full bg-[#EFECE6] p-1 text-[11px] font-semibold">
            {[
              { id: "semua", label: "Semua", mobile: "Semua" },
              { id: "Pemasukan", label: "Pemasukan", mobile: "Masuk" },
              { id: "Pengeluaran", label: "Pengeluaran", mobile: "Keluar" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterTab(tab.id as FilterTab)}
                className={`rounded-full px-3 py-1.5 transition lg:px-3.5 ${
                  filterTab === tab.id
                    ? "bg-[#0D1E2B] text-white"
                    : "text-[#0D1E2B]/65"
                }`}
              >
                <span className="lg:hidden">{tab.mobile}</span>
                <span className="hidden lg:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* DAFTAR KARTU MOBILE (< lg) */}
        <div className="mt-3 space-y-3 lg:hidden">
          {loading ? (
            <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-8 text-center text-xs text-[#0D1E2B]/60">
              Memuat data transaksi...
            </div>
          ) : tersaring.length === 0 ? (
            <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-8 text-center text-xs text-[#0D1E2B]/60">
              Belum ada data transaksi.
            </div>
          ) : (
            tersaring.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-4 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] text-[#0D1E2B]/55">
                      {item.tanggal}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#0D1E2B]">
                      {item.keterangan}
                    </p>
                  </div>
                  <p
                    className={`shrink-0 text-xs font-bold ${
                      item.jenis === "Pemasukan"
                        ? "text-[#1C6E4B]"
                        : "text-[#B33A3A]"
                    }`}
                  >
                    {item.jenis === "Pemasukan" ? "+" : "-"}
                    {formatRupiah(item.nominal)}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-[#0D1E2B]/8 pt-3">
                  <span
                    className={`rounded-full px-3 py-1 text-[10px] font-semibold ${
                      item.jenis === "Pemasukan"
                        ? "bg-[#D9F2E2] text-[#1C6E4B]"
                        : "bg-[#FBEAE8] text-[#B33A3A]"
                    }`}
                  >
                    {item.jenis}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => bukaFormEdit(item)}
                      className="rounded-full bg-[#ECE7DF] px-3.5 py-1.5 text-[11px] font-semibold text-[#0D1E2B]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setTransaksiHapus(item)}
                      className="rounded-full bg-[#FBEAE8] px-3.5 py-1.5 text-[11px] font-semibold text-[#B33A3A]"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* TABEL DESKTOP (lg:) */}
        <section className="mt-4 hidden rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-6 shadow-xs lg:block">
          {loading ? (
            <div className="p-8 text-center text-xs text-[#0D1E2B]/60">
              Memuat data transaksi...
            </div>
          ) : tersaring.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#0D1E2B]/60">
              Belum ada data transaksi. Klik Catat Transaksi untuk menambahkan.
            </div>
          ) : (
            <div className="overflow-x-auto">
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
                            onClick={() => bukaFormEdit(item)}
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ECE7DF] text-[#0D1E2B] hover:bg-[#E0D9CE]"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setTransaksiHapus(item)}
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
          )}
        </section>
      </main>

      {modeForm && (
        <ModalFormTransaksi
          mode={modeForm}
          transaksiAwal={transaksiEdit}
          onTutup={tutupForm}
          onSimpan={handleSimpanTransaksi}
        />
      )}

      {transaksiHapus && (
        <ModalHapusTransaksi
          transaksi={transaksiHapus}
          onBatal={() => setTransaksiHapus(null)}
          onKonfirmasi={konfirmasiHapus}
        />
      )}
    </div>
  );
}