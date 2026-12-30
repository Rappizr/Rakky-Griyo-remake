"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { formatRupiah } from "./types";

interface CheckoutSuccessProps {
  kodeBooking: string;
  namaKamar: string;
  namaPenyewa: string;
  total: number;
  pin: string;
}

export function CheckoutSuccess({
  kodeBooking,
  namaKamar,
  namaPenyewa,
  total,
  pin,
}: CheckoutSuccessProps) {
  return (
    <div className="min-h-screen bg-[#F5F2EC] px-4 py-16">
      <div className="mx-auto max-w-lg rounded-3xl border border-[#0D1E2B]/10 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#D9F2E2] text-[#1C6E4B]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h1 className="mt-4 font-serif text-2xl font-bold text-[#0D1E2B]">
          Pengajuan Sewa Berhasil!
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-[#0D1E2B]/70 sm:text-sm">
          Pengajuan untuk <strong>{namaKamar}</strong> atas nama{" "}
          <strong>{namaPenyewa}</strong> telah tercatat dan menunggu verifikasi
          pemilik.
        </p>

        <div className="mt-5 space-y-2 rounded-2xl bg-[#F8F6F2] p-4 text-left text-xs">
          <div className="flex justify-between">
            <span className="text-[#0D1E2B]/60">Kode Pesanan</span>
            <span className="font-mono font-bold text-[#0D1E2B]">
              {kodeBooking}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#0D1E2B]/60">PIN Login Penghuni</span>
            <span className="font-mono font-bold tracking-widest text-[#9A6A2C]">
              {pin}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#0D1E2B]/60">Total Pembayaran</span>
            <span className="font-bold text-[#0D1E2B]">
              {formatRupiah(total)}
            </span>
          </div>
        </div>

        <p className="mt-3 text-[11px] text-[#0D1E2B]/55">
          Simpan Kode Pesanan dan PIN di atas untuk melacak status atau masuk
          ke Portal Penghuni.
        </p>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <Link
            href="/cek-pesanan"
            className="flex-1 rounded-full bg-[#0D1E2B] py-3 text-xs font-semibold text-white transition hover:bg-[#193042]"
          >
            Cek Status Pesanan
          </Link>
          <Link
            href="/"
            className="flex-1 rounded-full border border-[#0D1E2B]/20 py-3 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#F5F2EC]"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}