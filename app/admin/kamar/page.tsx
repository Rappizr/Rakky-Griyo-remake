"use client";

import { useMemo, useState } from "react";
import { Plus, Search, Pencil, Trash2, ImagePlus, Menu } from "lucide-react";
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
  const [kamarTerpilihId, setKamarTerpilihId] = useState<string>("1");
  const [cari, setCari] = useState("");
  const [filterStatus, setFilterStatus] = useState<"semua" | StatusKamar>(
    "semua"
  );
  const [pesanSimpan, setPesanSimpan] = useState("");

  const kamarAktif = useMemo(
    () => daftarKamar.find((k) => k.id === kamarTerpilihId) ?? daftarKamar[0],
    [daftarKamar, kamarTerpilihId]
  );

  const kamarTersaring = useMemo(() => {
    return daftarKamar.filter((k) => {
      const cocokStatus = filterStatus === "semua" || k.status === filterStatus;
      const q = cari.toLowerCase().trim();
      const cocokCari = !q || k.nama.toLowerCase().includes(q);
      return cocokStatus && cocokCari;
    });
  }, [daftarKamar, filterStatus, cari]);

  const updateField = (patch: Partial<KamarItem>) => {
    if (!kamarAktif) return;
    setDaftarKamar((prev) =>
      prev.map((k) => (k.id === kamarAktif.id ? { ...k, ...patch } : k))
    );
  };

  const toggleFasilitas = (fas: string) => {
    if (!kamarAktif) return;
    const ada = kamarAktif.fasilitas.includes(fas);
    updateField({
      fasilitas: ada
        ? kamarAktif.fasilitas.filter((f) => f !== fas)
        : [...kamarAktif.fasilitas, fas],
    });
  };

  const simpanPerubahan = () => {
    setPesanSimpan("Perubahan berhasil disimpan.");
    setTimeout(() => setPesanSimpan(""), 2000);
  };

  return (
    <div className="flex min-h-screen bg-[#F5F2EC] text-[#0D1E2B]">
      <AdminSidebar
        terbuka={sidebarTerbuka}
        onTutup={() => setSidebarTerbuka(false)}
      />

      {/* KONTEN UTAMA */}
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          {/* Kolom Kiri: Daftar Unit Kamar */}
          <div className="xl:col-span-7">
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
                    Ubah status ketersediaan, tarif, dan foto kamar secara
                    instan.
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-[#0D1E2B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#193042]"
              >
                <Plus className="h-3.5 w-3.5" />
                Tambah Kamar Baru
              </button>
            </div>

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

            {/* List Kamar */}
            <div className="mt-4 space-y-3">
              {kamarTersaring.map((kamar) => (
                <div
                  key={kamar.id}
                  onClick={() => setKamarTerpilihId(kamar.id)}
                  className={`flex cursor-pointer flex-wrap items-center justify-between gap-3 rounded-3xl border bg-[#FAF8F4] p-3.5 shadow-xs transition sm:flex-nowrap ${
                    kamarAktif?.id === kamar.id
                      ? "border-[#0D1E2B]/30 ring-1 ring-[#0D1E2B]/10"
                      : "border-[#0D1E2B]/8 hover:border-[#0D1E2B]/20"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <img
                      src={kamar.foto}
                      alt={kamar.nama}
                      className="h-16 w-20 shrink-0 rounded-2xl object-cover"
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
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={kamar.status}
                      onClick={(e) => e.stopPropagation()}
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
                      onClick={() => setKamarTerpilihId(kamar.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ECE7DF] hover:bg-[#E0D9CE]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDaftarKamar((prev) =>
                          prev.filter((item) => item.id !== kamar.id)
                        );
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FBEAE8] text-[#B33A3A] hover:bg-[#F5D6D2]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Kolom Kanan: Panel Edit Kamar */}
          {kamarAktif && (
            <div className="xl:col-span-5">
              <div className="sticky top-6 rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-6 shadow-xs">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-lg font-bold">
                    Edit: {kamarAktif.nama}
                  </h2>
                  <span className="rounded-full bg-[#F8EBD8] px-3 py-1 text-[10px] font-semibold text-[#9A6A2C]">
                    Cover Aktif
                  </span>
                </div>

                {/* Galeri Foto Kamar */}
                <p className="mt-4 text-[11px] font-semibold text-[#0D1E2B]/75">
                  Galeri Foto Kamar (3/12)
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2.5">
                  <div className="relative h-22 overflow-hidden rounded-2xl">
                    <img
                      src={kamarAktif.foto}
                      alt="Cover"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-1.5 top-1.5 rounded-full bg-[#D4A373] px-2 py-0.5 text-[9px] font-bold text-[#0D1E2B]">
                      ★ Cover
                    </span>
                  </div>
                  <div className="h-22 overflow-hidden rounded-2xl">
                    <img
                      src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=400&q=80"
                      alt="Kamar mandi"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <button
                    type="button"
                    className="flex h-22 flex-col items-center justify-center gap-1 rounded-2xl border border-dashed border-[#0D1E2B]/25 bg-[#F3EFE8]/70 text-[10px] font-medium text-[#0D1E2B]/65 hover:border-[#0D1E2B]/50"
                  >
                    <ImagePlus className="h-4 w-4" />
                    Tambah
                  </button>
                </div>

                {/* Input Nama & Harga */}
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
                      Nama / Nomor Kamar
                    </label>
                    <input
                      type="text"
                      value={kamarAktif.nama}
                      onChange={(e) => updateField({ nama: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
                      Harga / Bulan (Rp)
                    </label>
                    <input
                      type="number"
                      value={kamarAktif.harga}
                      onChange={(e) =>
                        updateField({ harga: Number(e.target.value || 0) })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
                    />
                  </div>
                </div>

                {/* Fasilitas Termasuk */}
                <p className="mt-5 text-[11px] font-semibold text-[#0D1E2B]/75">
                  Fasilitas Termasuk
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {SEMUA_FASILITAS.map((fas) => {
                    const aktif = kamarAktif.fasilitas.includes(fas);
                    return (
                      <button
                        key={fas}
                        type="button"
                        onClick={() => toggleFasilitas(fas)}
                        className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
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

                {pesanSimpan && (
                  <p className="mt-4 rounded-xl bg-[#D9F2E2] px-3 py-2 text-[11px] font-semibold text-[#1C6E4B]">
                    {pesanSimpan}
                  </p>
                )}

                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPesanSimpan("Simulasi gagal menyimpan.")}
                    className="rounded-full bg-[#FBEAE8] py-2.5 text-xs font-semibold text-[#B33A3A] transition hover:bg-[#F5D6D2]"
                  >
                    Simulasi Gagal
                  </button>
                  <button
                    type="button"
                    onClick={simpanPerubahan}
                    className="rounded-full bg-[#0D1E2B] py-2.5 text-xs font-semibold text-white transition hover:bg-[#193042]"
                  >
                    Simpan Perubahan
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}