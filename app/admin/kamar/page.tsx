"use client";

import { useMemo, useState } from "react";
import { Plus, Search, Pencil, Trash2, Menu, X, Check } from "lucide-react";
import { AdminSidebar } from "@/app/admin/AdminSidebar";

type StatusKamar = "Tersedia" | "Terisi";

interface KamarItem {
  id: string;
  nama: string;
  info: string;
  harga: number;
  status: StatusKamar;
  foto: string;
  fasilitas: string[];
}

const DATA_AWAL_KAMAR: KamarItem[] = [
  {
    id: "1",
    nama: "Kamar VIP Suite A1",
    info: "Lantai 2 • 4m x 5m",
    harga: 2400000,
    status: "Tersedia",
    foto: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=400&q=80",
    fasilitas: ["AC Inverter", "WiFi 100Mbps", "KM Dalam", "Water Heater"],
  },
  {
    id: "2",
    nama: "Kamar Deluxe B3",
    info: "Lantai 1 • 3.5m x 4m",
    harga: 1850000,
    status: "Tersedia",
    foto: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=400&q=80",
    fasilitas: ["AC Inverter", "WiFi 100Mbps", "KM Dalam"],
  },
  {
    id: "3",
    nama: "Kamar Standar C2",
    info: "Lantai 1 • 3m x 3.5m",
    harga: 1450000,
    status: "Terisi",
    foto: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=400&q=80",
    fasilitas: ["WiFi 100Mbps", "KM Dalam"],
  },
];

const SEMUA_FASILITAS = [
  "AC Inverter",
  "WiFi 100Mbps",
  "KM Dalam",
  "Water Heater",
  "Balkon",
];

const FOTO_DEFAULT =
  "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=400&q=80";

function formatRupiah(nominal: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nominal);
}

export default function AdminKamarPage() {
  const [sidebarTerbuka, setSidebarTerbuka] = useState(false);
  const [daftarKamar, setDaftarKamar] = useState<KamarItem[]>(DATA_AWAL_KAMAR);
  const [cari, setCari] = useState("");
  const [filterStatus, setFilterStatus] = useState<"semua" | StatusKamar>(
    "semua"
  );

  // State modal pop-up (untuk Tambah & Edit)
  const [modeForm, setModeForm] = useState<"tambah" | "edit" | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [formNama, setFormNama] = useState("");
  const [formInfo, setFormInfo] = useState("");
  const [formHarga, setFormHarga] = useState("");
  const [formStatus, setFormStatus] = useState<StatusKamar>("Tersedia");
  const [formFoto, setFormFoto] = useState(FOTO_DEFAULT);
  const [formFasilitas, setFormFasilitas] = useState<string[]>([]);

  // Konfirmasi hapus inline
  const [hapusKonfirmasiId, setHapusKonfirmasiId] = useState<string | null>(
    null
  );
  const [pesanNotif, setPesanNotif] = useState("");

  const kamarTersaring = useMemo(() => {
    return daftarKamar.filter((k) => {
      const cocokStatus = filterStatus === "semua" || k.status === filterStatus;
      const q = cari.toLowerCase().trim();
      const cocokCari =
        !q ||
        k.nama.toLowerCase().includes(q) ||
        k.info.toLowerCase().includes(q);
      return cocokStatus && cocokCari;
    });
  }, [daftarKamar, filterStatus, cari]);

  const tampilkanNotif = (teks: string) => {
    setPesanNotif(teks);
    setTimeout(() => setPesanNotif(""), 2500);
  };

  const bukaFormTambah = () => {
    setModeForm("tambah");
    setEditId(null);
    setFormNama("");
    setFormInfo("Lantai 1 • 3m x 4m");
    setFormHarga("1500000");
    setFormStatus("Tersedia");
    setFormFoto(FOTO_DEFAULT);
    setFormFasilitas(["WiFi 100Mbps", "KM Dalam"]);
  };

  const bukaFormEdit = (kamar: KamarItem) => {
    setModeForm("edit");
    setEditId(kamar.id);
    setFormNama(kamar.nama);
    setFormInfo(kamar.info);
    setFormHarga(String(kamar.harga));
    setFormStatus(kamar.status);
    setFormFoto(kamar.foto);
    setFormFasilitas(kamar.fasilitas);
  };

  const tutupForm = () => {
    setModeForm(null);
    setEditId(null);
  };

  const toggleFasilitasForm = (fas: string) => {
    setFormFasilitas((prev) =>
      prev.includes(fas) ? prev.filter((f) => f !== fas) : [...prev, fas]
    );
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formNama.trim()) return;

    if (modeForm === "tambah") {
      const kamarBaru: KamarItem = {
        id: String(Date.now()),
        nama: formNama.trim(),
        info: formInfo.trim() || "Lantai 1 • 3m x 4m",
        harga: Number(formHarga) || 0,
        status: formStatus,
        foto: formFoto.trim() || FOTO_DEFAULT,
        fasilitas: formFasilitas,
      };
      setDaftarKamar((prev) => [kamarBaru, ...prev]);
      tampilkanNotif("Kamar baru berhasil ditambahkan.");
    } else if (modeForm === "edit" && editId) {
      setDaftarKamar((prev) =>
        prev.map((k) =>
          k.id === editId
            ? {
                ...k,
                nama: formNama.trim(),
                info: formInfo.trim() || k.info,
                harga: Number(formHarga) || 0,
                status: formStatus,
                foto: formFoto.trim() || FOTO_DEFAULT,
                fasilitas: formFasilitas,
              }
            : k
        )
      );
      tampilkanNotif("Perubahan kamar berhasil disimpan.");
    }

    tutupForm();
  };

  const konfirmasiHapus = (id: string) => {
    setDaftarKamar((prev) => prev.filter((item) => item.id !== id));
    setHapusKonfirmasiId(null);
    if (editId === id) tutupForm();
    tampilkanNotif("Kamar berhasil dihapus.");
  };

  return (
    <div className="flex min-h-screen bg-[#F5F2EC] text-[#0D1E2B]">
      <AdminSidebar
        terbuka={sidebarTerbuka}
        onTutup={() => setSidebarTerbuka(false)}
      />

      {/* KONTEN UTAMA */}
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {/* Header */}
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
                Kelola Unit Kamar
              </h1>
              <p className="mt-1 text-xs text-[#0D1E2B]/65">
                Tambah, edit, hapus, dan ubah status ketersediaan kamar secara
                instan.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={bukaFormTambah}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#193042]"
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah Kamar Baru
          </button>
        </div>

        {/* Notifikasi Inline */}
        {pesanNotif && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-[#D9F2E2] px-4 py-2.5 text-xs font-semibold text-[#1C6E4B]">
            <Check className="h-4 w-4" />
            {pesanNotif}
          </div>
        )}

        {/* Search & Filter */}
        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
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
            className="rounded-full border border-[#0D1E2B]/15 bg-white px-4 py-2.5 text-xs font-medium outline-none"
          >
            <option value="semua">Semua Status</option>
            <option value="Tersedia">Tersedia</option>
            <option value="Terisi">Terisi</option>
          </select>
        </div>

        {/* List Kamar (Full Width) */}
        <div className="mt-4 space-y-3">
          {kamarTersaring.length === 0 ? (
            <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-8 text-center text-xs text-[#0D1E2B]/60">
              Tidak ada kamar yang cocok dengan pencarian.
            </div>
          ) : (
            kamarTersaring.map((kamar) => (
              <div
                key={kamar.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-4 shadow-xs transition hover:border-[#0D1E2B]/20 sm:flex-nowrap"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={kamar.foto}
                    alt={kamar.nama}
                    className="h-18 w-24 shrink-0 rounded-2xl object-cover"
                  />
                  <div>
                    <p className="text-[11px] font-medium text-[#9A6A2C]">
                      {kamar.info}
                    </p>
                    <p className="font-serif text-base font-bold">
                      {kamar.nama}
                    </p>
                    <p className="text-xs font-semibold text-[#0D1E2B]">
                      {formatRupiah(kamar.harga)}
                      <span className="font-normal text-[#0D1E2B]/55">
                        /bln
                      </span>
                    </p>
                    {kamar.fasilitas.length > 0 && (
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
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

                <div className="flex items-center gap-2">
                  <select
                    value={kamar.status}
                    onChange={(e) =>
                      setDaftarKamar((prev) =>
                        prev.map((item) =>
                          item.id === kamar.id
                            ? {
                                ...item,
                                status: e.target.value as StatusKamar,
                              }
                            : item
                        )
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

                  <button
                    type="button"
                    onClick={() => bukaFormEdit(kamar)}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ECE7DF] hover:bg-[#E0D9CE]"
                    aria-label="Edit kamar"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>

                  {hapusKonfirmasiId === kamar.id ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => konfirmasiHapus(kamar.id)}
                        className="rounded-full bg-[#B33A3A] px-3 py-1.5 text-[10px] font-semibold text-white hover:bg-[#962f2f]"
                      >
                        Hapus
                      </button>
                      <button
                        type="button"
                        onClick={() => setHapusKonfirmasiId(null)}
                        className="rounded-full bg-[#ECE7DF] px-3 py-1.5 text-[10px] font-semibold text-[#0D1E2B]"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setHapusKonfirmasiId(kamar.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FBEAE8] text-[#B33A3A] hover:bg-[#F5D6D2]"
                      aria-label="Hapus kamar"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* MODAL POP-UP TAMBAH / EDIT */}
      {modeForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={tutupForm}
        >
          <form
            onSubmit={handleSubmitForm}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#0D1E2B]/12 bg-[#FAF8F4] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-lg font-bold">
                {modeForm === "tambah" ? "Tambah Kamar Baru" : "Edit Data Kamar"}
              </h2>
              <button
                type="button"
                onClick={tutupForm}
                className="rounded-full p-1.5 text-[#0D1E2B]/60 hover:bg-[#ECE7DF]"
                aria-label="Tutup form"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
                  Nama / Nomor Kamar
                </label>
                <input
                  type="text"
                  required
                  value={formNama}
                  onChange={(e) => setFormNama(e.target.value)}
                  placeholder="Contoh: Kamar VIP A2"
                  className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
                  Lantai &amp; Ukuran
                </label>
                <input
                  type="text"
                  value={formInfo}
                  onChange={(e) => setFormInfo(e.target.value)}
                  placeholder="Lantai 1 • 3m x 4m"
                  className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
                  Harga / Bulan (Rp)
                </label>
                <input
                  type="number"
                  required
                  min={0}
                  value={formHarga}
                  onChange={(e) => setFormHarga(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
                  Status Kamar
                </label>
                <select
                  value={formStatus}
                  onChange={(e) =>
                    setFormStatus(e.target.value as StatusKamar)
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs font-medium outline-none focus:border-[#0D1E2B] focus:bg-white"
                >
                  <option value="Tersedia">Tersedia</option>
                  <option value="Terisi">Terisi</option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
                URL Foto Kamar
              </label>
              <input
                type="text"
                value={formFoto}
                onChange={(e) => setFormFoto(e.target.value)}
                placeholder="https://..."
                className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
              />
            </div>

            <div className="mt-4">
              <p className="text-[11px] font-semibold text-[#0D1E2B]/75">
                Fasilitas Termasuk
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {SEMUA_FASILITAS.map((fas) => {
                  const aktif = formFasilitas.includes(fas);
                  return (
                    <button
                      key={fas}
                      type="button"
                      onClick={() => toggleFasilitasForm(fas)}
                      className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition ${
                        aktif
                          ? "bg-[#0D1E2B] text-white"
                          : "bg-[#EAE5DC] text-[#0D1E2B]/70 hover:bg-[#DDD5C8]"
                      }`}
                    >
                      {fas}
                    </button>
                  );
                })}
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
                {modeForm === "tambah" ? "Simpan Kamar" : "Simpan Perubahan"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}