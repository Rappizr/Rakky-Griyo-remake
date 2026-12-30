"use client";

import { CheckCircle2 } from "lucide-react";
import { DEPOSIT_DEFAULT, KamarCheckout, formatRupiah } from "./types";

interface CheckoutSummaryProps {
  kamar: KamarCheckout | null;
  durasiBulan: number;
  checkIn: string;
  checkout: string;
  biayaSewa: number;
  total: number;
  loadingSubmit: boolean;
}

export function CheckoutSummary({
  kamar,
  durasiBulan,
  checkIn,
  checkout,
  biayaSewa,
  total,
  loadingSubmit,
}: CheckoutSummaryProps) {
  return (
    <aside className="hidden lg:col-span-5 lg:block">
      <div className="sticky top-24 rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-6 shadow-sm">
        <h2 className="font-serif text-lg font-bold text-[#0D1E2B]">
          Ringkasan Pesanan
        </h2>

        <div className="mt-4 flex items-center gap-3.5">
          {kamar?.foto ? (
            <img
              src={kamar.foto}
              alt={kamar.nama}
              className="h-18 w-18 shrink-0 rounded-2xl object-cover"
            />
          ) : (
            <div className="flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl bg-[#EAE5DC] text-[10px] text-[#0D1E2B]/50">
              No Foto
            </div>
          )}
          <div>
            <p className="text-[11px] font-medium text-[#9A6A2C]">
              {kamar?.info || "-"}
            </p>
            <p className="text-sm font-bold text-[#0D1E2B]">
              {kamar?.nama || "Pilih Kamar"}
            </p>
            <span className="mt-1 inline-block rounded-full bg-[#F8EBD8] px-2.5 py-0.5 text-[10px] font-semibold text-[#9A6A2C]">
              Durasi {durasiBulan} Bulan
            </span>
          </div>
        </div>

        <div className="mt-5 space-y-2.5 border-t border-[#0D1E2B]/10 pt-4 text-xs">
          <div className="flex items-center justify-between text-[#0D1E2B]/70">
            <span>Check-in</span>
            <span className="font-semibold text-[#0D1E2B]">{checkIn}</span>
          </div>
          <div className="flex items-center justify-between text-[#0D1E2B]/70">
            <span>Check-out</span>
            <span className="font-semibold text-[#0D1E2B]">{checkout}</span>
          </div>
          <div className="flex items-center justify-between text-[#0D1E2B]/70">
            <span>Sewa {durasiBulan} Bulan</span>
            <span className="font-semibold text-[#0D1E2B]">
              {formatRupiah(biayaSewa)}
            </span>
          </div>
          <div className="flex items-center justify-between text-[#0D1E2B]/70">
            <span>Deposit Keamanan</span>
            <span className="font-semibold text-[#0D1E2B]">
              {formatRupiah(DEPOSIT_DEFAULT)}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#0D1E2B]/10 pt-4">
          <span className="text-sm font-bold text-[#0D1E2B]">
            Total Pembayaran
          </span>
          <span className="font-serif text-xl font-bold text-[#0D1E2B]">
            {formatRupiah(total)}
          </span>
        </div>

        <button
          type="submit"
          disabled={loadingSubmit}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#0D1E2B] py-3 text-sm font-semibold text-white transition hover:bg-[#193042] disabled:opacity-60"
        >
          {loadingSubmit ? "Menyimpan..." : "Konfirmasi & Ajukan Sewa"}
          <CheckCircle2 className="h-4 w-4" />
        </button>

        <p className="mt-3 text-center text-[11px] leading-relaxed text-[#0D1E2B]/55">
          Kamar akan dikunci sementara selama 2 jam untuk verifikasi pemilik.
        </p>
      </div>
    </aside>
  );
}