"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  XCircle,
  X,
  ReceiptText,
  Landmark,
  QrCode,
  Banknote,
  Maximize2,
  ExternalLink,
  Loader2,
  FileText,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { Pesanan, formatRupiah } from "./types";

interface ModalVerifikasiPesananProps {
  pesanan: Pesanan;
  onTerima: (id: string) => void;
  onTolak: (id: string) => void;
  onTutup: () => void;
}

export function ModalVerifikasiPesanan({
  pesanan,
  onTerima,
  onTolak,
  onTutup,
}: ModalVerifikasiPesananProps) {
  const [signedUrl, setSignedUrl] = useState<string>("");
  const [loadingBukti, setLoadingBukti] = useState(false);
  const [previewPenuh, setPreviewPenuh] = useState(false);

  const metode = pesanan.metodePembayaran;
  const isPdf = Boolean(
    pesanan.buktiPembayaran?.toLowerCase().endsWith(".pdf")
  );

  useEffect(() => {
    const ambilUrlBukti = async () => {
      if (metode === "cash" || !pesanan.buktiPembayaran) {
        setSignedUrl("");
        return;
      }

      setLoadingBukti(true);
      const { data, error } = await supabase.storage
        .from("bukti-pembayaran")
        .createSignedUrl(pesanan.buktiPembayaran, 60 * 10); // berlaku 10 menit

      if (!error && data?.signedUrl) {
        setSignedUrl(data.signedUrl);
      } else {
        setSignedUrl("");
      }
      setLoadingBukti(false);
    };

    ambilUrlBukti();
  }, [metode, pesanan.buktiPembayaran]);

  const labelMetode =
    metode === "qris"
      ? "QRIS"
      : metode === "cash"
      ? "Cash (Bayar di Tempat)"
      : metode === "transfer"
      ? "Transfer Bank"
      : "Belum dipilih";

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
        onClick={onTutup}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-[#0D1E2B]/12 bg-[#FAF8F4] p-6 shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F8EBD8] text-[#9A6A2C]">
                <ReceiptText className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#0D1E2B]">
                  Verifikasi Pesanan
                </h3>
                <p className="font-mono text-[11px] font-semibold text-[#9A6A2C]">
                  {pesanan.kode}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onTutup}
              className="rounded-full p-1.5 text-[#0D1E2B]/60 hover:bg-[#ECE7DF]"
              aria-label="Tutup modal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Ringkasan Pesanan */}
          <div className="mt-4 space-y-2 rounded-2xl border border-[#0D1E2B]/10 bg-white p-4 text-xs">
            <div className="flex justify-between gap-2">
              <span className="text-[#0D1E2B]/60">Nama Penyewa</span>
              <span className="font-semibold text-[#0D1E2B]">
                {pesanan.penghuni}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#0D1E2B]/60">No. WhatsApp</span>
              <span className="font-medium text-[#0D1E2B]">
                {pesanan.telepon}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#0D1E2B]/60">Kamar</span>
              <span className="font-medium text-[#0D1E2B]">
                {pesanan.kamar}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#0D1E2B]/60">Periode</span>
              <span className="font-medium text-[#0D1E2B]">
                {pesanan.periode}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#0D1E2B]/60">Metode Bayar</span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  metode === "cash"
                    ? "bg-[#D9F2E2] text-[#1C6E4B]"
                    : metode === "qris"
                    ? "bg-[#F8EBD8] text-[#9A6A2C]"
                    : metode === "transfer"
                    ? "bg-[#EEF4F8] text-[#003D79]"
                    : "bg-[#ECE7DF] text-[#0D1E2B]/65"
                }`}
              >
                {metode === "cash" ? (
                  <Banknote className="h-3.5 w-3.5" />
                ) : metode === "qris" ? (
                  <QrCode className="h-3.5 w-3.5" />
                ) : metode === "transfer" ? (
                  <Landmark className="h-3.5 w-3.5" />
                ) : null}
                {labelMetode}
              </span>
            </div>
            <div className="flex justify-between gap-2 border-t border-[#0D1E2B]/10 pt-2">
              <span className="font-semibold text-[#0D1E2B]">
                Total Nominal
              </span>
              <span className="font-bold text-[#0D1E2B]">
                {formatRupiah(pesanan.nominal)}
              </span>
            </div>
          </div>

          {/* Bagian Bukti Pembayaran / Info Cash */}
          <div className="mt-4">
            <p className="mb-1.5 text-[11px] font-semibold text-[#0D1E2B]">
              Bukti Pembayaran
            </p>

            {metode === "cash" ? (
              <div className="rounded-2xl border border-[#1C6E4B]/20 bg-[#EEF7F2] px-4 py-3.5 text-center text-xs font-medium text-[#1C6E4B]">
                Pembayaran tunai (<strong>Cash</strong>) dilakukan langsung di
                tempat saat survei atau serah terima kunci. Tidak ada bukti
                transfer.
              </div>
            ) : loadingBukti ? (
              <div className="flex h-36 items-center justify-center rounded-2xl border border-[#0D1E2B]/10 bg-[#F3EFE8] text-xs text-[#0D1E2B]/60">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Memuat bukti pembayaran...
              </div>
            ) : signedUrl ? (
              isPdf ? (
                <a
                  href={signedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-[#0D1E2B]/15 bg-white px-4 py-3 text-xs font-semibold text-[#0D1E2B] hover:bg-[#F3EFE8]"
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <FileText className="h-4 w-4 shrink-0 text-[#9A6A2C]" />
                    <span className="truncate">{pesanan.buktiPembayaran}</span>
                  </span>
                  <ExternalLink className="h-4 w-4 shrink-0 text-[#0D1E2B]/60" />
                </a>
              ) : (
                <div className="overflow-hidden rounded-2xl border border-[#0D1E2B]/15 bg-[#F3EFE8] p-2">
                  <button
                    type="button"
                    onClick={() => setPreviewPenuh(true)}
                    className="block w-full overflow-hidden rounded-xl bg-white"
                    aria-label="Perbesar bukti pembayaran"
                  >
                    <img
                      src={signedUrl}
                      alt="Bukti Pembayaran"
                      className="max-h-56 w-full object-contain transition hover:opacity-90"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewPenuh(true)}
                    className="mt-2 flex w-full items-center justify-center gap-1.5 text-[11px] font-semibold text-[#9A6A2C] hover:underline"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    Buka ukuran penuh
                  </button>
                </div>
              )
            ) : (
              <div className="rounded-2xl border border-dashed border-[#0D1E2B]/20 bg-[#F3EFE8]/70 px-4 py-4 text-center text-xs text-[#0D1E2B]/60">
                Penyewa belum mengunggah bukti pembayaran.
              </div>
            )}
          </div>

          <p className="mt-3 text-center text-[11px] text-[#0D1E2B]/60">
            Pastikan pembayaran &amp; data penyewa sudah sesuai sebelum menerima
            atau menolak pengajuan ini.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onTolak(pesanan.id)}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FBEAE8] py-2.5 text-xs font-semibold text-[#B33A3A] transition hover:bg-[#F5D6D2]"
            >
              <XCircle className="h-4 w-4" />
              Tolak Pesanan
            </button>
            <button
              type="button"
              onClick={() => onTerima(pesanan.id)}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1C6E4B] py-2.5 text-xs font-semibold text-white transition hover:bg-[#16583C]"
            >
              <CheckCircle2 className="h-4 w-4" />
              Terima &amp; Aktifkan
            </button>
          </div>
        </div>
      </div>

      {/* Pop-up Lightbox Ukuran Penuh */}
      {previewPenuh && signedUrl && !isPdf && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setPreviewPenuh(false)}
        >
          <button
            type="button"
            onClick={() => setPreviewPenuh(false)}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
            aria-label="Tutup pratinjau penuh"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={signedUrl}
            alt="Bukti Pembayaran Ukuran Penuh"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}
    </>
  );
}