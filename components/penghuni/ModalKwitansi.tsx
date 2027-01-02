"use client";

import { X, Download, MapPin, CheckCircle2 } from "lucide-react";
import { formatRupiah } from "./types";

interface ModalKwitansiProps {
  kodeBooking: string;
  namaPenyewa: string;
  unitKamar: string;
  periode: string;
  metodePembayaran: string;
  total: number;
  lokasi: string;
  status: string;
  onTutup: () => void;
}

export function ModalKwitansi({
  kodeBooking,
  namaPenyewa,
  unitKamar,
  periode,
  metodePembayaran,
  total,
  lokasi,
  status,
  onTutup,
}: ModalKwitansiProps) {
  const handleDownload = () => {
    window.print();
  };

  const sudahLunas =
    status === "Aktif" || status === "Lunas" || status === "Terpotong";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onTutup}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-3xl border border-[#0D1E2B]/10 bg-[#FCF9F4] p-6 shadow-2xl sm:p-7"
      >
        {/* Tombol Tutup */}
        <button
          type="button"
          onClick={onTutup}
          aria-label="Tutup kwitansi"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#0D1E2B]/8 text-[#0D1E2B]/70 transition hover:bg-[#0D1E2B]/15 hover:text-[#0D1E2B] print:hidden"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Area Kwitansi */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 pr-8">
            <div>
              <p className="text-[11px] font-medium text-[#9A6A2C]">
                Rakky Griyo Asri Residence
              </p>
              <h2 className="font-serif text-xl font-bold text-[#0D1E2B] sm:text-2xl">
                Kwitansi Digital
              </h2>
            </div>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold ${
                sudahLunas
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-[#F5E6D3] text-[#9C6F3E]"
              }`}
            >
              {sudahLunas && <CheckCircle2 className="h-3.5 w-3.5" />}
              {sudahLunas ? "Lunas / Aktif" : status || "Tercatat"}
            </span>
          </div>

          <div className="mt-5 rounded-2xl border border-slate-200 bg-[#F5EFE6]/70 p-4 sm:p-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="text-[11px] text-slate-500">Kode Booking</p>
                <p className="mt-0.5 font-mono text-sm font-bold text-[#0D1E2B]">
                  {kodeBooking || "-"}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-500">Metode Pembayaran</p>
                <p className="mt-0.5 text-sm font-bold text-[#0D1E2B]">
                  {metodePembayaran || "-"}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-500">Nama Penyewa</p>
                <p className="mt-0.5 text-sm font-bold text-[#0D1E2B]">
                  {namaPenyewa || "-"}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-500">Unit Kamar</p>
                <p className="mt-0.5 text-sm font-bold text-[#0D1E2B]">
                  {unitKamar || "-"}
                </p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-[11px] text-slate-500">Periode Sewa</p>
                <p className="mt-0.5 text-sm font-bold text-[#0D1E2B]">
                  {periode || "-"}
                </p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-[11px] text-slate-500">Total Dibayarkan</p>
                <p className="mt-0.5 font-serif text-2xl font-bold text-[#0D1E2B]">
                  {formatRupiah(total)}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2 border-t border-slate-200/80 pt-3.5 text-xs">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9C6F3E]" />
              <div>
                <p className="text-[11px] text-slate-500">Lokasi Properti</p>
                <p className="mt-0.5 font-semibold text-[#0D1E2B]">
                  {lokasi || "-"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tombol Aksi */}
        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:justify-end print:hidden">
          <button
            type="button"
            onClick={onTutup}
            className="w-full rounded-full border border-[#0D1E2B]/15 bg-white px-5 py-2.5 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#F3EFE8] sm:w-auto"
          >
            Tutup
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#193042] sm:w-auto"
          >
            <Download className="h-3.5 w-3.5" />
            Download / Cetak Kwitansi
          </button>
        </div>
      </div>
    </div>
  );
}