"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import {
  DURASI_OPTIONS,
  DurasiOption,
  KamarDetail,
  formatRupiah,
} from "./types";

interface RoomBookingCardProps {
  kamar: KamarDetail;
  durasiAktif: DurasiOption;
  durasiId: string;
  tanggalMasuk: string;
  biayaSewa: number;
  potongan: number;
  diskonPersen: number;
  diskonMaks: number;
  depositKamar: number;
  totalPembayaran: number;
  checkoutLabel: string;
  linkWa: string;
  whatsappLabel: string;
  onChangeDurasi: (id: string) => void;
  onChangeTanggal: (val: string) => void;
}

export function RoomBookingCard({
  kamar,
  durasiAktif,
  durasiId,
  tanggalMasuk,
  biayaSewa,
  potongan,
  diskonPersen,
  diskonMaks,
  depositKamar,
  totalPembayaran,
  checkoutLabel,
  linkWa,
  whatsappLabel,
  onChangeDurasi,
  onChangeTanggal,
}: RoomBookingCardProps) {
  const checkoutHref = `/checkout?unit=${encodeURIComponent(
    kamar.id
  )}&durasi=${durasiAktif.bulan}&mulai=${tanggalMasuk}`;

  // Tentukan mulai durasi berapa diskon aktif
  const labelMulaiDiskon =
    kamar.diskon_3_bulan > 0
      ? "Mulai 3 Bln"
      : kamar.diskon_6_bulan > 0
      ? "Mulai 6 Bln"
      : kamar.diskon_12_bulan > 0
      ? "Mulai 1 Thn"
      : "";

  const totalNormal = totalPembayaran + potongan;

  return (
    <>
      {/* Sticky Live Calculator Desktop */}
      <aside className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-24 rounded-3xl border border-[#0D1E2B]/10 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#0D1E2B]/60">
              Tarif Sewa
            </span>
            {diskonPersen > 0 ? (
              <span className="rounded-full bg-[#D9F2E2] px-2.5 py-1 text-[11px] font-semibold text-[#1C6E4B]">
                Diskon {diskonPersen}% Aktif
              </span>
            ) : diskonMaks > 0 ? (
              <span className="rounded-full bg-[#F8EFE2] px-2.5 py-1 text-[11px] font-semibold text-[#9A6A2C]">
                {labelMulaiDiskon}: Diskon {diskonMaks}%
              </span>
            ) : null}
          </div>

          <p className="mt-1.5 font-serif text-3xl font-bold text-[#0D1E2B]">
            {formatRupiah(kamar.harga)}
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
              onChange={(e) => onChangeTanggal(e.target.value)}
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
                  onClick={() => onChangeDurasi(opsi.id)}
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
                {checkoutLabel}
              </span>
            </div>
            <div className="flex items-center justify-between text-[#0D1E2B]/70">
              <span>Biaya Sewa ({durasiAktif.label})</span>
              <span className="font-semibold text-[#0D1E2B]">
                {formatRupiah(biayaSewa)}
              </span>
            </div>
            {potongan > 0 && (
              <div className="flex items-center justify-between text-[#1C6E4B]">
                <span>Diskon Durasi ({diskonPersen}%)</span>
                <span className="font-semibold">
                  -{formatRupiah(potongan)}
                </span>
              </div>
            )}
            {depositKamar > 0 && (
              <div className="flex items-center justify-between text-[#0D1E2B]/70">
                <span>Deposit Keamanan (Dikembalikan)</span>
                <span className="font-semibold text-[#0D1E2B]">
                  {formatRupiah(depositKamar)}
                </span>
              </div>
            )}

            <div className="border-t border-[#0D1E2B]/10 pt-2.5">
              <div className="flex items-end justify-between">
                <span className="text-sm font-bold text-[#0D1E2B]">
                  Total Pembayaran
                </span>
                <div className="text-right">
                  {potongan > 0 && (
                    <p className="text-[11px] text-[#0D1E2B]/45 line-through">
                      {formatRupiah(totalNormal)}
                    </p>
                  )}
                  <span className="font-serif text-lg font-bold text-[#0D1E2B]">
                    {formatRupiah(totalPembayaran)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-2.5">
            <Link
              href={checkoutHref}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0D1E2B] py-3 text-sm font-semibold text-white transition hover:bg-[#193042]"
            >
              Pesan Kamar Sekarang
              <ArrowRight className="h-4 w-4" />
            </Link>
            {linkWa && (
              <a
                href={linkWa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#0D1E2B]/20 bg-white py-3 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#F5F2EC]"
              >
                <MessageCircle className="h-4 w-4 text-[#2E6F4E]" />
                Tanya Pemilik ({whatsappLabel})
              </a>
            )}
          </div>
        </div>
      </aside>

      {/* Sticky Bottom Bar Mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between border-t border-[#0D1E2B]/10 bg-white/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="min-w-0">
          <p className="text-[10px] text-[#0D1E2B]/60">
            Total ({durasiAktif.shortLabel}
            {depositKamar > 0 ? " + Deposit" : ""})
          </p>
          <div className="flex flex-wrap items-baseline gap-1.5">
            {potongan > 0 && (
              <span className="text-[11px] text-[#0D1E2B]/45 line-through">
                {formatRupiah(totalNormal)}
              </span>
            )}
            <p className="font-serif text-lg font-bold leading-tight text-[#0D1E2B]">
              {formatRupiah(totalPembayaran)}
            </p>
          </div>
        </div>
        <Link
          href={checkoutHref}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white"
        >
          Pesan Sekarang
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </>
  );
}