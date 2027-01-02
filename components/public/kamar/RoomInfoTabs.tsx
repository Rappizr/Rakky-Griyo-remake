"use client";

import { useState } from "react";
import { ShieldCheck, Clock, Check } from "lucide-react";
import {
  DURASI_OPTIONS,
  KamarDetail,
  PengaturanKamar,
  TabKey,
  formatRupiah,
} from "./types";

interface RoomInfoTabsProps {
  kamar: KamarDetail;
  pengaturan: PengaturanKamar;
  durasiId: string;
  tanggalMasuk: string;
  checkoutLabel: string;
  diskonPersen: number;
  diskonMaks: number;
  onChangeDurasi: (id: string) => void;
  onChangeTanggal: (val: string) => void;
}

export function RoomInfoTabs({
  kamar,
  pengaturan,
  durasiId,
  tanggalMasuk,
  checkoutLabel,
  diskonPersen,
  diskonMaks,
  onChangeDurasi,
  onChangeTanggal,
}: RoomInfoTabsProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("kamar");

  // Tentukan mulai durasi berapa diskon aktif
  const labelMulaiDiskon =
    kamar.diskon_3_bulan > 0
      ? "Mulai 3 Bln"
      : kamar.diskon_6_bulan > 0
      ? "Mulai 6 Bln"
      : kamar.diskon_12_bulan > 0
      ? "Mulai 1 Thn"
      : "";

  return (
    <div className="lg:col-span-7">
      {/* Badge Status */}
      <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold ${
            kamar.status === "Tersedia"
              ? "bg-[#D9F2E2] text-[#1C6E4B]"
              : "bg-[#EAE5DC] text-[#0D1E2B]/75"
          }`}
        >
          <span
            className={`hidden h-1.5 w-1.5 rounded-full md:inline-block ${
              kamar.status === "Tersedia" ? "bg-[#1C6E4B]" : "bg-[#0D1E2B]/50"
            }`}
          />
          {kamar.status}
        </span>
        <span
          className={`rounded-full px-3 py-1 font-semibold ${
            kamar.tipe === "VIP"
              ? "bg-[#F8EBD8] text-[#9A6A2C]"
              : "bg-[#EAE5DC] text-[#0D1E2B]/75"
          }`}
        >
          {kamar.tipe}
        </span>
        {kamar.info && (
          <span className="rounded-full bg-[#F8EBD8]/70 px-3 py-1 font-semibold text-[#9A6A2C]">
            {kamar.info}
          </span>
        )}
      </div>

      <h1 className="mt-2.5 font-serif text-3xl font-bold tracking-tight text-[#0D1E2B] sm:text-4xl">
        {kamar.nama}
      </h1>

      {kamar.deskripsi && (
        <p className="mt-2.5 max-w-2xl break-words text-sm leading-relaxed text-[#0D1E2B]/70">
          {kamar.deskripsi}
        </p>
      )}

      <hr className="my-5 hidden border-[#0D1E2B]/10 sm:block" />

      {/* Simulasi Durasi Sewa (Khusus Mobile) */}
      <div className="mt-5 rounded-2xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-4 lg:hidden">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#0D1E2B]">
            Simulasi Durasi Sewa
          </span>
          {diskonPersen > 0 ? (
            <span className="rounded-full bg-[#D9F2E2] px-2.5 py-0.5 text-[10px] font-semibold text-[#1C6E4B]">
              Diskon {diskonPersen}% Aktif
            </span>
          ) : diskonMaks > 0 ? (
            <span className="rounded-full bg-[#F8EBD8] px-2.5 py-0.5 text-[10px] font-semibold text-[#9A6A2C]">
              {labelMulaiDiskon}: Diskon {diskonMaks}%
            </span>
          ) : null}
        </div>

        <input
          type="date"
          value={tanggalMasuk}
          onChange={(e) => onChangeTanggal(e.target.value)}
          className="mt-3 w-full rounded-xl border border-[#0D1E2B]/15 bg-white px-3 py-2 text-xs text-[#0D1E2B] outline-none"
        />

        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {DURASI_OPTIONS.map((opsi) => (
            <button
              key={opsi.id}
              type="button"
              onClick={() => onChangeDurasi(opsi.id)}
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
            <strong className="text-[#0D1E2B]">{checkoutLabel}</strong>
          </span>
          {kamar.deposit > 0 && (
            <span className="text-[#0D1E2B]/65">
              + Deposit {formatRupiah(kamar.deposit)}
            </span>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="-mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-none sm:mx-0 sm:mt-0 sm:flex-wrap sm:px-0">
        {[
          { id: "kamar", label: "Fasilitas Kamar" },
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
            {kamar.fasilitas.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#0D1E2B]/15 bg-white p-6 text-center text-xs text-[#0D1E2B]/60">
                Belum ada daftar fasilitas untuk unit ini.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {kamar.fasilitas.map((fas) => (
                  <div
                    key={fas}
                    className="flex items-center gap-3 rounded-2xl border border-[#0D1E2B]/8 bg-white p-3.5"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F5F2EC] text-[#1C6E4B]">
                      <Check className="h-4 w-4" />
                    </div>
                    <span className="text-xs font-semibold text-[#0D1E2B] sm:text-sm">
                      {fas}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "peraturan" && (
          <div className="space-y-3">
            {pengaturan.jamMalam && (
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#0D1E2B]/8 bg-white p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5F2EC] text-[#0D1E2B]">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0D1E2B]">
                    Ketentuan Jam Malam
                  </p>
                  <p className="mt-0.5 text-xs text-[#0D1E2B]/60">
                    {pengaturan.jamMalam}
                  </p>
                </div>
              </div>
            )}
            <div className="flex items-start gap-3.5 rounded-2xl border border-[#0D1E2B]/8 bg-white p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5F2EC] text-[#0D1E2B]">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0D1E2B]">
                  Tata Tertib Penghuni
                </p>
                <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-[#0D1E2B]/65">
                  {pengaturan.peraturan ||
                    "Belum ada catatan peraturan kost."}
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "ulasan" && (
          <div className="rounded-2xl border border-dashed border-[#0D1E2B]/15 bg-white p-6 text-center text-xs text-[#0D1E2B]/60">
            Belum ada ulasan penghuni untuk unit ini.
          </div>
        )}
      </div>
    </div>
  );
}