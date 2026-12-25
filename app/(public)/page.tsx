"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  ChevronRight,
  ChevronDown,
  ShieldCheck,
  Video,
  MessageCircle,
  Calendar,
  ExternalLink,
} from "lucide-react";
import { ROOMS, FAQS, FLOOR_PLAN_ROOMS } from "@/data/rooms";

function formatRupiah(nominal: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nominal);
}

export default function HalamanBeranda() {
  const [durasiSewa, setDurasiSewa] = useState("1 Bln");
  const [skemaSewa, setSkemaSewa] = useState<"Kost" | "Kontrak">("Kost");
  const [filterStatus, setFilterStatus] = useState<"Semua" | "Tersedia">("Semua");
  const [lantaiAktif, setLantaiAktif] = useState<1 | 2>(1);
  const [kodeKamarDenah, setKodeKamarDenah] = useState("A1");
  const [indeksFaqTerbuka, setIndeksFaqTerbuka] = useState<number | null>(0);
  const [petaDimuat, setPetaDimuat] = useState(false);
  const refWadahPeta = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const elemen = refWadahPeta.current;
    if (!elemen) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPetaDimuat(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(elemen);
    return () => observer.disconnect();
  }, []);

  const kamarUtama = ROOMS[0];
  const kamarSamping = ROOMS.slice(1, 3);
  const daftarKamarLainnya = ROOMS.slice(3, 6).filter((kamar) => {
    if (filterStatus === "Tersedia") return kamar.status === "Tersedia";
    return true;
  });

  const kamarDenahTerpilih =
    FLOOR_PLAN_ROOMS.find((kamar) => kamar.code === kodeKamarDenah) || FLOOR_PLAN_ROOMS[0];

  const tampilkanHarga = (hargaBulan: number, hargaTahun: number) =>
    skemaSewa === "Kost" ? formatRupiah(hargaBulan) : formatRupiah(hargaTahun);
  const satuanHarga = skemaSewa === "Kost" ? "/bln" : "/thn";

  return (
    <div className="pb-24 md:pb-16">
      {/* 1. BAGIAN HERO */}
      <section className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-[#0D1E2B] text-white shadow-xl sm:rounded-3xl">
          <Image
            src="/images/hero/Hero1.png"
            alt="Rakky Griyo Asri"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-linear-to-r from-[#0D1E2B]/90 via-[#0D1E2B]/70 to-[#0D1E2B]/30" />

          <div className="relative z-10 flex min-h-96 flex-col justify-between p-5 sm:min-h-105 sm:p-10 lg:p-14">
            {/* Lencana Atas */}
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-medium backdrop-blur sm:px-3.5 sm:text-[11px]">
                <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                3 Unit Tersedia • Ds. Jiyu, Kec. Kutorejo
              </span>
              <span className="hidden rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[11px] text-slate-300 sm:inline-block">
                ← 01 / 02 →
              </span>
            </div>

            {/* Teks Utama Hero */}
            <div className="mt-8 flex flex-col gap-5 sm:mt-12 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E9B97C] sm:text-[11px]">
                  01 / Arsitektur Eksterior &amp; Taman Tropis
                </p>
                <h1 className="mt-2.5 text-3xl font-bold leading-tight tracking-tight sm:mt-3 sm:text-5xl">
                  Hunian Eksklusif Rasa{" "}
                  <span className="font-serif italic text-[#E9B97C]">Resort</span> di Kutorejo
                </h1>
                <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:mt-4 sm:text-sm">
                  Boutique kost &amp; kontrakan satu pintu dengan Smart Door Lock, WiFi 100Mbps, dan
                  reservasi transparan langsung dari pemilik.
                </p>
              </div>
              <a
                href="#koleksi-kamar"
                className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-medium transition hover:bg-white/20 sm:px-5 sm:py-2.5"
              >
                Jelajahi Pilihan Rumah ↓
              </a>
            </div>

            {/* Bilah Pencarian & Filter Cepat */}
            <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-[#0A1721]/90 p-3 backdrop-blur sm:mt-8 md:grid-cols-12 md:items-center">
              <div className="flex items-center gap-2.5 rounded-xl bg-white/5 px-3.5 py-2.5 md:col-span-3">
                <Calendar className="h-4 w-4 shrink-0 text-[#E9B97C]" />
                <div>
                  <p className="text-[10px] text-slate-400">Tanggal Check-in</p>
                  <p className="text-xs font-medium">27/01/2026</p>
                </div>
              </div>

              <div className="px-1 md:col-span-4 md:px-2">
                <p className="mb-1.5 text-[10px] text-slate-400">Durasi Sewa</p>
                <div className="grid grid-cols-4 gap-1.5 sm:flex sm:flex-wrap">
                  {["1 Bln", "3 Bln", "6 Bln", "1 Thn"].map((pilihanDurasi) => (
                    <button
                      key={pilihanDurasi}
                      type="button"
                      onClick={() => {
                        setDurasiSewa(pilihanDurasi);
                        setSkemaSewa(pilihanDurasi === "1 Thn" ? "Kontrak" : "Kost");
                      }}
                      className={`rounded-full px-2 py-1.5 text-[11px] font-medium transition sm:px-3 sm:py-1 ${
                        durasiSewa === pilihanDurasi
                          ? "bg-[#E9B97C] text-[#0D1E2B]"
                          : "bg-white/5 text-slate-300 hover:bg-white/10"
                      }`}
                    >
                      {pilihanDurasi}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-white/5 px-3.5 py-2 md:col-span-3">
                <p className="text-[10px] text-slate-400">Skema Sewa</p>
                <select
                  value={skemaSewa}
                  onChange={(e) => setSkemaSewa(e.target.value as "Kost" | "Kontrak")}
                  className="w-full bg-transparent text-xs font-medium text-white outline-none"
                >
                  <option value="Kost" className="text-black">
                    Kost (Bulanan)
                  </option>
                  <option value="Kontrak" className="text-black">
                    Kontrak (Tahunan)
                  </option>
                </select>
              </div>

              <div className="md:col-span-2">
                <a
                  href="#koleksi-kamar"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E9B97C] px-4 py-3 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#dfb070]"
                >
                  <Search className="h-3.5 w-3.5" />
                  Cek Unit
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PILIHAN RUMAH SIAP HUNI */}
      <section id="koleksi-kamar" className="mx-auto mt-12 max-w-7xl px-4 sm:mt-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#9C6F3E]">
              01 — Pilihan Hunian
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#0D1E2B] sm:text-3xl">
              Pilihan Rumah Siap Huni
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Setiap unit dapat disewa dengan skema Kost (bulanan) maupun Kontrak (tahunan).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex gap-1 rounded-full border border-slate-200 bg-white p-1">
              {(["Kost", "Kontrak"] as const).map((skema) => (
                <button
                  key={skema}
                  type="button"
                  onClick={() => setSkemaSewa(skema)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    skemaSewa === skema
                      ? "bg-[#E9B97C] text-[#0D1E2B]"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {skema}
                </button>
              ))}
            </div>

            <div className="flex gap-1 rounded-full border border-slate-200 bg-white p-1">
              {(["Semua", "Tersedia"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilterStatus(tab)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    filterStatus === tab
                      ? "bg-[#0D1E2B] text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid Mobile 2 Kolom Overlay */}
        <div className="mt-6 grid grid-cols-2 gap-3 lg:hidden">
          {ROOMS.filter((kamar) =>
            filterStatus === "Tersedia" ? kamar.status === "Tersedia" : true
          ).map((kamar) => (
            <div
              key={kamar.id}
              className="relative flex min-h-56 flex-col justify-between overflow-hidden rounded-2xl bg-[#0D1E2B] p-3 text-white shadow-sm"
            >
              <Image
                src={kamar.image}
                alt={kamar.name}
                fill
                sizes="50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#0D1E2B]/95 via-[#0D1E2B]/40 to-[#0D1E2B]/20" />

              <div className="relative z-10 flex items-center justify-between gap-1">
                <span
                  className={`rounded-full px-2 py-0.5 text-[9px] font-semibold backdrop-blur ${
                    kamar.status === "Tersedia"
                      ? "bg-emerald-500/80 text-white"
                      : "bg-slate-800/80 text-slate-200"
                  }`}
                >
                  ● {kamar.status}
                </span>
                <span className="rounded-full bg-[#E9B97C] px-2 py-0.5 text-[9px] font-semibold text-[#0D1E2B]">
                  Lt.{kamar.floor}
                </span>
              </div>

              <div className="relative z-10 mt-auto">
                <p className="text-[9px] text-slate-300">
                  {kamar.areaSqm}m² • Kost / Kontrak
                </p>
                <h4 className="mt-0.5 text-sm font-bold leading-tight">{kamar.name}</h4>
                <p className="mt-0.5 text-xs font-bold text-[#E9B97C]">
                  {tampilkanHarga(kamar.pricePerMonth, kamar.pricePerYear)}
                  <span className="text-[9px] font-normal text-slate-300">{satuanHarga}</span>
                </p>
                <Link
                  href={`/kamar/${kamar.slug}`}
                  className={`mt-2 flex w-full items-center justify-center rounded-full py-1.5 text-[10px] font-semibold transition ${
                    kamar.status === "Tersedia"
                      ? "bg-[#E9B97C] text-[#0D1E2B]"
                      : "border border-white/30 bg-white/10 text-white backdrop-blur"
                  }`}
                >
                  {kamar.status === "Tersedia" ? "Detail & Pesan" : "Lihat Detail"}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Grid Bento Desktop */}
        <div className="mt-8 hidden gap-5 lg:grid lg:grid-cols-12">
          {/* Kartu Utama */}
          <div className="group relative flex min-h-85 flex-col justify-between overflow-hidden rounded-3xl bg-[#0D1E2B] p-6 text-white lg:col-span-7">
            <Image
              src={kamarUtama.image}
              alt={kamarUtama.name}
              fill
              sizes="58vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#0D1E2B]/95 via-[#0D1E2B]/55 to-[#0D1E2B]/30" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium backdrop-blur">
                ● Tersedia • Unit Unggulan
              </span>
              <span className="rounded-full bg-[#E9B97C] px-3 py-1 text-[11px] font-semibold text-[#0D1E2B]">
                {skemaSewa}
              </span>
            </div>

            <div className="relative z-10">
              <p className="text-xs text-slate-300">{kamarUtama.description}</p>
              <div className="mt-1 flex flex-wrap items-end justify-between gap-4">
                <h3 className="text-3xl font-bold">{kamarUtama.name}</h3>
                <div className="text-right">
                  <p className="text-[11px] text-slate-300">Skema {skemaSewa}</p>
                  <p className="text-xl font-bold text-[#E9B97C]">
                    {tampilkanHarga(kamarUtama.pricePerMonth, kamarUtama.pricePerYear)}
                    <span className="text-xs font-normal text-slate-300">{satuanHarga}</span>
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                <p className="text-[11px] text-slate-300">
                  {kamarUtama.facilities.slice(0, 4).join(" • ")}
                </p>
                <Link
                  href={`/kamar/${kamarUtama.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E9B97C] px-4 py-2 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#dfb070]"
                >
                  Lihat &amp; Pesan <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* 2 Kartu Tumpuk Kanan */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {kamarSamping.map((kamar) => (
              <div
                key={kamar.id}
                className="flex flex-1 gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl bg-slate-200">
                  <Image
                    src={kamar.image}
                    alt={kamar.name}
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                  <span
                    className={`relative z-10 ml-2 mt-2 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                      kamar.status === "Tersedia"
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-700 text-white"
                    }`}
                  >
                    ● {kamar.status}
                  </span>
                </div>
                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-wider text-slate-400">
                      <span className="truncate">Kost • Kontrak</span>
                      <span className="shrink-0">
                        Lt. {kamar.floor} • {kamar.areaSqm}m²
                      </span>
                    </div>
                    <h4 className="mt-1 text-base font-bold text-[#0D1E2B]">{kamar.name}</h4>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-500">{kamar.description}</p>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <p className="whitespace-nowrap text-sm font-bold text-[#0D1E2B]">
                      {tampilkanHarga(kamar.pricePerMonth, kamar.pricePerYear)}
                      <span className="text-[11px] font-normal text-slate-500">{satuanHarga}</span>
                    </p>
                    <Link
                      href={`/kamar/${kamar.slug}`}
                      className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                        kamar.status === "Tersedia"
                          ? "bg-[#0D1E2B] text-white hover:bg-[#1a3346]"
                          : "border border-slate-300 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {kamar.status === "Tersedia" ? "Pesan" : "Detail"}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. UNIT RUMAH LAINNYA (Desktop) */}
        <div className="mt-10 hidden items-center justify-between lg:flex">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">
            Unit Rumah Lainnya
          </p>
          <p className="text-xs text-slate-500">
            Menampilkan {daftarKamarLainnya.length} dari 6 Unit
          </p>
        </div>

        <div className="mt-4 hidden gap-5 lg:grid lg:grid-cols-3">
          {daftarKamarLainnya.map((kamar) => (
            <div
              key={kamar.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="relative flex h-44 items-start justify-between overflow-hidden bg-slate-200 p-3">
                <Image
                  src={kamar.image}
                  alt={kamar.name}
                  fill
                  sizes="33vw"
                  className="object-cover"
                />
                <span
                  className={`relative z-10 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                    kamar.status === "Tersedia"
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-700 text-white"
                  }`}
                >
                  ● {kamar.status}
                </span>
                <span className="relative z-10 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold text-[#0D1E2B]">
                  Lt. {kamar.floor}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">
                    Kost • Kontrak • {kamar.areaSqm} m²
                  </p>
                  <h4 className="mt-1 text-lg font-bold text-[#0D1E2B]">{kamar.name}</h4>
                  <p className="mt-1 text-xs text-slate-500">{kamar.description}</p>
                </div>
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
                  <p className="whitespace-nowrap text-sm font-bold text-[#0D1E2B]">
                    {tampilkanHarga(kamar.pricePerMonth, kamar.pricePerYear)}
                    <span className="text-[11px] font-normal text-slate-500">{satuanHarga}</span>
                  </p>
                  <Link
                    href={`/kamar/${kamar.slug}`}
                    className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                      kamar.status === "Tersedia"
                        ? "bg-[#0D1E2B] text-white hover:bg-[#1a3346]"
                        : "border border-slate-300 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {kamar.status === "Tersedia" ? "Pesan" : "Detail"}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FASILITAS BERSAMA & DENAH INTERAKTIF */}
      <section id="denah-fasilitas" className="mx-auto mt-16 max-w-7xl px-4 sm:mt-20 sm:px-6 lg:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[#9C6F3E]">
          02 — Arsitektur &amp; Denah
        </p>
        <h2 className="mt-1 text-2xl font-bold text-[#0D1E2B] sm:text-3xl">
          Fasilitas Bersama &amp; Denah Interaktif
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Klik nomor unit pada denah untuk melihat status ketersediaan dan spesifikasi lantai secara langsung.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:mt-8 lg:grid-cols-12">
          {/* Kiri: Co-working + Keunggulan */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="group relative flex min-h-52 flex-col justify-end overflow-hidden rounded-3xl bg-[#1A2B38] p-5 text-white shadow-sm sm:min-h-56 sm:p-6">
              <Image
                src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80"
                alt="Co-working Lounge dan Dapur Modern"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#0D1E2B]/95 via-[#0D1E2B]/45 to-transparent" />
              <div className="relative z-10">
                <p className="text-sm font-semibold">Co-working Lounge &amp; Dapur Modern</p>
                <p className="mt-1 text-xs text-slate-300">
                  Kulkas bersama, kompor induksi, dan ruang kerja nyaman 24 jam.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs sm:p-4">
                <ShieldCheck className="h-5 w-5 text-[#9C6F3E]" />
                <p className="mt-2 text-xs font-bold text-[#0D1E2B]">Smart Door Lock</p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Akses gerbang &amp; kamar pakai kartu RFID dan PIN.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs sm:p-4">
                <Video className="h-5 w-5 text-[#9C6F3E]" />
                <p className="mt-2 text-xs font-bold text-[#0D1E2B]">CCTV 24/7 &amp; Parkir</p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Parkir motor &amp; mobil beratap kanopi aman.
                </p>
              </div>
            </div>
          </div>

          {/* Kanan: Denah Interaktif */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0B1924] p-5 text-white shadow-sm sm:p-6 lg:col-span-7">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />

            <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-[#E9B97C]">
                  Arsitektur Denah
                </p>
                <h3 className="text-lg font-bold">Denah Unit Interaktif</h3>
                <p className="text-[11px] text-slate-400">
                  Pilih node unit untuk memeriksa posisi &amp; status langsung
                </p>
              </div>
              <div className="flex w-fit rounded-full border border-white/10 bg-[#0D1E2B]/90 p-1">
                {([1, 2] as const).map((nomorLantai) => (
                  <button
                    key={nomorLantai}
                    type="button"
                    onClick={() => setLantaiAktif(nomorLantai)}
                    className={`rounded-full px-3.5 py-1 text-xs font-medium transition ${
                      lantaiAktif === nomorLantai
                        ? "bg-[#E9B97C] text-[#0D1E2B]"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    Lantai {nomorLantai}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative z-10 my-5 grid grid-cols-2 gap-3 sm:my-6 sm:grid-cols-4">
              {FLOOR_PLAN_ROOMS.filter((kamar) => kamar.floor === lantaiAktif).map((kamar) => (
                <button
                  key={kamar.code}
                  type="button"
                  onClick={() => setKodeKamarDenah(kamar.code)}
                  className={`rounded-xl border p-3.5 text-left backdrop-blur-xs transition sm:p-4 ${
                    kodeKamarDenah === kamar.code
                      ? "border-[#E9B97C] bg-[#3A352C]/80 ring-1 ring-[#E9B97C]/60"
                      : "border-white/10 bg-[#132634]/85 hover:border-white/25"
                  }`}
                >
                  <p className="text-xs font-bold">{kamar.code}</p>
                  <p
                    className={`mt-1 text-[11px] ${
                      kamar.status === "Tersedia" ? "text-emerald-400" : "text-slate-400"
                    }`}
                  >
                    ● {kamar.status}
                  </p>
                </button>
              ))}
              <div className="col-span-2 flex items-center justify-center rounded-xl border border-dashed border-white/20 bg-[#132634]/50 p-4 text-center text-[11px] text-slate-300 backdrop-blur-xs">
                Area Dapur &amp; Co-working Lounge
              </div>
            </div>

            <div className="relative z-10 flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#132634]/90 p-4 backdrop-blur-xs sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold">
                  Unit {kamarDenahTerpilih.code} ({kamarDenahTerpilih.label})
                </p>
                <p className="text-[11px] text-slate-300">
                  {kamarDenahTerpilih.status} • {formatRupiah(kamarDenahTerpilih.price)}/bln
                </p>
              </div>
              <Link
                href={`/kamar/${kamarDenahTerpilih.slug}`}
                className="inline-flex w-full items-center justify-center rounded-full bg-[#E9B97C] px-4 py-2 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#dfb070] sm:w-auto"
              >
                Buka Detail
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LOKASI & PETA */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:mt-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 overflow-hidden rounded-3xl bg-[#0D1E2B] p-5 text-white sm:gap-8 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#E9B97C]">
              03 — Lokasi &amp; Peta
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Lingkungan Asri &amp; Strategis di Kutorejo
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-slate-300">
              Berlokasi di area Jeruk Wangi, Jiyu, Kec. Kutorejo, Kab. Mojokerto,
              Jawa Timur — suasana tenang, akses jalan lebar, dan dekat fasilitas umum.
            </p>
            <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
              • Akses Jalan Utama Kutorejo &nbsp; • Lingkungan Tenang &amp; Aman &nbsp; • Parkir Motor &amp; Mobil Luas
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
              <a
                href="https://wa.me/628883199088"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E9B97C] px-5 py-2.5 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#dfb070]"
              >
                Jadwalkan Survey
              </a>
              <a
                href="https://www.google.com/maps/place/Jeruk+Wangi,+Jiyu,+Kec.+Kutorejo,+Kabupaten+Mojokerto,+Jawa+Timur/@-7.5696674,112.5403472,145a,75y,85.34h,90t/data=!3m7!1e1!3m5!1ss05bMtFI7K_gLXbaIYTSuA!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D0%26panoid%3Ds05bMtFI7K_gLXbaIYTSuA%26yaw%3D85.340225!7i16384!8i8192!4m6!3m5!1s0x2e787465f63cbc31:0xbdbfc59c33bbbb74!8m2!3d-7.5692276!4d112.5408991!16s%2Fg%2F11f613wmdq"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-xs font-medium text-white transition hover:bg-white/10"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Buka Google Maps
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-2 lg:col-span-6">
            <div
              ref={refWadahPeta}
              className="relative h-56 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#13293A] sm:h-64"
            >
              {petaDimuat ? (
                <iframe
                  title="Peta Lokasi Rakky Griyo Asri"
                  src="https://maps.google.com/maps?q=-7.5696674,112.5403472&z=18&output=embed"
                  className="h-full w-full border-0 brightness-90 contrast-110 grayscale-[0.2] hue-rotate-180 invert-[0.92]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
                  Memuat peta...
                </div>
              )}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
                  backgroundSize: "36px 36px",
                }}
              />
            </div>
            <div className="flex flex-col gap-1 px-1 text-[11px] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
              <span>Dusun Jiyu, Ds. Jiyu, Kec. Kutorejo, Kab. Mojokerto, Jawa Timur</span>
              <span className="text-[#E9B97C]">Survey 09.00–19.00</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TANYA JAWAB (FAQ) */}
      <section id="faq" className="mx-auto mt-16 max-w-7xl px-4 sm:mt-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#9C6F3E]">
              04 — Tanya Jawab
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#0D1E2B] sm:text-3xl">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="mt-3 text-xs text-slate-500">
              Masih ada pertanyaan soal unit, pembayaran, atau aturan kost &amp; kontrak? Hubungi pemilik langsung via WhatsApp.
            </p>
            <a
              href="https://wa.me/628883199088"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1C6E4B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#175B3E] sm:w-auto"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Chat Pemilik Sekarang
            </a>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {FAQS.map((itemFaq, indeks) => (
              <div
                key={itemFaq.q}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() =>
                    setIndeksFaqTerbuka(indeksFaqTerbuka === indeks ? null : indeks)
                  }
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-semibold text-[#0D1E2B] sm:px-5 sm:py-4"
                >
                  <span>{itemFaq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-500 transition ${
                      indeksFaqTerbuka === indeks ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {indeksFaqTerbuka === indeks && (
                  <div className="px-4 pb-4 text-xs leading-relaxed text-slate-600 sm:px-5">
                    {itemFaq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tombol WhatsApp Melayang (Hanya Desktop, di HP sudah ada di Bottom Nav) */}
      <a
        href="https://wa.me/628883199088"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full bg-[#1C6E4B] px-4 py-3 text-xs font-semibold text-white shadow-lg transition hover:bg-[#175B3E] md:inline-flex"
      >
        <MessageCircle className="h-4 w-4" />
        Chat Pemilik
      </a>
    </div>
  );
}