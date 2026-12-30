"use client";

import { useRef, useState } from "react";
import {
  Landmark,
  QrCode,
  Wallet,
  Copy,
  Check,
  ReceiptText,
  Upload,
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
  const inputBuktiRef = useRef<HTMLInputElement | null>(null);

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

  return (
    <section className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6">
      <h2 className="font-serif text-lg font-bold text-[#0D1E2B] sm:text-xl">
        <span className="md:hidden">2. Pembayaran</span>
        <span className="hidden md:inline">2. Pilih Metode Pembayaran</span>
      </h2>

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
        <button
          type="button"
          onClick={() => onChangeMetode("va")}
          className={`flex items-center justify-between rounded-2xl border p-4 text-left transition md:flex-col md:items-start md:gap-2 ${
            metode === "va"
              ? "border-[#0D1E2B] bg-[#EEF4F8]"
              : "border-[#0D1E2B]/12 bg-white hover:border-[#0D1E2B]/30"
          }`}
        >
          <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-2">
            <Landmark className="h-5 w-5 text-[#0D1E2B]" />
            <div>
              <p className="text-xs font-bold text-[#0D1E2B]">
                {pengaturan.namaBank || "Transfer Bank / VA"}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-[#0D1E2B]/65 md:hidden">
                {pengaturan.noRekening || "-"}
              </p>
              <p className="mt-0.5 hidden text-[11px] text-[#0D1E2B]/60 md:block">
                {pengaturan.atasNama ? `a.n. ${pengaturan.atasNama}` : "Rekening resmi"}
              </p>
            </div>
          </div>
          <span
            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border md:hidden ${
              metode === "va"
                ? "border-[#0D1E2B] bg-[#0D1E2B] text-white"
                : "border-[#0D1E2B]/25"
            }`}
          >
            {metode === "va" && <Check className="h-3 w-3" />}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onChangeMetode("qris")}
          className={`flex items-center justify-between rounded-2xl border p-4 text-left transition md:flex-col md:items-start md:gap-2 ${
            metode === "qris"
              ? "border-[#0D1E2B] bg-[#EEF4F8]"
              : "border-[#0D1E2B]/12 bg-white hover:border-[#0D1E2B]/30"
          }`}
        >
          <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-2">
            <QrCode className="h-5 w-5 text-[#C89B6E]" />
            <div>
              <p className="text-xs font-bold text-[#0D1E2B]">Instant QRIS</p>
              <p className="mt-0.5 hidden text-[11px] text-[#0D1E2B]/60 md:block">
                Scan semua e-wallet
              </p>
            </div>
          </div>
          {metode === "qris" && (
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0D1E2B] text-white md:hidden">
              <Check className="h-3 w-3" />
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => onChangeMetode("transfer")}
          className={`hidden items-start gap-2 rounded-2xl border p-4 text-left transition md:flex md:flex-col ${
            metode === "transfer"
              ? "border-[#0D1E2B] bg-[#EEF4F8]"
              : "border-[#0D1E2B]/12 bg-white hover:border-[#0D1E2B]/30"
          }`}
        >
          <Wallet className="h-5 w-5 text-[#1C6E4B]" />
          <div>
            <p className="text-xs font-bold text-[#0D1E2B]">Transfer Manual</p>
            <p className="mt-0.5 text-[11px] text-[#0D1E2B]/60">
              Verifikasi struk
            </p>
          </div>
        </button>
      </div>

      {/* Detail Nomor Rekening */}
      {metode === "va" && (
        <div className="mt-4 hidden items-center justify-between rounded-2xl bg-[#F3EFE8] px-4 py-3.5 md:flex">
          <div>
            <p className="text-[11px] text-[#0D1E2B]/60">
              {pengaturan.namaBank || "Nomor Rekening"}
              {pengaturan.atasNama ? ` • a.n. ${pengaturan.atasNama}` : ""}
            </p>
            <p className="mt-0.5 font-mono text-base font-bold tracking-wider text-[#0D1E2B]">
              {pengaturan.noRekening || "Belum diatur pemilik"}
            </p>
          </div>
          {pengaturan.noRekening && (
            <button
              type="button"
              onClick={handleCopyRekening}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E6E0D6] px-3.5 py-1.5 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#DBD3C7]"
            >
              {disalin ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#1C6E4B]" />
                  Disalin
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Salin Kode
                </>
              )}
            </button>
          )}
        </div>
      )}

      {/* Upload Bukti Transfer */}
      <div className="mt-4 hidden md:block">
        <p className="mb-1.5 text-[11px] font-semibold text-[#0D1E2B]">
          Unggah Bukti Transfer (Opsional jika bayar di tempat)
        </p>
        <input
          ref={inputBuktiRef}
          type="file"
          accept="image/*,.pdf"
          className="hidden"
          onChange={(e) => onChangeFileBukti(e.target.files?.[0] ?? null)}
        />
        <button
          type="button"
          onClick={() => inputBuktiRef.current?.click()}
          className="flex w-full items-center justify-between rounded-2xl border border-dashed border-[#0D1E2B]/20 bg-[#F3EFE8]/60 px-4 py-3 text-left transition hover:border-[#0D1E2B]/40"
        >
          <div className="flex items-center gap-3">
            {fileBukti ? (
              <ReceiptText className="h-4.5 w-4.5 text-[#C89B6E]" />
            ) : (
              <Upload className="h-4.5 w-4.5 text-[#0D1E2B]/50" />
            )}
            <span className="text-xs text-[#0D1E2B]/80">
              {fileBukti
                ? `${fileBukti.name} (${(fileBukti.size / 1024 / 1024).toFixed(1)} MB)`
                : "Klik untuk unggah bukti transfer"}
            </span>
          </div>
          <span className="rounded-full bg-[#D9F2E2] px-3 py-1 text-[10px] font-semibold text-[#1C6E4B]">
            {fileBukti ? "Siap Dikirim" : "Opsional"}
          </span>
        </button>
      </div>
    </section>
  );
}