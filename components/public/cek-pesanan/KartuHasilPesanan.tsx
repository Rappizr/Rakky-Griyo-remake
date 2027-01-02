"use client";

import {
  CheckCircle2,
  Hourglass,
  KeyRound,
  MapPin,
  MessageCircle,
  Download,
} from "lucide-react";
import { DataPesanan } from "./types";

interface KartuHasilPesananProps {
  pesanan: DataPesanan;
  linkWhatsApp: string;
}

export function KartuHasilPesanan({
  pesanan,
  linkWhatsApp,
}: KartuHasilPesananProps) {
  const sudahDikonfirmasi = pesanan.status === "dikonfirmasi";

  const handleSimpanBukti = () => {
    window.print();
  };

  return (
    <div className="mx-auto mt-6 w-full max-w-3xl space-y-5 rounded-3xl border border-slate-200 bg-[#FCF9F4] p-5 shadow-xs sm:p-8">
      {/* Baris Atas: Kode Booking + Badge Status */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium text-slate-500">Kode Booking</p>
          <p className="mt-0.5 text-xl font-bold tracking-wide text-[#0D1E2B] sm:text-2xl">
            {pesanan.kodeBooking}
          </p>
        </div>
        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
            sudahDikonfirmasi
              ? "bg-emerald-50 text-emerald-700"
              : "bg-[#F5E6D3] text-[#9C6F3E]"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              sudahDikonfirmasi ? "bg-emerald-600" : "bg-[#9C6F3E]"
            }`}
          />
          {pesanan.labelStatus}
        </span>
      </div>

      {/* 3 Langkah Progres */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4">
          <div className="flex items-center gap-2 text-emerald-700">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span className="text-xs font-semibold">1. Pesanan Dibuat</span>
          </div>
          <p className="mt-1.5 text-[11px] text-slate-600">
            {pesanan.waktuDibuat}
          </p>
        </div>

        <div
          className={`rounded-2xl border p-4 ${
            sudahDikonfirmasi
              ? "border-emerald-200 bg-emerald-50/50"
              : "border-[#E5C39C] bg-[#FDF6EE]"
          }`}
        >
          <div
            className={`flex items-center gap-2 ${
              sudahDikonfirmasi ? "text-emerald-700" : "text-[#9C6F3E]"
            }`}
          >
            <Hourglass className="h-4 w-4 shrink-0" />
            <span className="text-xs font-semibold">2. Verifikasi Pemilik</span>
          </div>
          <p className="mt-1.5 text-[11px] text-slate-600">
            {pesanan.estimasiVerifikasi}
          </p>
        </div>

        <div
          className={`rounded-2xl border p-4 ${
            sudahDikonfirmasi
              ? "border-emerald-200 bg-emerald-50/50"
              : "border-slate-200 bg-white/80"
          }`}
        >
          <div
            className={`flex items-center gap-2 ${
              sudahDikonfirmasi ? "text-emerald-700" : "text-slate-500"
            }`}
          >
            <KeyRound className="h-4 w-4 shrink-0" />
            <span className="text-xs font-semibold">3. Kamar Dikonfirmasi</span>
          </div>
          <p className="mt-1.5 text-[11px] text-slate-600">
            {pesanan.catatanKunci}
          </p>
        </div>
      </div>

      {/* Kuitansi Digital Sementara */}
      <div className="rounded-2xl border border-slate-200 bg-[#F5EFE6]/70 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif text-lg font-bold text-[#0D1E2B]">
            Kuitansi Digital Sementara
          </h2>
          <span className="text-xs font-medium text-[#9C6F3E]">
            Rakky Griyo Asri Residence
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="text-[11px] text-slate-500">Nama Penyewa</p>
            <p className="mt-0.5 text-sm font-bold text-[#0D1E2B]">
              {pesanan.namaPenyewa}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-slate-500">Unit Rumah</p>
            <p className="mt-0.5 text-sm font-bold text-[#0D1E2B]">
              {pesanan.unitKamar}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-slate-500">Periode Sewa</p>
            <p className="mt-0.5 text-sm font-bold text-[#0D1E2B]">
              {pesanan.periode}
            </p>
            {pesanan.durasiSkema && (
              <span className="mt-1 inline-block rounded-full bg-[#F5E6D3] px-2.5 py-0.5 text-[10px] font-semibold text-[#9C6F3E]">
                {pesanan.durasiSkema}
              </span>
            )}
          </div>
          <div>
            <p className="text-[11px] text-slate-500">Metode Pembayaran</p>
            <p className="mt-0.5 text-sm font-bold text-[#0D1E2B]">
              {pesanan.metodePembayaran}
            </p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-[11px] text-slate-500">Total Dibayarkan</p>
            <p className="mt-0.5 font-serif text-xl font-bold text-[#0D1E2B]">
              {pesanan.total}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-start gap-2 border-t border-slate-200/80 pt-4 text-xs">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9C6F3E]" />
          <div>
            <p className="text-[11px] text-slate-500">Lokasi Properti</p>
            <p className="mt-0.5 font-semibold text-[#0D1E2B]">
              {pesanan.lokasi}
            </p>
          </div>
        </div>
      </div>

      {/* Tombol Aksi */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between print:hidden">
        {linkWhatsApp && (
          <a
            href={linkWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#3A6B4C] px-6 py-3 text-xs font-semibold text-white transition hover:bg-[#2f583e] sm:w-auto sm:py-2.5"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            Konfirmasi ke WhatsApp Pemilik
          </a>
        )}

        <button
          type="button"
          onClick={handleSimpanBukti}
          className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-slate-300 bg-white px-5 py-3 text-xs font-semibold text-[#0D1E2B] transition hover:bg-slate-50 sm:w-auto sm:py-2.5"
        >
          <Download className="h-3.5 w-3.5 shrink-0" />
          Simpan Bukti Pesanan
        </button>
      </div>
    </div>
  );
}