"use client";

import { useState } from "react";
import { ReceiptText } from "lucide-react";
import { formatRupiah } from "@/components/penghuni/types";
import {
  RiwayatKwitansi,
  usePenghuni,
} from "@/components/penghuni/PenghuniContext";
import { ModalKwitansi } from "@/components/penghuni/ModalKwitansi";

export default function HalamanKwitansiPenghuni() {
  const { profil, riwayat } = usePenghuni();
  const [kwitansiTerpilih, setKwitansiTerpilih] =
    useState<RiwayatKwitansi | null>(null);

  const totalTerbayar = riwayat.reduce((acc, item) => acc + item.nominal, 0);

  return (
    <main className="mx-auto max-w-6xl space-y-5 px-4 pt-5 lg:space-y-6 lg:px-8 lg:pt-8">
      {/* Header Desktop + Card Total Terbayar */}
      <div className="hidden items-end justify-between gap-4 lg:flex">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9A6A2C]">
            {profil.nama} • {profil.kamar}
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold">
            Riwayat &amp; Kwitansi Pembayaran
          </h1>
          <p className="mt-1 text-xs text-[#0D1E2B]/65">
            Bukti transaksi resmi sewa kamar, perpanjangan, dan deposit
            keamanan.
          </p>
        </div>

        <div className="rounded-3xl bg-[#0D1E2B] px-6 py-3.5 text-right text-white shadow-sm">
          <p className="text-[10px] text-[#D4A373]">Total Terbayar</p>
          <p className="font-serif text-xl font-bold">
            {formatRupiah(totalTerbayar)}
          </p>
        </div>
      </div>

      {/* Card Total Terbayar (Mobile) */}
      <div className="flex items-center justify-between rounded-3xl bg-[#0D1E2B] p-5 text-white shadow-sm lg:hidden">
        <div>
          <p className="text-[10px] text-[#D4A373]">Total Terbayar</p>
          <p className="mt-0.5 font-serif text-2xl font-bold">
            {formatRupiah(totalTerbayar)}
          </p>
        </div>
        <span className="rounded-full bg-[#2E6F4E]/80 px-3 py-1 text-[10px] font-semibold text-[#D9F2E2]">
          {riwayat.length} Transaksi
        </span>
      </div>

      {/* Daftar Kwitansi */}
      <section className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6">
        <h2 className="mb-4 font-serif text-base font-bold lg:hidden">
          Daftar Kwitansi Resmi
        </h2>

        {riwayat.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#0D1E2B]/20 bg-[#F3EFE8]/60 px-6 py-14 text-center">
            <ReceiptText className="h-8 w-8 text-[#0D1E2B]/30" />
            <p className="mt-3 text-sm font-bold text-[#0D1E2B]">
              Belum Ada Kwitansi
            </p>
            <p className="mt-1 text-xs text-[#0D1E2B]/60">
              Setiap pembayaran sewa Anda akan otomatis tersimpan di sini.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {riwayat.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-[#0D1E2B]/8 bg-[#F3EFE8]/70 p-4 sm:flex-row sm:items-center sm:p-5"
              >
                <div className="flex items-start gap-3.5 sm:items-center">
                  <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#D9F2E2] text-[#1C6E4B] sm:flex">
                    <ReceiptText className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2 sm:block">
                      <p className="truncate text-xs font-bold text-[#0D1E2B] sm:text-sm">
                        {item.judul}
                      </p>
                      <span className="shrink-0 rounded-full bg-[#D9F2E2] px-2.5 py-0.5 text-[10px] font-semibold text-[#1C6E4B] sm:hidden">
                        Lunas
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-[10px] text-[#0D1E2B]/60 sm:text-[11px]">
                      {item.kode} • {item.tanggal} • {item.metode}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-[#0D1E2B]/8 pt-3 sm:border-t-0 sm:pt-0">
                  <div className="sm:text-right">
                    <p className="font-serif text-base font-bold text-[#0D1E2B] sm:text-lg">
                      {formatRupiah(item.nominal)}
                    </p>
                    <span className="hidden rounded-full bg-[#D9F2E2] px-2.5 py-0.5 text-[10px] font-semibold text-[#1C6E4B] sm:inline-block">
                      Lunas
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setKwitansiTerpilih(item)}
                    className="rounded-full border border-[#0D1E2B]/15 bg-white px-4 py-2 text-[11px] font-semibold text-[#0D1E2B] transition hover:bg-[#0D1E2B] hover:text-white"
                  >
                    <span className="sm:hidden">Buka Kwitansi</span>
                    <span className="hidden sm:inline">Lihat Kwitansi</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {kwitansiTerpilih && (
        <ModalKwitansi
          kodeBooking={kwitansiTerpilih.kode}
          namaPenyewa={profil.nama}
          unitKamar={profil.kamar}
          periode={kwitansiTerpilih.periode}
          metodePembayaran={kwitansiTerpilih.metode}
          total={kwitansiTerpilih.nominal}
          lokasi={profil.alamat}
          status={kwitansiTerpilih.status}
          onTutup={() => setKwitansiTerpilih(null)}
        />
      )}
    </main>
  );
}