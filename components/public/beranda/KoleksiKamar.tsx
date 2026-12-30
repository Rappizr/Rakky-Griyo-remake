"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { KamarBeranda, formatRupiah } from "./types";

interface KoleksiKamarProps {
  rooms: KamarBeranda[];
  loading: boolean;
  skemaSewa: "Kost" | "Kontrak";
  filterStatus: "Semua" | "Tersedia";
  onChangeSkema: (skema: "Kost" | "Kontrak") => void;
  onChangeFilterStatus: (status: "Semua" | "Tersedia") => void;
}

export function KoleksiKamar({
  rooms,
  loading,
  skemaSewa,
  filterStatus,
  onChangeSkema,
  onChangeFilterStatus,
}: KoleksiKamarProps) {
  const tampilkanHarga = (hargaBulan: number, hargaTahun: number) =>
    skemaSewa === "Kost" ? formatRupiah(hargaBulan) : formatRupiah(hargaTahun);
  const satuanHarga = skemaSewa === "Kost" ? "/bln" : "/thn";

  const roomsFiltered = rooms.filter((kamar) =>
    filterStatus === "Tersedia" ? kamar.status === "Tersedia" : true
  );

  const kamarUtama = roomsFiltered[0];
  const kamarSamping = roomsFiltered.slice(1, 3);
  const daftarKamarLainnya = roomsFiltered.slice(3);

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
          {/* Grid Mobile 2 Kolom Overlay */}
          <div className="mt-6 grid grid-cols-2 gap-3 lg:hidden">
            {roomsFiltered.map((kamar) => (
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
                  <Link
                    href={`/kamar/${kamar.slug}`}
                    className={`mt-2 flex w-full items-center justify-center rounded-full py-1.5 text-[10px] font-semibold transition ${
                      kamar.status === "Tersedia"
                        ? "bg-[#E9B97C] text-[#0D1E2B]"
                        : "border border-white/30 bg-white/10 text-white backdrop-blur"
                    }`}
                  >
                    {kamar.status === "Tersedia"
                      ? "Detail & Pesan"
                      : "Lihat Detail"}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Grid Bento Desktop */}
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
                  <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium backdrop-blur">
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
                    <Link
                      href={`/kamar/${kamarUtama.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#E9B97C] px-4 py-2 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#dfb070]"
                    >
                      Lihat &amp; Pesan <ChevronRight className="h-3.5 w-3.5" />
                    </Link>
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
              )}
            </div>
          )}

          {/* Unit Rumah Lainnya (Desktop) */}
          {daftarKamarLainnya.length > 0 && (
            <>
              <div className="mt-10 hidden items-center justify-between lg:flex">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                  Unit Rumah Lainnya
                </p>
                <p className="text-xs text-slate-500">
                  Menampilkan {daftarKamarLainnya.length} dari{" "}
                  {roomsFiltered.length} Unit
                </p>
              </div>

              <div className="mt-4 hidden gap-5 lg:grid lg:grid-cols-3">
                {daftarKamarLainnya.map((kamar) => (
                  <div
                    key={kamar.id}
                    className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
                  >
                    <div className="relative flex h-44 items-start justify-between overflow-hidden bg-slate-200 p-3">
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
                          {kamar.info}
                        </p>
                        <h4 className="mt-1 text-lg font-bold text-[#0D1E2B]">
                          {kamar.name}
                        </h4>
                        <p className="mt-1 text-xs text-slate-500">
                          {kamar.description || kamar.facilities.join(" • ")}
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
            </>
          )}
        </>
      )}
    </section>
  );
}