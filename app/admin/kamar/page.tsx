"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus, Search, Pencil, Trash2, Check } from "lucide-react";
import { AdminSidebar } from "@/app/admin/AdminSidebar";
import { supabase } from "@/lib/supabase";
import {
  KamarItem,
  StatusKamar,
  formatRupiah,
} from "@/components/admin/kamar/types";
import { ModalFormKamar } from "@/components/admin/kamar/ModalFormKamar";
import { ModalHapusKamar } from "@/components/admin/kamar/ModalHapusKamar";

export default function AdminKamarPage() {
  const [sidebarTerbuka, setSidebarTerbuka] = useState(false);
  const [daftarKamar, setDaftarKamar] = useState<KamarItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [cari, setCari] = useState("");
  const [filterStatus, setFilterStatus] = useState<"semua" | StatusKamar>(
    "semua"
  );

  const [modeForm, setModeForm] = useState<"tambah" | "edit" | null>(null);
  const [kamarEdit, setKamarEdit] = useState<KamarItem | null>(null);
  const [kamarHapus, setKamarHapus] = useState<KamarItem | null>(null);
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

  // Ambil data kamar dari Supabase saat halaman dibuka
  useEffect(() => {
    const fetchKamar = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("kamar")
        .select(
          "id, nama, info, deskripsi, harga, deposit, diskon_3_bulan, diskon_6_bulan, diskon_12_bulan, status, tipe, foto, foto_urls, fasilitas"
        )
        .order("nama", { ascending: true });

      if (error) {
        tampilkanError("Gagal memuat data kamar dari database.");
      } else if (data) {
        setDaftarKamar(
          data.map((row) => ({
            id: String(row.id),
            nama: String(row.nama || ""),
            info: String(row.info || ""),
            deskripsi: String(row.deskripsi || ""),
            harga: Number(row.harga) || 0,
            deposit: Number(row.deposit) || 0,
            diskon_3_bulan: Number(row.diskon_3_bulan) || 0,
            diskon_6_bulan: Number(row.diskon_6_bulan) || 0,
            diskon_12_bulan: Number(row.diskon_12_bulan) || 0,
            status: row.status === "Terisi" ? "Terisi" : "Tersedia",
            tipe: row.tipe === "VIP" ? "VIP" : "Biasa",
            foto: String(row.foto || ""),
            foto_urls: Array.isArray(row.foto_urls) ? row.foto_urls : [],
            fasilitas: Array.isArray(row.fasilitas) ? row.fasilitas : [],
          }))
        );
      }
      setLoading(false);
    };

    fetchKamar();
  }, []);

  const kamarTersaring = useMemo(() => {
    return daftarKamar.filter((k) => {
      const cocokStatus = filterStatus === "semua" || k.status === filterStatus;
      const q = cari.toLowerCase().trim();
      const cocokCari =
        !q ||
        k.nama.toLowerCase().includes(q) ||
        k.info.toLowerCase().includes(q) ||
        k.tipe.toLowerCase().includes(q);
      return cocokStatus && cocokCari;
    });
  }, [daftarKamar, filterStatus, cari]);

  const bukaFormTambah = () => {
    setKamarEdit(null);
    setModeForm("tambah");
  };

  const bukaFormEdit = (kamar: KamarItem) => {
    setKamarEdit(kamar);
    setModeForm("edit");
  };

  const tutupForm = () => {
    setModeForm(null);
    setKamarEdit(null);
  };

  const handleSimpanKamar = async (
    data: Omit<KamarItem, "id">,
    editId?: string
  ) => {
    const payload = {
      nama: data.nama,
      info: data.info,
      deskripsi: data.deskripsi ?? "",
      harga: data.harga,
      deposit: data.deposit ?? 0,
      diskon_3_bulan: data.diskon_3_bulan ?? 0,
      diskon_6_bulan: data.diskon_6_bulan ?? 0,
      diskon_12_bulan: data.diskon_12_bulan ?? 0,
      status: data.status,
      tipe: data.tipe,
      foto: data.foto,
      foto_urls: data.foto_urls ?? [],
      fasilitas: data.fasilitas,
    };

    if (editId) {
      const { error } = await supabase
        .from("kamar")
        .update(payload)
        .eq("id", editId);

      if (error) {
        tampilkanError("Gagal memperbarui kamar di database.");
        return;
      }

      setDaftarKamar((prev) =>
        prev.map((k) => (k.id === editId ? { id: editId, ...payload } : k))
      );
      tampilkanNotif("Perubahan kamar berhasil disimpan.");
    } else {
      const { data: inserted, error } = await supabase
        .from("kamar")
        .insert(payload)
        .select(
          "id, nama, info, deskripsi, harga, deposit, diskon_3_bulan, diskon_6_bulan, diskon_12_bulan, status, tipe, foto, foto_urls, fasilitas"
        )
        .single();

      if (error || !inserted) {
        tampilkanError("Gagal menambahkan kamar ke database.");
        return;
      }

      const kamarBaru: KamarItem = {
        id: String(inserted.id),
        nama: String(inserted.nama || ""),
        info: String(inserted.info || ""),
        deskripsi: String(inserted.deskripsi || ""),
        harga: Number(inserted.harga) || 0,
        deposit: Number(inserted.deposit) || 0,
        diskon_3_bulan: Number(inserted.diskon_3_bulan) || 0,
        diskon_6_bulan: Number(inserted.diskon_6_bulan) || 0,
        diskon_12_bulan: Number(inserted.diskon_12_bulan) || 0,
        status: inserted.status === "Terisi" ? "Terisi" : "Tersedia",
        tipe: inserted.tipe === "VIP" ? "VIP" : "Biasa",
        foto: String(inserted.foto || ""),
        foto_urls: Array.isArray(inserted.foto_urls) ? inserted.foto_urls : [],
        fasilitas: Array.isArray(inserted.fasilitas) ? inserted.fasilitas : [],
      };
      setDaftarKamar((prev) => [kamarBaru, ...prev]);
      tampilkanNotif("Kamar baru berhasil ditambahkan.");
    }

    tutupForm();
  };

  const handleUbahStatus = async (id: string, statusBaru: StatusKamar) => {
    const { error } = await supabase
      .from("kamar")
      .update({ status: statusBaru })
      .eq("id", id);

    if (error) {
      tampilkanError("Gagal mengubah status kamar.");
      return;
    }

    setDaftarKamar((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: statusBaru } : item
      )
    );
    tampilkanNotif("Status kamar diperbarui.");
  };

  const konfirmasiHapus = async (id: string) => {
    const { error } = await supabase.from("kamar").delete().eq("id", id);

    if (error) {
      tampilkanError("Gagal menghapus kamar dari database.");
      return;
    }

    setDaftarKamar((prev) => prev.filter((item) => item.id !== id));
    setKamarHapus(null);
    if (kamarEdit?.id === id) tutupForm();
    tampilkanNotif("Kamar berhasil dihapus.");
  };

  return (
    <div className="flex min-h-screen bg-[#F5F2EC] text-[#0D1E2B]">
      <AdminSidebar
        terbuka={sidebarTerbuka}
        onTutup={() => setSidebarTerbuka(false)}
      />

      {/* KONTEN UTAMA */}
      <main className="min-w-0 flex-1 px-4 pb-24 pt-4 sm:px-6 lg:px-8 lg:py-8">
        {/* Header Mobile */}
        <div className="flex items-center justify-between border-b border-[#0D1E2B]/8 pb-3 lg:hidden">
          <h1 className="font-serif text-lg font-bold">
            Kelola Kamar ({daftarKamar.length})
          </h1>
          <button
            type="button"
            onClick={bukaFormTambah}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0D1E2B] px-3.5 py-2 text-[11px] font-semibold text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah
          </button>
        </div>

        {/* Header Desktop */}
        <div className="hidden items-center justify-between gap-4 lg:flex">
          <div>
            <h1 className="font-serif text-3xl font-bold tracking-tight">
              Kelola Unit Kamar
            </h1>
            <p className="mt-1 text-xs text-[#0D1E2B]/65">
              Tambah, edit, hapus, dan ubah status ketersediaan kamar secara
              instan.
            </p>
          </div>
          <button
            type="button"
            onClick={bukaFormTambah}
            className="inline-flex items-center gap-2 rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#193042]"
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah Kamar Baru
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

        {/* Search & Filter */}
        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row lg:mt-5">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0D1E2B]/45" />
            <input
              type="text"
              value={cari}
              onChange={(e) => setCari(e.target.value)}
              placeholder="Cari nomor atau tipe kamar..."
              className="w-full rounded-full border border-[#0D1E2B]/15 bg-white py-2.5 pl-9 pr-4 text-xs outline-none focus:border-[#0D1E2B]"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) =>
              setFilterStatus(e.target.value as "semua" | StatusKamar)
            }
            className="hidden rounded-full border border-[#0D1E2B]/15 bg-white px-4 py-2.5 text-xs font-medium outline-none sm:block"
          >
            <option value="semua">Semua Status</option>
            <option value="Tersedia">Tersedia</option>
            <option value="Terisi">Terisi</option>
          </select>
        </div>

        {/* List Kamar */}
        <div className="mt-4 space-y-3">
          {loading ? (
            <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-8 text-center text-xs text-[#0D1E2B]/60">
              Memuat data kamar...
            </div>
          ) : kamarTersaring.length === 0 ? (
            <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-8 text-center text-xs text-[#0D1E2B]/60">
              {daftarKamar.length === 0
                ? "Belum ada data kamar. Klik Tambah untuk membuat unit kamar baru."
                : "Tidak ada kamar yang cocok dengan pencarian."}
            </div>
          ) : (
            kamarTersaring.map((kamar) => (
              <div
                key={kamar.id}
                className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-4 shadow-xs transition hover:border-[#0D1E2B]/20"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3.5">
                    {kamar.foto ? (
                      <div className="relative h-18 w-20 shrink-0 sm:w-24">
                        <img
                          src={kamar.foto}
                          alt={kamar.nama}
                          className="h-full w-full rounded-2xl object-cover"
                        />
                        {kamar.foto_urls && kamar.foto_urls.length > 1 && (
                          <span className="absolute bottom-1 right-1 rounded-full bg-[#0D1E2B]/80 px-1.5 py-0.5 text-[9px] font-semibold text-white">
                            +{kamar.foto_urls.length - 1}
                          </span>
                        )}
                      </div>
                    ) : (
                      <div className="flex h-18 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#ECE7DF] text-[10px] text-[#0D1E2B]/50 sm:w-24">
                        No Foto
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-[#9A6A2C]">
                        {kamar.info}
                      </p>
                      <div className="flex items-center gap-2">
                        <p className="truncate font-serif text-base font-bold">
                          {kamar.nama}
                        </p>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            kamar.tipe === "VIP"
                              ? "bg-[#9A6A2C]/15 text-[#9A6A2C]"
                              : "bg-[#EFECE6] text-[#0D1E2B]/65"
                          }`}
                        >
                          {kamar.tipe}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#0D1E2B]">
                        {formatRupiah(kamar.harga)}
                        <span className="font-normal text-[#0D1E2B]/55">
                          /bln
                        </span>
                        {kamar.deposit ? (
                          <span className="ml-2 font-normal text-[#0D1E2B]/55">
                            • Deposit {formatRupiah(kamar.deposit)}
                          </span>
                        ) : null}
                      </p>
                      {kamar.fasilitas.length > 0 && (
                        <div className="mt-1.5 hidden flex-wrap gap-1.5 sm:flex">
                          {kamar.fasilitas.map((fas) => (
                            <span
                              key={fas}
                              className="rounded-full bg-[#EFECE6] px-2.5 py-0.5 text-[10px] font-medium text-[#0D1E2B]/70"
                            >
                              {fas}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Baris Aksi */}
                  <div className="flex items-center justify-between gap-2 border-t border-[#0D1E2B]/8 pt-3 sm:justify-end sm:border-t-0 sm:pt-0">
                    <select
                      value={kamar.status}
                      onChange={(e) =>
                        handleUbahStatus(
                          kamar.id,
                          e.target.value as StatusKamar
                        )
                      }
                      className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold outline-none ${
                        kamar.status === "Tersedia"
                          ? "border-[#2E6F4E]/40 bg-[#D9F2E2]/60 text-[#1C6E4B]"
                          : "border-[#0D1E2B]/20 bg-[#EAE5DC] text-[#0D1E2B]/75"
                      }`}
                    >
                      <option value="Tersedia">Tersedia</option>
                      <option value="Terisi">Terisi</option>
                    </select>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => bukaFormEdit(kamar)}
                        className="rounded-full bg-[#ECE7DF] px-3.5 py-1.5 text-[11px] font-semibold text-[#0D1E2B] hover:bg-[#E0D9CE] sm:flex sm:h-8 sm:w-8 sm:items-center sm:justify-center sm:p-0"
                        aria-label="Edit kamar"
                      >
                        <span className="sm:hidden">Edit Unit</span>
                        <Pencil className="hidden h-3.5 w-3.5 sm:block" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setKamarHapus(kamar)}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FBEAE8] text-[#B33A3A] hover:bg-[#F5D6D2]"
                        aria-label="Hapus kamar"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {modeForm && (
        <ModalFormKamar
          mode={modeForm}
          kamarAwal={kamarEdit}
          onTutup={tutupForm}
          onSimpan={handleSimpanKamar}
        />
      )}

      {kamarHapus && (
        <ModalHapusKamar
          kamar={kamarHapus}
          onBatal={() => setKamarHapus(null)}
          onKonfirmasi={konfirmasiHapus}
        />
      )}
    </div>
  );
}