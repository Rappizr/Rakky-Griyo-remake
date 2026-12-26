"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Wind,
  Wifi,
  Tv,
  Bath,
  Droplets,
  ShieldCheck,
  Clock,
  Users,
  Images,
  MessageCircle,
  Sparkles,
  X,
  Star,
} from "lucide-react";

type TabKey = "kamar" | "mandi" | "peraturan" | "ulasan";

type DurasiOption = {
  id: string;
  label: string;
  shortLabel: string;
  bulan: number;
  diskon: number;
};

const DURASI_OPTIONS: DurasiOption[] = [
  { id: "1", label: "1 Bulan", shortLabel: "1 Bln", bulan: 1, diskon: 0 },
  { id: "3", label: "3 Bulan", shortLabel: "3 Bln", bulan: 3, diskon: 0.05 },
  { id: "6", label: "6 Bulan", shortLabel: "6 Bln", bulan: 6, diskon: 0.1 },
  { id: "12", label: "1 Tahun", shortLabel: "1 Thn", bulan: 12, diskon: 0.15 },
];

// Foto dummy Unsplash (pakai <img> langsung supaya selalu tampil)
const FOTO_KAMAR = [
  {
    src: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
    alt: "Kamar VIP Suite A1 tampak utama",
  },
  {
    src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
    alt: "Kamar mandi dalam ber-water heater",
  },
  {
    src: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80",
    alt: "Sudut meja kerja dan jendela taman",
  },
  {
    src: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80",
    alt: "Area komunal dan dapur bersama",
  },
  {
    src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    alt: "Fasad bangunan Rakky Griyo Asri",
  },
];

const FASILITAS_KAMAR_DESKTOP = [
  {
    icon: BedDouble,
    judul: "Kasur Queen 160x200",
    deskripsi: "Springbed orthopedic + sprei katun",
  },
  {
    icon: Wind,
    judul: "AC Inverter 1 PK",
    deskripsi: "Hemat listrik & senyap",
  },
  {
    icon: Wifi,
    judul: "WiFi Dedicated 100Mbps",
    deskripsi: "Access point per lantai",
  },
  {
    icon: Tv,
    judul: 'Smart TV 43" & Meja Kerja',
    deskripsi: "Kursi ergonomis & lemari 2 pintu",
  },
];

const FASILITAS_KAMAR_MOBILE = [
  { icon: BedDouble, label: "Kasur Queen" },
  { icon: Wind, label: "AC Inverter" },
  { icon: Wifi, label: "WiFi 100Mbps" },
  { icon: Droplets, label: "Water Heater" },
];

const FASILITAS_MANDI = [
  {
    icon: Bath,
    judul: "Kamar Mandi Dalam",
    deskripsi: "Kloset duduk & shower terpisah",
  },
  {
    icon: Droplets,
    judul: "Water Heater",
    deskripsi: "Air panas otomatis 24 jam",
  },
];

const PERATURAN_KOST = [
  {
    icon: Clock,
    judul: "Bebas Jam Malam",
    deskripsi: "Akses gerbang & kamar memakai kartu RFID / PIN",
  },
  {
    icon: Users,
    judul: "Tamu Berkunjung",
    deskripsi: "Tamu lawan jenis hanya di area komunal hingga pukul 22.00",
  },
  {
    icon: ShieldCheck,
    judul: "Keamanan & Kebersihan",
    deskripsi: "Dilarang merokok di dalam kamar & menjaga ketenangan",
  },
];

const ULASAN_PENGHUNI = [
  {
    nama: "Rina P.",
    durasi: "Penghuni 8 bulan",
    komentar: "Kamar bersih, pencahayaan bagus, dan WiFi kencang buat kerja remote.",
  },
  {
    nama: "Dimas A.",
    durasi: "Penghuni 1 tahun",
    komentar: "Lingkungan tenang, parkir aman, dan pemilik sangat responsif.",
  },
];

const HARGA_DASAR_BULANAN = 2400000;
const DEPOSIT_KEAMANAN = 500000;

function formatRupiah(nominal: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nominal);
}

function formatTanggalIndo(dateStr: string) {
  if (!dateStr) return "-";
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function RoomDetailClient() {
  const [activeTab, setActiveTab] = useState<TabKey>("kamar");
  const [durasiId, setDurasiId] = useState<string>("1");
  const [tanggalMasuk, setTanggalMasuk] = useState<string>("2026-12-01");
  const [modalGaleri, setModalGaleri] = useState<boolean>(false);

  const durasiAktif = useMemo(
    () => DURASI_OPTIONS.find((d) => d.id === durasiId) ?? DURASI_OPTIONS[0],
    [durasiId]
  );

  const kalkulasi = useMemo(() => {
    const subtotalNormal = HARGA_DASAR_BULANAN * durasiAktif.bulan;
    const potongan = Math.round(subtotalNormal * durasiAktif.diskon);
    const biayaSewa = subtotalNormal - potongan;
    const totalPembayaran = biayaSewa + DEPOSIT_KEAMANAN;

    let checkoutLabel = "-";
    if (tanggalMasuk) {
      const d = new Date(`${tanggalMasuk}T00:00:00`);
      if (!Number.isNaN(d.getTime())) {
        d.setMonth(d.getMonth() + durasiAktif.bulan);
        checkoutLabel = formatTanggalIndo(d.toISOString().split("T")[0]);
      }
    }

    return {
      biayaSewa,
      potongan,
      totalPembayaran,
      checkoutLabel,
    };
  }, [durasiAktif, tanggalMasuk]);

  const pesanWa = encodeURIComponent(
    `Halo pemilik Rakky Griyo Asri, saya tertarik dengan Kamar VIP Suite A1 (RGA-A1-LT2) untuk durasi ${durasiAktif.label} mulai ${formatTanggalIndo(tanggalMasuk)}.`
  );

  return (
    <div className="min-h-screen bg-[#F5F2EC] pb-28 md:pb-16">
      {/* Header Khusus Mobile */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-[#0D1E2B]/8 bg-[#F5F2EC]/95 px-4 py-3 backdrop-blur-md md:hidden">
        <Link
          href="/#koleksi-kamar"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D1E2B]"
        >
          <ArrowLeft className="h-4 w-4" />
          Kamar VIP A1
        </Link>
        <a
          href={`https://wa.me/628883199088?text=${pesanWa}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#2E6F4E] bg-white px-3 py-1.5 text-xs font-semibold text-[#2E6F4E]"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          Tanya
        </a>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 md:pt-6 lg:px-8">
        {/* Bar Atas Khusus Desktop */}
        <div className="mb-5 hidden items-center justify-between text-sm md:flex">
          <Link
            href="/#koleksi-kamar"
            className="inline-flex items-center gap-2 font-medium text-[#0D1E2B]/80 transition hover:text-[#0D1E2B]"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Daftar Kamar
          </Link>
          <span className="font-mono text-xs tracking-wide text-[#0D1E2B]/60">
            UNIT: <strong className="text-[#0D1E2B]">RGA-A1-LT2</strong>
          </span>
        </div>

        {/* Galeri Foto Mobile (1 Kiri Besar + 2 Kanan Kecil) */}
        <section className="grid grid-cols-3 gap-2 md:hidden">
          <div className="relative col-span-2 h-64 overflow-hidden rounded-2xl bg-slate-200">
            <img
              src={FOTO_KAMAR[0].src}
              alt={FOTO_KAMAR[0].alt}
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={() => setModalGaleri(true)}
              className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#0D1E2B]/85 px-3 py-1.5 text-[10px] font-medium text-white backdrop-blur-sm"
            >
              <Sparkles className="h-3 w-3 text-[#E9B97C]" />
              Tour 360°
            </button>
          </div>
          <div className="flex flex-col gap-2">
            <div className="h-31 overflow-hidden rounded-2xl bg-slate-200">
              <img
                src={FOTO_KAMAR[1].src}
                alt={FOTO_KAMAR[1].alt}
                className="h-full w-full object-cover"
              />
            </div>
            <button
              type="button"
              onClick={() => setModalGaleri(true)}
              className="relative h-31 w-full overflow-hidden rounded-2xl bg-slate-200 text-left"
            >
              <img
                src={FOTO_KAMAR[3].src}
                alt={FOTO_KAMAR[3].alt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-[#0D1E2B]/50">
                <span className="text-xs font-semibold text-white">
                  +10 Foto
                </span>
              </div>
            </button>
          </div>
        </section>

        {/* Galeri Foto Desktop (5 Foto) */}
        <section className="hidden grid-cols-4 grid-rows-2 gap-3 md:grid">
          <div className="relative col-span-2 row-span-2 h-105 overflow-hidden rounded-2xl bg-slate-200">
            <img
              src={FOTO_KAMAR[0].src}
              alt={FOTO_KAMAR[0].alt}
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={() => setModalGaleri(true)}
              className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#0D1E2B]/75 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-sm transition hover:bg-[#0D1E2B]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#E9B97C]" />
              Virtual Tour 360°
            </button>
          </div>

          {FOTO_KAMAR.slice(1, 5).map((foto, idx) => (
            <div
              key={foto.src}
              className="relative h-51 overflow-hidden rounded-2xl bg-slate-200"
            >
              <img
                src={foto.src}
                alt={foto.alt}
                className="h-full w-full object-cover"
              />
              {idx === 3 && (
                <button
                  type="button"
                  onClick={() => setModalGaleri(true)}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#0D1E2B] shadow-md transition hover:bg-white"
                >
                  <Images className="h-3.5 w-3.5" />
                  Lihat Semua Foto (12)
                </button>
              )}
            </div>
          ))}
        </section>

        {/* Konten Utama */}
        <div className="mt-5 grid grid-cols-1 gap-6 md:mt-8 lg:grid-cols-12 lg:gap-8">
          {/* Kolom Kiri */}
          <div className="lg:col-span-7">
            {/* Badge Status */}
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9F2E2] px-3 py-1 font-semibold text-[#1C6E4B]">
                <span className="hidden h-1.5 w-1.5 rounded-full bg-[#1C6E4B] md:inline-block" />
                <span className="md:hidden">Tersedia</span>
                <span className="hidden md:inline">Tersedia Sekarang</span>
              </span>
              <span className="rounded-full bg-[#F8EBD8] px-3 py-1 font-semibold text-[#9A6A2C]">
                VIP Suite
              </span>
              <span className="text-[#9A6A2C] md:rounded-full md:bg-white/80 md:px-3 md:py-1 md:text-[#0D1E2B]/70 md:ring-1 md:ring-[#0D1E2B]/10">
                Lantai 2 • 4m x 5m
              </span>
            </div>

            <h1 className="mt-2.5 font-serif text-3xl font-bold tracking-tight text-[#0D1E2B] sm:text-4xl">
              Kamar VIP Suite A1
            </h1>
            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#0D1E2B]/75 sm:text-sm md:hidden">
              Ranjang Queen, Smart TV 43&quot;, AC Inverter, meja kerja ergonomis,
              &amp; KM dalam air panas.
            </p>
            <p className="mt-2.5 hidden max-w-2xl text-sm leading-relaxed text-[#0D1E2B]/75 md:block">
              Kamar tipe tertinggi dengan pencahayaan alami menghadap taman, ranjang
              Queen Size, Smart TV 43&quot;, meja kerja ergonomis, dan kamar mandi dalam
              ber-water heater.
            </p>

            {/* Simulasi Durasi Sewa (Khusus Mobile - sesuai Stitch) */}
            <div className="mt-5 rounded-2xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-4 lg:hidden">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0D1E2B]">
                  Simulasi Durasi Sewa
                </span>
                <span className="rounded-full bg-[#F8EBD8] px-2.5 py-0.5 text-[10px] font-semibold text-[#9A6A2C]">
                  Hemat 10%
                </span>
              </div>

              <input
                type="date"
                value={tanggalMasuk}
                onChange={(e) => setTanggalMasuk(e.target.value)}
                className="mt-3 w-full rounded-xl border border-[#0D1E2B]/15 bg-white px-3 py-2 text-xs text-[#0D1E2B] outline-none"
              />

              <div className="mt-3 grid grid-cols-4 gap-1.5">
                {DURASI_OPTIONS.map((opsi) => (
                  <button
                    key={opsi.id}
                    type="button"
                    onClick={() => setDurasiId(opsi.id)}
                    className={`rounded-full py-2 text-[11px] font-semibold transition ${
                      durasiId === opsi.id
                        ? "bg-[#0D1E2B] text-white"
                        : "bg-[#EAE5DC]/70 text-[#0D1E2B]/75"
                    }`}
                  >
                    {opsi.shortLabel}
                  </button>
                ))}
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-[#0D1E2B]/8 pt-2.5 text-[11px]">
                <span className="text-[#0D1E2B]/65">
                  Check-out:{" "}
                  <strong className="text-[#0D1E2B]">
                    {kalkulasi.checkoutLabel}
                  </strong>
                </span>
                <span className="text-[#0D1E2B]/65">+ Deposit Rp 500rb</span>
              </div>
            </div>

            {/* Tabs */}
            <div className="-mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-none sm:mx-0 sm:mt-7 sm:flex-wrap sm:px-0">
              {[
                { id: "kamar", label: "Fasilitas Kamar" },
                { id: "mandi", label: "Fasilitas Kamar Mandi", short: "Kamar Mandi" },
                { id: "peraturan", label: "Peraturan Kost", short: "Peraturan" },
                { id: "ulasan", label: "Ulasan Penghuni", short: "Ulasan" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as TabKey)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                    activeTab === tab.id
                      ? "bg-[#0D1E2B] text-white"
                      : "bg-[#EAE5DC] text-[#0D1E2B]/70 hover:bg-[#E0D9CD] hover:text-[#0D1E2B]"
                  }`}
                >
                  <span className="md:hidden">{tab.short ?? tab.label}</span>
                  <span className="hidden md:inline">{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Isi Tab */}
            <div className="mt-4">
              {activeTab === "kamar" && (
                <>
                  {/* Mobile: 2 kolom ringkas */}
                  <div className="grid grid-cols-2 gap-2.5 md:hidden">
                    {FASILITAS_KAMAR_MOBILE.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.label}
                          className="flex items-center gap-2.5 rounded-2xl border border-[#0D1E2B]/8 bg-white p-3"
                        >
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F5F2EC] text-[#0D1E2B]">
                            <Icon className="h-4 w-4" />
                          </div>
                          <span className="truncate text-xs font-semibold text-[#0D1E2B]">
                            {item.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Desktop: 2 kolom lengkap dengan deskripsi */}
                  <div className="hidden grid-cols-2 gap-3 md:grid">
                    {FASILITAS_KAMAR_DESKTOP.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.judul}
                          className="flex items-start gap-3.5 rounded-2xl border border-[#0D1E2B]/8 bg-white p-4"
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5F2EC] text-[#0D1E2B]">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="flex flex-col">
                            <p className="text-sm font-semibold text-[#0D1E2B]">
                              {item.judul}
                            </p>
                            <p className="mt-0.5 text-xs text-[#0D1E2B]/60">
                              {item.deskripsi}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {activeTab === "mandi" && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {FASILITAS_MANDI.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.judul}
                        className="flex items-start gap-3.5 rounded-2xl border border-[#0D1E2B]/8 bg-white p-4"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5F2EC] text-[#0D1E2B]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex flex-col">
                          <p className="text-sm font-semibold text-[#0D1E2B]">
                            {item.judul}
                          </p>
                          <p className="mt-0.5 text-xs text-[#0D1E2B]/60">
                            {item.deskripsi}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {activeTab === "peraturan" && (
                <div className="space-y-3">
                  {PERATURAN_KOST.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.judul}
                        className="flex items-start gap-3.5 rounded-2xl border border-[#0D1E2B]/8 bg-white p-4"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5F2EC] text-[#0D1E2B]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex flex-col">
                          <p className="text-sm font-semibold text-[#0D1E2B]">
                            {item.judul}
                          </p>
                          <p className="mt-0.5 text-xs text-[#0D1E2B]/60">
                            {item.deskripsi}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {activeTab === "ulasan" && (
                <div className="space-y-3">
                  {ULASAN_PENGHUNI.map((ulasan) => (
                    <div
                      key={ulasan.nama}
                      className="rounded-2xl border border-[#0D1E2B]/8 bg-white p-4"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-semibold text-[#0D1E2B]">
                            {ulasan.nama}
                          </p>
                          <p className="text-[11px] text-[#0D1E2B]/55">
                            {ulasan.durasi}
                          </p>
                        </div>
                        <div className="flex items-center gap-0.5 text-[#D99B4E]">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className="h-3.5 w-3.5 fill-current" />
                          ))}
                        </div>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#0D1E2B]/75">
                        &ldquo;{ulasan.komentar}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Kolom Kanan: Sticky Live Calculator (Khusus Desktop) */}
          <aside className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-24 rounded-3xl border border-[#0D1E2B]/10 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#0D1E2B]/60">
                  Tarif Sewa
                </span>
                <span className="rounded-full bg-[#F8EFE2] px-2.5 py-1 text-[11px] font-semibold text-[#9A6A2C]">
                  Hemat 10% (6 Bln)
                </span>
              </div>

              <p className="mt-1.5 font-serif text-3xl font-bold text-[#0D1E2B]">
                {formatRupiah(HARGA_DASAR_BULANAN)}
                <span className="ml-1 font-sans text-xs font-normal text-[#0D1E2B]/60">
                  /bulan
                </span>
              </p>

              <div className="mt-5">
                <label
                  htmlFor="tanggal-masuk-desktop"
                  className="block text-xs font-semibold text-[#0D1E2B]"
                >
                  Tanggal Mulai Masuk
                </label>
                <input
                  id="tanggal-masuk-desktop"
                  type="date"
                  value={tanggalMasuk}
                  onChange={(e) => setTanggalMasuk(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-white px-3.5 py-2.5 text-sm text-[#0D1E2B] outline-none focus:border-[#0D1E2B]"
                />
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold text-[#0D1E2B]">
                  Pilih Durasi Sewa
                </p>
                <div className="mt-2 grid grid-cols-4 gap-2">
                  {DURASI_OPTIONS.map((opsi) => (
                    <button
                      key={opsi.id}
                      type="button"
                      onClick={() => setDurasiId(opsi.id)}
                      className={`rounded-full py-2 text-[11px] font-semibold transition ${
                        durasiId === opsi.id
                          ? "bg-[#0D1E2B] text-white"
                          : "bg-[#F5F2EC] text-[#0D1E2B]/75 hover:bg-[#EAE5DC]"
                      }`}
                    >
                      {opsi.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 space-y-2.5 rounded-2xl bg-[#F8F6F2] p-4 text-xs">
                <div className="flex items-center justify-between text-[#0D1E2B]/70">
                  <span>Perkiraan Check-out</span>
                  <span className="font-semibold text-[#0D1E2B]">
                    {kalkulasi.checkoutLabel}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#0D1E2B]/70">
                  <span>Biaya Sewa ({durasiAktif.label})</span>
                  <span className="font-semibold text-[#0D1E2B]">
                    {formatRupiah(kalkulasi.biayaSewa)}
                  </span>
                </div>
                {kalkulasi.potongan > 0 && (
                  <div className="flex items-center justify-between text-[#1C6E4B]">
                    <span>
                      Diskon Durasi ({Math.round(durasiAktif.diskon * 100)}%)
                    </span>
                    <span className="font-semibold">
                      -{formatRupiah(kalkulasi.potongan)}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between text-[#0D1E2B]/70">
                  <span>Deposit Keamanan (Dikembalikan)</span>
                  <span className="font-semibold text-[#0D1E2B]">
                    {formatRupiah(DEPOSIT_KEAMANAN)}
                  </span>
                </div>

                <div className="border-t border-[#0D1E2B]/10 pt-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-[#0D1E2B]">
                      Total Pembayaran
                    </span>
                    <span className="font-serif text-lg font-bold text-[#0D1E2B]">
                      {formatRupiah(kalkulasi.totalPembayaran)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                <Link
                  href={`/checkout?unit=RGA-A1-LT2&durasi=${durasiAktif.bulan}&mulai=${tanggalMasuk}`}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0D1E2B] py-3 text-sm font-semibold text-white transition hover:bg-[#193042]"
                >
                  Pesan Kamar Sekarang
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`https://wa.me/628883199088?text=${pesanWa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-[#0D1E2B]/20 bg-white py-3 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#F5F2EC]"
                >
                  <MessageCircle className="h-4 w-4 text-[#2E6F4E]" />
                  Tanya Pemilik (0888-3199-088)
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Sticky Bottom Bar (Khusus Mobile) */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between border-t border-[#0D1E2B]/10 bg-white/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div>
          <p className="text-[10px] text-[#0D1E2B]/60">
            Total ({durasiAktif.shortLabel} + Deposit)
          </p>
          <p className="font-serif text-lg font-bold text-[#0D1E2B]">
            {formatRupiah(kalkulasi.totalPembayaran)}
          </p>
        </div>
        <Link
          href={`/checkout?unit=RGA-A1-LT2&durasi=${durasiAktif.bulan}&mulai=${tanggalMasuk}`}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white"
        >
          Pesan Sekarang
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Modal Galeri */}
      {modalGaleri && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setModalGaleri(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-[#F5F2EC] p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#0D1E2B]">
                Galeri Kamar VIP Suite A1
              </h2>
              <button
                type="button"
                onClick={() => setModalGaleri(false)}
                className="rounded-full p-1.5 text-[#0D1E2B] hover:bg-black/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {FOTO_KAMAR.map((foto) => (
                <div
                  key={foto.src}
                  className="h-56 overflow-hidden rounded-xl bg-slate-200"
                >
                  <img
                    src={foto.src}
                    alt={foto.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}