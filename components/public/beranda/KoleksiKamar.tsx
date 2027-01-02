"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Tag,
} from "lucide-react";
import { KamarBeranda, formatRupiah } from "./types";

interface KoleksiKamarProps {
  rooms: KamarBeranda[];
  loading: boolean;
  skemaSewa: "Kost" | "Kontrak";
  filterStatus: "Semua" | "Tersedia";
  onChangeSkema: (skema: "Kost" | "Kontrak") => void;
  onChangeFilterStatus: (status: "Semua" | "Tersedia") => void;
}

type KamarDenganDiskon = KamarBeranda & {
  deposit?: number;
  diskon_3_bulan?: number;
  diskon_6_bulan?: number;
  diskon_12_bulan?: number;
};

const ITEM_PER_HALAMAN_DESKTOP = 6; // 2 baris x 3 kolom
const ITEM_PER_HALAMAN_MOBILE = 4; // 2 baris x 2 kolom

export function KoleksiKamar({
  rooms,
  loading,
  skemaSewa,
  filterStatus,
  onChangeSkema,
  onChangeFilterStatus,
}: KoleksiKamarProps) {
  const [halamanAktif, setHalamanAktif] = useState(1);
  const [isHoverPromo, setIsHoverPromo] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  const tampilkanHarga = (hargaBulan: number, hargaTahun: number) =>
    skemaSewa === "Kost" ? formatRupiah(hargaBulan) : formatRupiah(hargaTahun);
  const satuanHarga = skemaSewa === "Kost" ? "/bln" : "/thn";

  const roomsFiltered = useMemo(
    () =>
      rooms.filter((kamar) =>
        filterStatus === "Tersedia" ? kamar.status === "Tersedia" : true
      ),
    [rooms, filterStatus]
  );

  // Reset pagination ke halaman 1 setiap filter status berubah
  useEffect(() => {
    setHalamanAktif(1);
  }, [filterStatus]);

  const kamarUtama = roomsFiltered[0];
  const kamarSamping = roomsFiltered.slice(1, 3);
  const daftarKamarLainnya = roomsFiltered.slice(3);

  // Pagination Desktop (Unit Rumah Lainnya)
  const totalHalamanDesktop = Math.max(
    1,
    Math.ceil(daftarKamarLainnya.length / ITEM_PER_HALAMAN_DESKTOP)
  );
  const halamanDesktop = Math.min(halamanAktif, totalHalamanDesktop);
  const kamarLainnyaHalamanIni = useMemo(() => {
    const start = (halamanDesktop - 1) * ITEM_PER_HALAMAN_DESKTOP;
    return daftarKamarLainnya.slice(start, start + ITEM_PER_HALAMAN_DESKTOP);
  }, [daftarKamarLainnya, halamanDesktop]);

  // Pagination Mobile (Grid 2 kolom)
  const totalHalamanMobile = Math.max(
    1,
    Math.ceil(roomsFiltered.length / ITEM_PER_HALAMAN_MOBILE)
  );
  const halamanMobile = Math.min(halamanAktif, totalHalamanMobile);
  const kamarMobileHalamanIni = useMemo(() => {
    const start = (halamanMobile - 1) * ITEM_PER_HALAMAN_MOBILE;
    return roomsFiltered.slice(start, start + ITEM_PER_HALAMAN_MOBILE);
  }, [roomsFiltered, halamanMobile]);

  // Promo Diskon: independen (tidak terpengaruh filter Kost/Kontrak atau Semua/Tersedia)
  const kamarDiskon = useMemo(() => {
    return (rooms as KamarDenganDiskon[])
      .map((k) => {
        const d3 = Number(k.diskon_3_bulan) || 0;
        const d6 = Number(k.diskon_6_bulan) || 0;
        const d12 = Number(k.diskon_12_bulan) || 0;
        const maksDiskon = Math.max(d3, d6, d12);

        let labelDurasi = "Promo Spesial";
        if (maksDiskon === d12 && d12 > 0) labelDurasi = "Khusus 1 Thn";
        else if (maksDiskon === d6 && d6 > 0) labelDurasi = "Khusus 6 Bln";
        else if (maksDiskon === d3 && d3 > 0) labelDurasi = "Khusus 3 Bln";

        const hargaAsli = k.pricePerMonth;
        const hargaDiskon = Math.round(hargaAsli * (1 - maksDiskon / 100));

        return {
          ...k,
          maksDiskon,
          labelDurasi,
          hargaAsli,
          hargaDiskon,
        };
      })
      .filter((k) => k.maksDiskon > 0);
  }, [rooms]);

  const geserSlider = (arah: "kiri" | "kanan") => {
    if (!sliderRef.current) return;
    const jarak = window.innerWidth < 640 ? 237 : 306;
    sliderRef.current.scrollBy({
      left: arah === "kanan" ? jarak : -jarak,
      behavior: "smooth",
    });
  };

  // Auto-scroll slider kamar diskon setiap 3.5 detik
  useEffect(() => {
    if (kamarDiskon.length <= 1 || isHoverPromo) return;

    const interval = setInterval(() => {
      const el = sliderRef.current;
      if (!el) return;

      const sudahDiUjung = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;

      if (sudahDiUjung) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        const jarak = window.innerWidth < 640 ? 237 : 306;
        el.scrollBy({ left: jarak, behavior: "smooth" });
      }
    }, 3500);

    return () => clearInterval(interval);
  }, [kamarDiskon.length, isHoverPromo]);

  return (
    <section
      id="koleksi-kamar"
      className="mx-auto mt-12 max-w-7xl px-4 sm:mt-16 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[#9C6F3E]">
            01 — Pilihan Hunian
          </p>
          <h2 className="mt-1 text-2xl font-bold text-[#0D1E2B] sm:text-3xl">
            Pilihan Rumah Siap Huni
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Setiap unit dapat disewa dengan skema Kost (bulanan) maupun Kontrak
            (tahunan).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex gap-1 rounded-full border border-slate-200 bg-white p-1">
            {(["Kost", "Kontrak"] as const).map((skema) => (
              <button
                key={skema}
                type="button"
                onClick={() => onChangeSkema(skema)}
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
                onClick={() => onChangeFilterStatus(tab)}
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

      {loading ? (
        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-10 text-center text-xs text-slate-500">
          Memuat daftar kamar...
        </div>
      ) : roomsFiltered.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-xs text-slate-500">
          Belum ada data kamar yang tersedia.
        </div>
      ) : (
        <>
          {/* ==================== MOBILE GRID 2 KOLOM + PAGINATION ==================== */}
          <div className="lg:hidden">
            <div className="mt-6 grid grid-cols-2 gap-3">
              {kamarMobileHalamanIni.map((kamar) => (
                <div
                  key={kamar.id}
                  className="relative flex min-h-56 flex-col justify-between overflow-hidden rounded-2xl bg-[#0D1E2B] p-3 text-white shadow-sm"
                >
                  {kamar.image && (
                    <Image
                      src={kamar.image}
                      alt={kamar.name}
                      fill
                      sizes="50vw"
                      className="object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-linear-to-t from-[#0D1E2B]/95 via-[#0D1E2B]/40 to-[#0D1E2B]/20" />

                  <div className="relative z-10 flex items-center justify-between gap-1">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[9px] font-semibold backdrop-blur ${
                        kamar.status === "Tersedia"
                          ? "bg-emerald-500/80 text-white"
                          : "bg-[#B33A3A]/85 text-white"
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
                      {kamar.info || `${kamar.areaSqm}m²`}
                    </p>
                    <h4 className="mt-0.5 text-sm font-bold leading-tight">
                      {kamar.name}
                    </h4>
                    <p className="mt-0.5 text-xs font-bold text-[#E9B97C]">
                      {tampilkanHarga(kamar.pricePerMonth, kamar.pricePerYear)}
                      <span className="text-[9px] font-normal text-slate-300">
                        {satuanHarga}
                      </span>
                    </p>
                    {kamar.status === "Tersedia" ? (
                      <Link
                        href={`/kamar/${kamar.slug}`}
                        className="mt-2 flex w-full items-center justify-center rounded-full bg-[#E9B97C] py-1.5 text-[10px] font-semibold text-[#0D1E2B] transition"
                      >
                        Detail &amp; Pesan
                      </Link>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="mt-2 flex w-full cursor-not-allowed items-center justify-center rounded-full border border-white/25 bg-white/10 py-1.5 text-[10px] font-semibold text-white/75 backdrop-blur"
                      >
                        Sudah Terisi
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Mobile */}
            {totalHalamanMobile > 1 && (
              <div className="mt-5 flex flex-col items-center gap-2">
                <div className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-[#0D1E2B]/10 bg-white px-2 py-1 shadow-xs">
                  <button
                    type="button"
                    disabled={halamanMobile === 1}
                    onClick={() => setHalamanAktif((p) => Math.max(1, p - 1))}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#0D1E2B] hover:bg-[#F5F2EC] disabled:opacity-35"
                    aria-label="Halaman sebelumnya"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>

                  <div className="flex max-w-[58vw] items-center gap-1 overflow-x-auto scrollbar-none">
                    {Array.from(
                      { length: totalHalamanMobile },
                      (_, i) => i + 1
                    ).map((no) => (
                      <button
                        key={no}
                        type="button"
                        onClick={() => setHalamanAktif(no)}
                        className={`flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-[11px] font-semibold transition ${
                          halamanMobile === no
                            ? "bg-[#0D1E2B] text-white"
                            : "text-[#0D1E2B]/70 hover:bg-[#F5F2EC]"
                        }`}
                      >
                        {no}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    disabled={halamanMobile === totalHalamanMobile}
                    onClick={() =>
                      setHalamanAktif((p) =>
                        Math.min(totalHalamanMobile, p + 1)
                      )
                    }
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#0D1E2B] hover:bg-[#F5F2EC] disabled:opacity-35"
                    aria-label="Halaman berikutnya"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <p className="text-[11px] text-slate-500">
                  Halaman {halamanMobile} dari {totalHalamanMobile} •{" "}
                  {kamarMobileHalamanIni.length} unit
                </p>
              </div>
            )}
          </div>

          {/* ==================== DESKTOP BENTO + UNIT LAINNYA ==================== */}
          {kamarUtama && (
            <div className="mt-8 hidden gap-5 lg:grid lg:grid-cols-12">
              <div
                className={`group relative flex min-h-85 flex-col justify-between overflow-hidden rounded-3xl bg-[#0D1E2B] p-6 text-white ${
                  kamarSamping.length > 0 ? "lg:col-span-7" : "lg:col-span-12"
                }`}
              >
                {kamarUtama.image && (
                  <Image
                    src={kamarUtama.image}
                    alt={kamarUtama.name}
                    fill
                    sizes="58vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-linear-to-t from-[#0D1E2B]/95 via-[#0D1E2B]/55 to-[#0D1E2B]/30" />

                <div className="relative z-10 flex items-center justify-between">
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-medium backdrop-blur ${
                      kamarUtama.status === "Tersedia"
                        ? "bg-white/15"
                        : "bg-[#B33A3A]/85"
                    }`}
                  >
                    ● {kamarUtama.status}
                  </span>
                  <span className="rounded-full bg-[#E9B97C] px-3 py-1 text-[11px] font-semibold text-[#0D1E2B]">
                    {skemaSewa}
                  </span>
                </div>

                <div className="relative z-10">
                  <p className="text-xs text-slate-300">
                    {kamarUtama.description || kamarUtama.info}
                  </p>
                  <div className="mt-1 flex flex-wrap items-end justify-between gap-4">
                    <h3 className="text-3xl font-bold">{kamarUtama.name}</h3>
                    <div className="text-right">
                      <p className="text-[11px] text-slate-300">
                        Skema {skemaSewa}
                      </p>
                      <p className="text-xl font-bold text-[#E9B97C]">
                        {tampilkanHarga(
                          kamarUtama.pricePerMonth,
                          kamarUtama.pricePerYear
                        )}
                        <span className="text-xs font-normal text-slate-300">
                          {satuanHarga}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                    <p className="text-[11px] text-slate-300">
                      {kamarUtama.facilities.slice(0, 4).join(" • ")}
                    </p>
                    {kamarUtama.status === "Tersedia" ? (
                      <Link
                        href={`/kamar/${kamarUtama.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#E9B97C] px-4 py-2 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#dfb070]"
                      >
                        Lihat &amp; Pesan{" "}
                        <ChevronRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white/75 backdrop-blur"
                      >
                        Sudah Terisi
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {kamarSamping.length > 0 && (
                <div className="flex flex-col gap-5 lg:col-span-5">
                  {kamarSamping.map((kamar) => (
                    <div
                      key={kamar.id}
                      className="flex flex-1 gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm"
                    >
                      <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl bg-slate-200">
                        {kamar.image && (
                          <Image
                            src={kamar.image}
                            alt={kamar.name}
                            fill
                            sizes="128px"
                            className="object-cover"
                          />
                        )}
                        <span
                          className={`relative z-10 ml-2 mt-2 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                            kamar.status === "Tersedia"
                              ? "bg-emerald-600 text-white"
                              : "bg-[#B33A3A] text-white"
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
                              Lt. {kamar.floor}
                            </span>
                          </div>
                          <h4 className="mt-1 text-base font-bold text-[#0D1E2B]">
                            {kamar.name}
                          </h4>
                          <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                            {kamar.description || kamar.info}
                          </p>
                        </div>
                        <div className="mt-3 flex items-center justify-between gap-2">
                          <p className="whitespace-nowrap text-sm font-bold text-[#0D1E2B]">
                            {tampilkanHarga(
                              kamar.pricePerMonth,
                              kamar.pricePerYear
                            )}
                            <span className="text-[11px] font-normal text-slate-500">
                              {satuanHarga}
                            </span>
                          </p>
                          {kamar.status === "Tersedia" ? (
                            <Link
                              href={`/kamar/${kamar.slug}`}
                              className="shrink-0 rounded-full bg-[#0D1E2B] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#1a3346]"
                            >
                              Pesan
                            </Link>
                          ) : (
                            <button
                              type="button"
                              disabled
                              className="shrink-0 cursor-not-allowed rounded-full bg-slate-200 px-4 py-1.5 text-xs font-semibold text-slate-500"
                            >
                              Terisi
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {daftarKamarLainnya.length > 0 && (
            <div className="hidden lg:block">
              <div className="mt-10 flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                  Unit Kamar Lainnya
                </p>
                <p className="text-xs text-slate-500">
                  Menampilkan {kamarLainnyaHalamanIni.length} dari{" "}
                  {daftarKamarLainnya.length} unit
                </p>
              </div>

              <div className="mt-4 grid gap-5 lg:grid-cols-3">
                {kamarLainnyaHalamanIni.map((kamar) => (
                  <div
                    key={kamar.id}
                    className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
                  >
                    <div className="relative flex h-48 items-start justify-between overflow-hidden bg-slate-200 p-3">
                      {kamar.image && (
                        <Image
                          src={kamar.image}
                          alt={kamar.name}
                          fill
                          sizes="33vw"
                          className="object-cover"
                        />
                      )}
                      <span
                        className={`relative z-10 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                          kamar.status === "Tersedia"
                            ? "bg-white/95 text-emerald-700"
                            : "bg-[#FBEAE8]/95 text-[#B33A3A]"
                        }`}
                      >
                        ● {kamar.status}
                      </span>
                      <span className="relative z-10 rounded-full bg-[#F8EBD8] px-2.5 py-0.5 text-[10px] font-semibold text-[#9A6A2C]">
                        Lt. {kamar.floor}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9A6A2C]">
                          {kamar.info}
                        </p>
                        <h4 className="mt-1 font-serif text-lg font-bold text-[#0D1E2B]">
                          {kamar.name}
                        </h4>
                        <p className="mt-1 line-clamp-1 text-xs text-slate-500">
                          {kamar.description || kamar.facilities.join(", ")}
                        </p>
                      </div>
                      <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
                        <p className="whitespace-nowrap text-sm font-bold text-[#0D1E2B]">
                          {tampilkanHarga(
                            kamar.pricePerMonth,
                            kamar.pricePerYear
                          )}
                          <span className="text-[11px] font-normal text-slate-500">
                            {satuanHarga}
                          </span>
                        </p>
                        {kamar.status === "Tersedia" ? (
                          <Link
                            href={`/kamar/${kamar.slug}`}
                            className="shrink-0 rounded-full bg-[#0D1E2B] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#1a3346]"
                          >
                            Pesan
                          </Link>
                        ) : (
                          <button
                            type="button"
                            disabled
                            className="shrink-0 cursor-not-allowed rounded-full bg-slate-200 px-4 py-1.5 text-xs font-semibold text-slate-500"
                          >
                            Terisi
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination Desktop */}
              {totalHalamanDesktop > 1 && (
                <div className="mt-7 flex items-center justify-between">
                  <p className="text-xs text-slate-500">
                    Halaman {halamanDesktop} dari {totalHalamanDesktop} •
                    Menampilkan {kamarLainnyaHalamanIni.length} unit kamar
                  </p>
                  <div className="inline-flex items-center gap-1 rounded-full border border-[#0D1E2B]/10 bg-white p-1.5 shadow-xs">
                    <button
                      type="button"
                      disabled={halamanDesktop === 1}
                      onClick={() => setHalamanAktif((p) => Math.max(1, p - 1))}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-[#0D1E2B] transition hover:bg-[#F5F2EC] disabled:opacity-35"
                      aria-label="Halaman sebelumnya"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    {Array.from(
                      { length: totalHalamanDesktop },
                      (_, i) => i + 1
                    ).map((no) => (
                      <button
                        key={no}
                        type="button"
                        onClick={() => setHalamanAktif(no)}
                        className={`flex h-8 min-w-8 items-center justify-center rounded-full px-2.5 text-xs font-semibold transition ${
                          halamanDesktop === no
                            ? "bg-[#0D1E2B] text-white"
                            : "text-[#0D1E2B]/70 hover:bg-[#F5F2EC]"
                        }`}
                      >
                        {no}
                      </button>
                    ))}
                    <button
                      type="button"
                      disabled={halamanDesktop === totalHalamanDesktop}
                      onClick={() =>
                        setHalamanAktif((p) =>
                          Math.min(totalHalamanDesktop, p + 1)
                        )
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-full text-[#0D1E2B] transition hover:bg-[#F5F2EC] disabled:opacity-35"
                      aria-label="Halaman berikutnya"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ==================== CAROUSEL GELAP: KAMAR DISKON SPESIAL ==================== */}
          {kamarDiskon.length > 0 && (
            <div className="mt-8 rounded-2xl bg-[#0D1E2B] p-3.5 shadow-lg sm:mt-12 sm:rounded-3xl sm:p-6">
              {/* Header Container Gelap */}
              <div className="mb-3 flex items-center justify-between gap-2 sm:mb-5 sm:gap-3">
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E9B97C] text-[#0D1E2B] sm:h-10 sm:w-10">
                    <Tag className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="inline-block rounded-full bg-[#E9B97C] px-2 py-0.5 text-[9px] font-bold text-[#0D1E2B] sm:px-2.5 sm:text-[10px]">
                      Promo Terbatas
                    </span>
                    <h3 className="mt-0.5 truncate font-serif text-sm font-bold text-white sm:mt-1 sm:text-xl">
                      <span className="sm:hidden">Kamar Diskon Spesial</span>
                      <span className="hidden sm:inline">
                        Kamar Diskon Spesial — Geser &amp; Klaim Hematnya
                      </span>
                    </h3>
                  </div>
                </div>

                {/* Tombol Panah Geser */}
                <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => geserSlider("kiri")}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:h-9 sm:w-9"
                    aria-label="Geser kiri"
                  >
                    <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => geserSlider("kanan")}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E9B97C] text-[#0D1E2B] transition hover:bg-[#dfb070] sm:h-9 sm:w-9"
                    aria-label="Geser kanan"
                  >
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </button>
                </div>
              </div>

              {/* Track Slider Horizontal */}
              <div
                ref={sliderRef}
                onMouseEnter={() => setIsHoverPromo(true)}
                onMouseLeave={() => setIsHoverPromo(false)}
                onTouchStart={() => setIsHoverPromo(true)}
                onTouchEnd={() => setIsHoverPromo(false)}
                className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 scrollbar-none sm:gap-4"
              >
                {kamarDiskon.map((kamar) => (
                  <div
                    key={`promo-${kamar.id}`}
                    className="w-[225px] shrink-0 snap-start overflow-hidden rounded-2xl bg-white shadow-sm sm:w-[290px]"
                  >
                    <div className="relative h-28 bg-slate-200 sm:h-40">
                      {kamar.image && (
                        <Image
                          src={kamar.image}
                          alt={kamar.name}
                          fill
                          sizes="(max-width: 640px) 225px, 290px"
                          className="object-cover"
                        />
                      )}
                      <span className="absolute left-2 top-2 rounded-full bg-[#E9B97C] px-2 py-0.5 text-[9px] font-bold text-[#0D1E2B] shadow-xs sm:left-2.5 sm:top-2.5 sm:px-2.5 sm:text-[10px]">
                        DISKON {kamar.maksDiskon}%
                      </span>
                      <span
                        className={`absolute right-2 top-2 rounded-full px-2 py-0.5 text-[9px] font-semibold shadow-xs sm:right-2.5 sm:top-2.5 sm:px-2.5 sm:text-[10px] ${
                          kamar.status === "Tersedia"
                            ? "bg-white/95 text-[#0D1E2B]"
                            : "bg-[#B33A3A] text-white"
                        }`}
                      >
                        {kamar.status === "Tersedia"
                          ? kamar.labelDurasi
                          : "Terisi"}
                      </span>
                    </div>

                    <div className="p-3 sm:p-4">
                      <h4 className="truncate font-serif text-sm font-bold text-[#0D1E2B] sm:text-base">
                        {kamar.name}
                      </h4>
                      <p className="mt-0.5 line-clamp-1 text-[10px] text-slate-500 sm:text-[11px]">
                        {kamar.description || kamar.info}
                      </p>

                      <div className="mt-2.5 flex items-end justify-between gap-2 border-t border-slate-100 pt-2 sm:mt-3 sm:pt-2.5">
                        <div className="min-w-0">
                          <p className="text-[9px] text-slate-400 line-through sm:text-[10px]">
                            {formatRupiah(kamar.hargaAsli)}
                          </p>
                          <p className="whitespace-nowrap text-xs font-bold text-[#0D1E2B] sm:text-sm">
                            {formatRupiah(kamar.hargaDiskon)}
                            <span className="ml-0.5 text-[9px] font-normal text-slate-500 sm:text-[10px]">
                              /bln
                            </span>
                          </p>
                        </div>

                        {kamar.status === "Tersedia" ? (
                          <Link
                            href={`/kamar/${kamar.slug}`}
                            className="shrink-0 rounded-full bg-[#0D1E2B] px-3 py-1 text-[10px] font-semibold text-white transition hover:bg-[#193042] sm:px-3.5 sm:py-1.5 sm:text-[11px]"
                          >
                            <span className="sm:hidden">Ambil</span>
                            <span className="hidden sm:inline">
                              Ambil Promo
                            </span>
                          </Link>
                        ) : (
                          <button
                            type="button"
                            disabled
                            className="shrink-0 cursor-not-allowed rounded-full bg-slate-200 px-3 py-1 text-[10px] font-semibold text-slate-500 sm:px-3.5 sm:py-1.5 sm:text-[11px]"
                          >
                            Terisi
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}