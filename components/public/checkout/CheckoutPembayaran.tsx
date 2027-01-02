"use client";

import { useEffect, useRef, useState } from "react";
import {
  Landmark,
  QrCode,
  Banknote,
  Copy,
  Check,
  ReceiptText,
  Upload,
  X,
} from "lucide-react";
import { MetodePembayaran, PengaturanBayar } from "./types";

interface CheckoutPembayaranProps {
  metode: MetodePembayaran;
  pengaturan: PengaturanBayar;
  fileBukti: File | null;
  onChangeMetode: (metode: MetodePembayaran) => void;
  onChangeFileBukti: (file: File | null) => void;
}

export function CheckoutPembayaran({
  metode,
  pengaturan,
  fileBukti,
  onChangeMetode,
  onChangeFileBukti,
}: CheckoutPembayaranProps) {
  const [disalin, setDisalin] = useState(false);
  const [previewBuktiUrl, setPreviewBuktiUrl] = useState<string>("");
  const inputBuktiRef = useRef<HTMLInputElement | null>(null);

  const isBuktiImage = Boolean(fileBukti?.type?.startsWith("image/"));

  useEffect(() => {
    if (!fileBukti || !fileBukti.type.startsWith("image/")) {
      setPreviewBuktiUrl("");
      return;
    }

    const url = URL.createObjectURL(fileBukti);
    setPreviewBuktiUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [fileBukti]);

  const handleCopyRekening = async () => {
    if (!pengaturan.noRekening) return;
    try {
      await navigator.clipboard.writeText(
        pengaturan.noRekening.replace(/\s+/g, "")
      );
      setDisalin(true);
      setTimeout(() => setDisalin(false), 2000);
    } catch {
      setDisalin(false);
    }
  };

  const handleHapusBukti = () => {
    onChangeFileBukti(null);
    if (inputBuktiRef.current) {
      inputBuktiRef.current.value = "";
    }
  };

  return (
    <section className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6">
      <h2 className="font-serif text-lg font-bold text-[#0D1E2B] sm:text-xl">
        <span className="md:hidden">2. Pembayaran</span>
        <span className="hidden md:inline">2. Pilih Metode Pembayaran</span>
      </h2>

      {/* 3 Pilihan Metode: Transfer Bank, QRIS, Cash */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => onChangeMetode("transfer")}
          className={`flex items-center justify-between rounded-2xl border p-4 text-left transition sm:flex-col sm:items-start sm:gap-2 ${
            metode === "transfer"
              ? "border-[#0D1E2B] bg-[#EEF4F8]"
              : "border-[#0D1E2B]/12 bg-white hover:border-[#0D1E2B]/30"
          }`}
        >
          <div className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-2">
            <Landmark className="h-5 w-5 text-[#0D1E2B]" />
            <div>
              <p className="text-xs font-bold text-[#0D1E2B]">Transfer Bank</p>
              <p className="mt-0.5 text-[11px] text-[#0D1E2B]/60">
                Rekening resmi
              </p>
            </div>
          </div>
          <span
            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border sm:hidden ${
              metode === "transfer"
                ? "border-[#0D1E2B] bg-[#0D1E2B] text-white"
                : "border-[#0D1E2B]/25"
            }`}
          >
            {metode === "transfer" && <Check className="h-3 w-3" />}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onChangeMetode("qris")}
          className={`flex items-center justify-between rounded-2xl border p-4 text-left transition sm:flex-col sm:items-start sm:gap-2 ${
            metode === "qris"
              ? "border-[#0D1E2B] bg-[#EEF4F8]"
              : "border-[#0D1E2B]/12 bg-white hover:border-[#0D1E2B]/30"
          }`}
        >
          <div className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-2">
            <QrCode className="h-5 w-5 text-[#C89B6E]" />
            <div>
              <p className="text-xs font-bold text-[#0D1E2B]">QRIS</p>
              <p className="mt-0.5 text-[11px] text-[#0D1E2B]/60">
                E-wallet &amp; m-banking
              </p>
            </div>
          </div>
          <span
            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border sm:hidden ${
              metode === "qris"
                ? "border-[#0D1E2B] bg-[#0D1E2B] text-white"
                : "border-[#0D1E2B]/25"
            }`}
          >
            {metode === "qris" && <Check className="h-3 w-3" />}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onChangeMetode("cash")}
          className={`flex items-center justify-between rounded-2xl border p-4 text-left transition sm:flex-col sm:items-start sm:gap-2 ${
            metode === "cash"
              ? "border-[#0D1E2B] bg-[#EEF4F8]"
              : "border-[#0D1E2B]/12 bg-white hover:border-[#0D1E2B]/30"
          }`}
        >
          <div className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-2">
            <Banknote className="h-5 w-5 text-[#1C6E4B]" />
            <div>
              <p className="text-xs font-bold text-[#0D1E2B]">Cash</p>
              <p className="mt-0.5 text-[11px] text-[#0D1E2B]/60">
                Bayar di tempat
              </p>
            </div>
          </div>
          <span
            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border sm:hidden ${
              metode === "cash"
                ? "border-[#0D1E2B] bg-[#0D1E2B] text-white"
                : "border-[#0D1E2B]/25"
            }`}
          >
            {metode === "cash" && <Check className="h-3 w-3" />}
          </span>
        </button>
      </div>

      {/* Detail Nomor Rekening (Nuansa Bank Mandiri) */}
      {metode === "transfer" && (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-[#003D79]/15 border-l-4 border-l-[#FFB81C] bg-white px-4 py-3.5 shadow-xs">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 px-1.5">
              <img
                src="/images/payment/logo.png"
                alt="Bank Mandiri"
                className="h-6 w-auto object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-[#003D79]/80">
                {pengaturan.namaBank || "Bank Mandiri"}
                {pengaturan.atasNama ? ` • a.n. ${pengaturan.atasNama}` : ""}
              </p>
              <p className="mt-0.5 truncate font-mono text-sm font-bold tracking-wider text-[#003D79] sm:text-base">
                {pengaturan.noRekening || "Belum diatur pemilik"}
              </p>
            </div>
          </div>
          {pengaturan.noRekening && (
            <button
              type="button"
              onClick={handleCopyRekening}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#003D79] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#002D5A]"
            >
              {disalin ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#FFB81C]" />
                  Disalin
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Salin
                </>
              )}
            </button>
          )}
        </div>
      )}

      {/* Info QRIS (saat pilih QRIS) */}
      {metode === "qris" && (
        <div className="mt-4 rounded-2xl bg-[#F3EFE8] px-4 py-3 text-xs text-[#0D1E2B]/75">
          {pengaturan.catatanTransfer ||
            "Kode QRIS akan ditampilkan / dikonfirmasi oleh pemilik setelah pengajuan dikirim, lalu unggah bukti bayarnya di bawah ini."}
        </div>
      )}

      {/* Info Cash (saat pilih Cash) */}
      {metode === "cash" && (
        <div className="mt-4 rounded-2xl bg-[#EEF7F2] px-4 py-3 text-xs text-[#1C6E4B]">
          Pembayaran tunai dilakukan langsung kepada pemilik saat survei atau
          serah terima kunci kamar. Tidak perlu unggah bukti transfer.
        </div>
      )}

      {/* Upload & Preview Bukti Pembayaran (disembunyikan jika Cash) */}
      {metode !== "cash" && (
        <div className="mt-4">
          <p className="mb-1.5 text-[11px] font-semibold text-[#0D1E2B]">
            Unggah Bukti Pembayaran (Opsional jika bayar nanti)
          </p>
          <input
            ref={inputBuktiRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,application/pdf"
            className="hidden"
            onChange={(e) => onChangeFileBukti(e.target.files?.[0] ?? null)}
          />

          {isBuktiImage && previewBuktiUrl ? (
            <div className="relative overflow-hidden rounded-2xl border border-[#0D1E2B]/15 bg-[#F3EFE8] p-2">
              <img
                src={previewBuktiUrl}
                alt="Preview Bukti Pembayaran"
                className="h-44 w-full rounded-xl object-cover"
              />
              <button
                type="button"
                onClick={handleHapusBukti}
                className="absolute right-3.5 top-3.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#0D1E2B]/80 text-white backdrop-blur transition hover:bg-[#0D1E2B]"
                aria-label="Hapus bukti pembayaran"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="mt-2 flex items-center justify-between gap-2 px-1">
                <p className="truncate text-[11px] font-medium text-[#0D1E2B]/80">
                  {fileBukti?.name}
                </p>
                <button
                  type="button"
                  onClick={() => inputBuktiRef.current?.click()}
                  className="shrink-0 text-[11px] font-semibold text-[#9A6A2C] hover:underline"
                >
                  Ganti File
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => inputBuktiRef.current?.click()}
              className="flex w-full items-center justify-between gap-2 rounded-2xl border border-dashed border-[#0D1E2B]/20 bg-[#F3EFE8]/60 px-4 py-3 text-left transition hover:border-[#0D1E2B]/40"
            >
              <div className="flex min-w-0 items-center gap-3">
                {fileBukti ? (
                  <ReceiptText className="h-4.5 w-4.5 shrink-0 text-[#C89B6E]" />
                ) : (
                  <Upload className="h-4.5 w-4.5 shrink-0 text-[#0D1E2B]/50" />
                )}
                <span className="truncate text-xs text-[#0D1E2B]/80">
                  {fileBukti
                    ? `${fileBukti.name} (${(fileBukti.size / 1024 / 1024).toFixed(1)} MB)`
                    : "Klik untuk unggah bukti transfer / QRIS"}
                </span>
              </div>
              <span className="shrink-0 rounded-full bg-[#D9F2E2] px-3 py-1 text-[10px] font-semibold text-[#1C6E4B]">
                {fileBukti ? "Siap" : "Opsional"}
              </span>
            </button>
          )}
        </div>
      )}
    </section>
  );
}